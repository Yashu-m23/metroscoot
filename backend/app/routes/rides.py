from __future__ import annotations

from typing import Optional
import math

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from ..auth import get_current_user
from ..db import get_db
from ..models import Ride, RideStatus, Scooter, ScooterStatus, Station, User
from ..schemas import (
    CurrentRideResponse,
    EndRideRequest,
    RideActionResponse,
    RideOut,
    ReceiptsResponse,
    SummaryResponse,
    UnlockRequest,
)
from ..utils import compute_cost, error, utc_now
from datetime import timedelta


router = APIRouter(prefix="/rides", tags=["rides"])


def _haversine_m(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    r = 6371000.0
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lng2 - lng1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def _ride_to_schema(ride: Ride, current_cost: Optional[float] = None) -> RideOut:
    return RideOut(
        id=ride.id,
        user_id=ride.user_id,
        scooter_id=ride.scooter_id,
        station_id=ride.station_id,
        status=ride.status,
        deposit_blocked=ride.deposit_blocked,
        deposit_released=ride.deposit_released,
        unlock_requested_at=ride.unlock_requested_at,
        unlock_deadline=ride.unlock_deadline,
        cancelled_at=ride.cancelled_at,
        cancel_reason=ride.cancel_reason,
        started_at=ride.started_at,
        paused_at=ride.paused_at,
        total_pause_seconds=ride.total_pause_seconds,
        ended_at=ride.ended_at,
        total_duration_seconds=ride.total_duration_seconds,
        total_cost=ride.total_cost,
        total_distance_meters=ride.total_distance_meters,
        current_cost=current_cost,
    )


def _settle_unlock_timeout(db: Session, ride: Ride) -> bool:
    if ride.status != RideStatus.UNLOCKING:
        return False
    if not ride.unlock_deadline:
        return False
    if utc_now() <= ride.unlock_deadline:
        return False
    scooter = db.query(Scooter).filter(Scooter.id == ride.scooter_id).first()
    if scooter:
        scooter.status = ScooterStatus.AVAILABLE
    ride.status = RideStatus.CANCELLED
    ride.cancelled_at = utc_now()
    ride.cancel_reason = "UNLOCK_TIMEOUT"
    ride.deposit_blocked = False
    ride.deposit_released = False
    db.commit()
    db.refresh(ride)
    return True


def _get_active_or_paused(db: Session, user_id: int) -> Optional[Ride]:
    return (
        db.query(Ride)
        .filter(
            Ride.user_id == user_id,
            Ride.status.in_([RideStatus.ACTIVE, RideStatus.PAUSED]),
        )
        .order_by(Ride.id.desc())
        .first()
    )


def _calc_current_cost(ride: Ride) -> float:
    now = utc_now()
    total_pause = ride.total_pause_seconds
    if ride.status == RideStatus.PAUSED and ride.paused_at:
        total_pause += int((now - ride.paused_at).total_seconds())
    duration = int((now - ride.started_at).total_seconds()) - total_pause
    return compute_cost(max(duration, 0))


@router.post("/unlock", response_model=RideActionResponse, status_code=201)
def unlock(
    payload: UnlockRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if not payload.access_key or not payload.access_key.strip():
        error(400, "ACCESS_KEY_REQUIRED", "Access key is required.")

    existing = _get_active_or_paused(db, current_user.id)
    if existing:
        error(409, "ACTIVE_RIDE_EXISTS", "User already has an active ride.")

    scooter = db.query(Scooter).filter(Scooter.id == payload.scooter_id).first()
    if not scooter:
        error(404, "NOT_FOUND", "Scooter not found.")
    if scooter.status != ScooterStatus.AVAILABLE:
        error(400, "SCOOTER_UNAVAILABLE", "Scooter is not available.")
    if scooter.station_id != payload.station_id:
        error(400, "INVALID_STATION", "Scooter does not belong to station.")
    if scooter.access_key != payload.access_key.strip():
        error(400, "INVALID_ACCESS_KEY", "Access key is invalid.")
    if scooter.battery_percent < 20:
        error(400, "BATTERY_TOO_LOW", "Battery percent must be at least 20.")

    station = db.query(Station).filter(Station.id == payload.station_id).first()
    if not station:
        error(404, "NOT_FOUND", "Station not found.")

    now = utc_now()
    ride = Ride(
        user_id=current_user.id,
        scooter_id=scooter.id,
        station_id=station.id,
        status=RideStatus.UNLOCKING,
        deposit_blocked=True,
        deposit_released=False,
        unlock_requested_at=now,
        unlock_deadline=now + timedelta(seconds=30),
        started_at=now,
        total_pause_seconds=0,
        total_duration_seconds=0,
        total_cost=0.0,
        total_distance_meters=0.0,
    )

    scooter.status = ScooterStatus.IN_USE
    db.add(ride)
    db.commit()
    db.refresh(ride)
    return RideActionResponse(ride=_ride_to_schema(ride, current_cost=None))


@router.post("/{ride_id}/confirm-unlock", response_model=RideActionResponse)
def confirm_unlock(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    if _settle_unlock_timeout(db, ride):
        error(409, "UNLOCK_TIMEOUT", "Unlocking expired after 30 seconds.")
    if ride.status != RideStatus.UNLOCKING:
        error(400, "INVALID_TRANSITION", "Ride is not unlocking.")
    ride.status = RideStatus.ACTIVE
    ride.started_at = utc_now()
    db.commit()
    db.refresh(ride)
    return RideActionResponse(ride=_ride_to_schema(ride, current_cost=_calc_current_cost(ride)))


@router.post("/{ride_id}/cancel", response_model=RideActionResponse)
def cancel_unlock(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    if ride.status != RideStatus.UNLOCKING:
        error(400, "INVALID_TRANSITION", "Ride is not unlocking.")
    scooter = db.query(Scooter).filter(Scooter.id == ride.scooter_id).first()
    if scooter:
        scooter.status = ScooterStatus.AVAILABLE
    ride.status = RideStatus.CANCELLED
    ride.cancelled_at = utc_now()
    ride.cancel_reason = "USER_CANCELLED"
    ride.deposit_blocked = False
    ride.deposit_released = False
    db.commit()
    db.refresh(ride)
    return RideActionResponse(ride=_ride_to_schema(ride, current_cost=None))


@router.get("/current", response_model=CurrentRideResponse)
def current_ride(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    unlocking = (
        db.query(Ride)
        .filter(Ride.user_id == current_user.id, Ride.status == RideStatus.UNLOCKING)
        .order_by(Ride.id.desc())
        .first()
    )
    if unlocking:
        _settle_unlock_timeout(db, unlocking)
    ride = _get_active_or_paused(db, current_user.id)
    if not ride:
        return CurrentRideResponse(ride=None)
    return CurrentRideResponse(
        ride=_ride_to_schema(ride, current_cost=_calc_current_cost(ride))
    )


@router.post("/{ride_id}/pause", response_model=RideActionResponse)
def pause_ride(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    _settle_unlock_timeout(db, ride)
    if ride.status != RideStatus.ACTIVE:
        error(400, "INVALID_TRANSITION", "Ride is not active.")
    if ride.total_pause_seconds >= 600:
        error(400, "PAUSE_LIMIT", "Pause limit exceeded.")

    ride.status = RideStatus.PAUSED
    ride.paused_at = utc_now()
    db.commit()
    db.refresh(ride)
    return RideActionResponse(
        ride=_ride_to_schema(ride, current_cost=_calc_current_cost(ride))
    )


@router.post("/{ride_id}/resume", response_model=RideActionResponse)
def resume_ride(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    _settle_unlock_timeout(db, ride)
    if ride.status != RideStatus.PAUSED:
        error(400, "INVALID_TRANSITION", "Ride is not paused.")
    if not ride.paused_at:
        error(400, "INVALID_TRANSITION", "Ride pause time missing.")

    now = utc_now()
    total_pause = ride.total_pause_seconds + int((now - ride.paused_at).total_seconds())
    if total_pause >= 600:
        error(400, "PAUSE_LIMIT", "Pause limit exceeded.")

    ride.total_pause_seconds = total_pause
    ride.paused_at = None
    ride.status = RideStatus.ACTIVE
    db.commit()
    db.refresh(ride)
    return RideActionResponse(
        ride=_ride_to_schema(ride, current_cost=_calc_current_cost(ride))
    )


@router.post("/{ride_id}/end", response_model=RideActionResponse)
def end_ride(
    ride_id: int,
    payload: EndRideRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    _settle_unlock_timeout(db, ride)
    if ride.status not in (RideStatus.ACTIVE, RideStatus.PAUSED):
        error(400, "INVALID_TRANSITION", "Ride is not active or paused.")

    now = utc_now()
    total_pause = ride.total_pause_seconds
    if ride.status == RideStatus.PAUSED and ride.paused_at:
        total_pause += int((now - ride.paused_at).total_seconds())

    duration = int((now - ride.started_at).total_seconds()) - total_pause
    duration = max(duration, 0)
    total_cost = compute_cost(duration)

    scooter = db.query(Scooter).filter(Scooter.id == ride.scooter_id).first()
    if not scooter:
        error(404, "NOT_FOUND", "Scooter not found.")

    station = db.query(Station).filter(Station.id == ride.station_id).first()
    if not station:
        error(404, "NOT_FOUND", "Station not found.")
    distance = _haversine_m(
        payload.current_lat, payload.current_lng, station.latitude, station.longitude
    )
    if distance > station.hub_radius_meters:
        error(400, "OUT_OF_BOUNDS", "Return to Metro Hub to end the ride.")

    ride.status = RideStatus.ENDED
    ride.ended_at = now
    ride.total_pause_seconds = total_pause
    ride.total_duration_seconds = duration
    ride.total_cost = total_cost
    ride.total_distance_meters = round(duration * 3.0, 2)
    ride.deposit_blocked = False
    ride.deposit_released = True
    ride.paused_at = None
    scooter.status = ScooterStatus.AVAILABLE
    db.commit()
    db.refresh(ride)
    return RideActionResponse(ride=_ride_to_schema(ride, current_cost=None))


@router.get("/receipts", response_model=ReceiptsResponse)
def list_receipts(
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = (
        db.query(Ride)
        .filter(Ride.user_id == current_user.id, Ride.status == RideStatus.ENDED)
        .order_by(Ride.ended_at.desc())
    )
    total = query.count()
    rides = query.offset((page - 1) * limit).limit(limit).all()
    return ReceiptsResponse(
        rides=[_ride_to_schema(ride) for ride in rides],
        page=page,
        limit=limit,
        total=total,
    )


@router.get("/summary", response_model=SummaryResponse)
def rides_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rides = (
        db.query(Ride)
        .filter(Ride.user_id == current_user.id, Ride.status == RideStatus.ENDED)
        .all()
    )
    total_rides = len(rides)
    total_spent = sum(r.total_cost for r in rides)
    total_distance = sum(r.total_distance_meters for r in rides)
    return SummaryResponse(
        total_rides=total_rides,
        total_spent=round(total_spent, 2),
        total_distance_meters=round(total_distance, 2),
    )


@router.get("/{ride_id}", response_model=RideOut)
def get_ride(
    ride_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ride = (
        db.query(Ride)
        .filter(Ride.id == ride_id, Ride.user_id == current_user.id)
        .first()
    )
    if not ride:
        error(404, "NOT_FOUND", "Ride not found.")
    _settle_unlock_timeout(db, ride)
    return _ride_to_schema(ride, current_cost=_calc_current_cost(ride))
