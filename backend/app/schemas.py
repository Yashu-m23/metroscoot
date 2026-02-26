from __future__ import annotations

from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, EmailStr, Field

from .models import RideStatus, ScooterStatus


class ErrorEnvelope(BaseModel):
    code: str
    message: str


class ErrorResponse(BaseModel):
    error: ErrorEnvelope


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    password: str = Field(min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: EmailStr
    phone: str

    class Config:
        from_attributes = True


class StationOut(BaseModel):
    id: int
    name: str
    latitude: float
    longitude: float
    hub_radius_meters: int

    class Config:
        from_attributes = True


class ScooterOut(BaseModel):
    id: str
    station_id: int
    battery_percent: int
    status: ScooterStatus
    access_key: Optional[str] = None
    current_lat: Optional[float] = None
    current_lng: Optional[float] = None
    last_updated_at: datetime

    class Config:
        from_attributes = True


class RideOut(BaseModel):
    id: int
    user_id: int
    scooter_id: str
    station_id: int
    status: RideStatus
    deposit_blocked: bool
    deposit_released: bool
    unlock_requested_at: datetime
    unlock_deadline: Optional[datetime] = None
    cancelled_at: Optional[datetime] = None
    cancel_reason: Optional[str] = None
    started_at: datetime
    paused_at: Optional[datetime] = None
    total_pause_seconds: int
    ended_at: Optional[datetime] = None
    total_duration_seconds: int
    total_cost: float
    total_distance_meters: float
    current_cost: Optional[float] = None

    class Config:
        from_attributes = True


class UnlockRequest(BaseModel):
    scooter_id: str
    station_id: int
    access_key: str


class EndRideRequest(BaseModel):
    current_lat: float
    current_lng: float


class RideActionResponse(BaseModel):
    ride: RideOut


class CurrentRideResponse(BaseModel):
    ride: Optional[RideOut] = None


class ReceiptsResponse(BaseModel):
    rides: List[RideOut]
    page: int
    limit: int
    total: int


class SummaryResponse(BaseModel):
    total_rides: int
    total_spent: float
    total_distance_meters: float
