from __future__ import annotations

import enum
from datetime import datetime

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Column,
    DateTime,
    Enum,
    Float,
    ForeignKey,
    Index,
    Integer,
    String,
)
from sqlalchemy.orm import relationship

from .db import Base


class ScooterStatus(str, enum.Enum):
    AVAILABLE = "AVAILABLE"
    IN_USE = "IN_USE"
    MAINTENANCE = "MAINTENANCE"


class RideStatus(str, enum.Enum):
    UNLOCKING = "UNLOCKING"
    ACTIVE = "ACTIVE"
    PAUSED = "PAUSED"
    ENDED = "ENDED"
    CANCELLED = "CANCELLED"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False, unique=True, index=True)
    phone = Column(String, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )


class Station(Base):
    __tablename__ = "stations"

    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False, unique=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    hub_radius_meters = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )


Index("ix_stations_name", Station.name)


class Scooter(Base):
    __tablename__ = "scooters"

    id = Column(String, primary_key=True)
    station_id = Column(Integer, ForeignKey("stations.id"), index=True, nullable=False)
    battery_percent = Column(Integer, nullable=False)
    status = Column(
        Enum(ScooterStatus), index=True, nullable=False, default=ScooterStatus.AVAILABLE
    )
    access_key = Column(String, nullable=False)
    current_lat = Column(Float, nullable=True)
    current_lng = Column(Float, nullable=True)
    last_updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    station = relationship("Station")


Index("ix_scooters_battery_percent", Scooter.battery_percent)
Scooter.__table__.append_constraint(
    CheckConstraint(
        "battery_percent >= 0 AND battery_percent <= 100",
        name="ck_scooter_battery_range",
    )
)


class Ride(Base):
    __tablename__ = "rides"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    scooter_id = Column(String, ForeignKey("scooters.id"), index=True, nullable=False)
    station_id = Column(Integer, ForeignKey("stations.id"), index=True, nullable=False)
    status = Column(Enum(RideStatus), index=True, nullable=False)
    deposit_blocked = Column(Boolean, default=False, nullable=False)
    deposit_released = Column(Boolean, default=False, nullable=False)
    unlock_requested_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    unlock_deadline = Column(DateTime, nullable=True)
    cancelled_at = Column(DateTime, nullable=True)
    cancel_reason = Column(String, nullable=True)
    started_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    paused_at = Column(DateTime, nullable=True)
    total_pause_seconds = Column(Integer, default=0, nullable=False)
    ended_at = Column(DateTime, nullable=True)
    total_duration_seconds = Column(Integer, default=0, nullable=False)
    total_cost = Column(Float, default=0.0, nullable=False)
    total_distance_meters = Column(Float, default=0.0, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False
    )

    user = relationship("User")
    scooter = relationship("Scooter")
    station = relationship("Station")


Index("ix_rides_user_status", Ride.user_id, Ride.status)
Index("ix_rides_scooter_status", Ride.scooter_id, Ride.status)
Index("ix_rides_started_at", Ride.started_at)
Index("ix_rides_unlock_deadline", Ride.unlock_deadline)
