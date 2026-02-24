from __future__ import annotations

# ruff: noqa: E402

import os
import sys
import tempfile
import uuid
from typing import Generator

import pytest
from fastapi.testclient import TestClient

ROOT = os.path.dirname(os.path.dirname(__file__))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

from app.db import Base, db_session
from app.main import create_app
from app.models import Scooter, ScooterStatus, Station
from app.utils import utc_now


@pytest.fixture()
def client() -> Generator[TestClient, None, None]:
    db_fd, db_path = tempfile.mkstemp(prefix="metroscoot_test_", suffix=".db")
    os.close(db_fd)
    db_url = f"sqlite:///{db_path}"
    app = create_app(db_url, seed=False)

    Base.metadata.drop_all(bind=app.state._engine)
    Base.metadata.create_all(bind=app.state._engine)

    with TestClient(app) as client:
        yield client

    os.remove(db_path)


def seed_station_and_scooter() -> tuple[int, str]:
    with db_session() as db:
        station_name = f"Test Hub {uuid.uuid4().hex[:8]}"
        station = Station(
            name=station_name, latitude=12.0, longitude=77.0, hub_radius_meters=400
        )
        db.add(station)
        db.flush()
        scooter_id = f"SCOOTER_TEST_{uuid.uuid4().hex[:8]}"
        scooter = Scooter(
            id=scooter_id,
            station_id=station.id,
            battery_percent=80,
            status=ScooterStatus.AVAILABLE,
            current_lat=station.latitude,
            current_lng=station.longitude,
            last_updated_at=utc_now(),
        )
        db.add(scooter)
        db.commit()
        return station.id, scooter.id


def auth_headers(client: TestClient, email: str = "user@example.com") -> dict:
    client.post(
        "/auth/register",
        json={
            "name": "User",
            "email": email,
            "phone": "9999999999",
            "password": "password",
        },
    )
    resp = client.post("/auth/login", json={"email": email, "password": "password"})
    token = resp.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}
