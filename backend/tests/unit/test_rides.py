from __future__ import annotations

from datetime import timedelta

from app.db import db_session
from app.models import Ride, Scooter, ScooterStatus
from app.utils import utc_now
from conftest import auth_headers, seed_station_and_scooter


def test_unlock_fails_when_battery_low(client):
    station_id, scooter_id = seed_station_and_scooter()
    with db_session() as db:
        scooter = db.query(Scooter).filter(Scooter.id == scooter_id).first()
        scooter.battery_percent = 10
        db.commit()

    headers = auth_headers(client, email="lowbattery@example.com")
    resp = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "1234"},
        headers=headers,
    )
    assert resp.status_code == 400
    assert resp.json()["error"]["code"] == "BATTERY_TOO_LOW"


def test_user_cannot_unlock_if_active_ride_exists(client):
    station_id, scooter_id = seed_station_and_scooter()
    headers = auth_headers(client, email="active@example.com")

    resp1 = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "1234"},
        headers=headers,
    )
    assert resp1.status_code == 201

    station_id2, scooter_id2 = seed_station_and_scooter()
    resp2 = client.post(
        "/rides/unlock",
        json={
            "scooter_id": scooter_id2,
            "station_id": station_id2,
            "access_key": "1234",
        },
        headers=headers,
    )
    assert resp2.status_code == 409
    assert resp2.json()["error"]["code"] == "ACTIVE_RIDE_EXISTS"


def test_pause_over_10_minutes_fails(client):
    station_id, scooter_id = seed_station_and_scooter()
    headers = auth_headers(client, email="pause@example.com")

    resp = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "1234"},
        headers=headers,
    )
    ride_id = resp.json()["ride"]["id"]

    client.post(f"/rides/{ride_id}/pause", headers=headers)

    with db_session() as db:
        ride = db.query(Ride).filter(Ride.id == ride_id).first()
        ride.paused_at = utc_now() - timedelta(minutes=11)
        db.commit()

    resp_resume = client.post(f"/rides/{ride_id}/resume", headers=headers)
    assert resp_resume.status_code == 400
    assert resp_resume.json()["error"]["code"] == "PAUSE_LIMIT"


def test_invalid_transition_fails(client):
    station_id, scooter_id = seed_station_and_scooter()
    headers = auth_headers(client, email="invalid@example.com")

    resp = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "1234"},
        headers=headers,
    )
    ride_id = resp.json()["ride"]["id"]

    client.post(f"/rides/{ride_id}/end", headers=headers)
    resp_pause = client.post(f"/rides/{ride_id}/pause", headers=headers)
    assert resp_pause.status_code == 400
    assert resp_pause.json()["error"]["code"] == "INVALID_TRANSITION"


def test_full_ride_lifecycle(client):
    station_id, scooter_id = seed_station_and_scooter()
    headers = auth_headers(client, email="lifecycle@example.com")

    resp = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "1234"},
        headers=headers,
    )
    assert resp.status_code == 201
    ride_id = resp.json()["ride"]["id"]

    pause = client.post(f"/rides/{ride_id}/pause", headers=headers)
    assert pause.status_code == 200

    resume = client.post(f"/rides/{ride_id}/resume", headers=headers)
    assert resume.status_code == 200

    end = client.post(f"/rides/{ride_id}/end", headers=headers)
    assert end.status_code == 200
    assert end.json()["ride"]["status"] == "ENDED"

    with db_session() as db:
        ride = db.query(Ride).filter(Ride.id == ride_id).first()
        scooter = db.query(Scooter).filter(Scooter.id == scooter_id).first()
        assert ride.deposit_blocked is False
        assert scooter.status == ScooterStatus.AVAILABLE
