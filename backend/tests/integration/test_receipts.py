from __future__ import annotations

from app.db import db_session
from app.models import Ride, RideStatus
from app.utils import utc_now
from conftest import auth_headers, seed_station_and_scooter


def test_current_ride_and_summary(client):
    station_id, scooter_id = seed_station_and_scooter()
    headers = auth_headers(client, email="summary@example.com")

    resp = client.post(
        "/rides/unlock",
        json={"scooter_id": scooter_id, "station_id": station_id, "access_key": "key"},
        headers=headers,
    )
    assert resp.status_code == 201

    current = client.get("/rides/current", headers=headers)
    assert current.status_code == 200
    assert current.json()["ride"]["status"] in ["ACTIVE", "PAUSED"]

    ride_id = current.json()["ride"]["id"]
    client.post(f"/rides/{ride_id}/end", headers=headers)

    receipts = client.get("/rides/receipts", headers=headers)
    assert receipts.status_code == 200
    assert receipts.json()["total"] == 1

    summary = client.get("/rides/summary", headers=headers)
    assert summary.status_code == 200
    assert summary.json()["total_rides"] == 1

    with db_session() as db:
        ride = db.query(Ride).filter(Ride.id == ride_id).first()
        ride.total_cost = 50.0
        ride.total_duration_seconds = 300
        ride.status = RideStatus.ENDED
        ride.ended_at = utc_now()
        db.commit()

    summary2 = client.get("/rides/summary", headers=headers)
    assert summary2.json()["total_spent"] == 50.0
