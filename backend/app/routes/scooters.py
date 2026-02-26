from __future__ import annotations

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from ..db import get_db
from ..models import Scooter, ScooterStatus, Station
from ..schemas import ScooterOut
from ..utils import error


router = APIRouter(tags=["scooters"])


@router.get("/stations/{station_id}/scooters", response_model=list[ScooterOut])
def list_station_scooters(
    station_id: int,
    available: bool | None = Query(default=None),
    min_battery: int | None = Query(default=None, ge=0, le=100),
    page: int = Query(default=1, ge=1),
    limit: int = Query(default=20, ge=1, le=100),
    sort_by: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    station = db.query(Station).filter(Station.id == station_id).first()
    if not station:
        error(404, "NOT_FOUND", "Station not found.")

    query = db.query(Scooter).filter(Scooter.station_id == station_id)
    if available is True:
        query = query.filter(Scooter.status == ScooterStatus.AVAILABLE)
    if min_battery is not None:
        query = query.filter(Scooter.battery_percent >= min_battery)

    if sort_by == "battery":
        query = query.order_by(Scooter.battery_percent.desc())
    elif sort_by == "last_updated":
        query = query.order_by(Scooter.last_updated_at.desc())
    else:
        query = query.order_by(Scooter.id.asc())

    offset = (page - 1) * limit
    return query.offset(offset).limit(limit).all()


@router.get("/scooters/{scooter_id}", response_model=ScooterOut)
def get_scooter(scooter_id: str, db: Session = Depends(get_db)):
    scooter = db.query(Scooter).filter(Scooter.id == scooter_id).first()
    if not scooter:
        error(404, "NOT_FOUND", "Scooter not found.")
    return scooter


@router.get("/scooters/search", response_model=ScooterOut)
def search_scooter(id: str = Query(...), db: Session = Depends(get_db)):
    scooter_id = id.strip()
    scooter = (
        db.query(Scooter)
        .filter(func.lower(Scooter.id) == func.lower(scooter_id))
        .first()
    )
    if not scooter:
        error(404, "NOT_FOUND", "Scooter not found.")
    return scooter
