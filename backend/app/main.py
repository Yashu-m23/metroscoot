from __future__ import annotations

import random
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from .db import Base, get_engine, init_engine, db_session
from .models import Scooter, ScooterStatus, Station
from .routes import auth, rides, scooters, stations
from .utils import utc_now


def create_app(db_url: str | None = None, seed: bool = True) -> FastAPI:
    init_engine(db_url)
    engine = get_engine()
    Base.metadata.create_all(bind=engine)

    app = FastAPI(title="MetroScoot API", version="0.1.0")
    app.state._engine = engine
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["http://localhost:5173"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.exception_handler(HTTPException)
    async def http_exception_handler(request: Request, exc: HTTPException):
        detail = exc.detail
        if isinstance(detail, dict) and "code" in detail and "message" in detail:
            return JSONResponse(status_code=exc.status_code, content={"error": detail})
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": {"code": "ERROR", "message": str(detail)}},
        )

    app.include_router(auth.router)
    app.include_router(stations.router)
    app.include_router(scooters.router)
    app.include_router(rides.router)

    if seed:

        @app.on_event("startup")
        def seed_data():
            with db_session() as db:
                if db.query(Station).count() > 0:
                    return
                stations_data = [
                    ("Metro Hub A", 12.9716, 77.5946, 400),
                    ("Metro Hub B", 12.9352, 77.6245, 350),
                    ("Metro Hub C", 12.9951, 77.6600, 450),
                ]
                stations = []
                for name, lat, lng, radius in stations_data:
                    stations.append(
                        Station(
                            name=name,
                            latitude=lat,
                            longitude=lng,
                            hub_radius_meters=radius,
                        )
                    )
                db.add_all(stations)
                db.flush()

                scooters = []
                hub_b_unavailable = {3, 7, 12}
                for station in stations:
                    for idx in range(1, 21):
                        scooter_id = f"SCOOTER_{station.id:02d}_{idx:02d}"
                        access_key = f"KEY-{station.id:02d}-{idx:02d}"
                        status = ScooterStatus.AVAILABLE
                        if station.id == 2 and idx in hub_b_unavailable:
                            status = ScooterStatus.MAINTENANCE
                        scooters.append(
                            Scooter(
                                id=scooter_id,
                                station_id=station.id,
                                battery_percent=random.randint(20, 100),
                                status=status,
                                access_key=access_key,
                                current_lat=station.latitude,
                                current_lng=station.longitude,
                                last_updated_at=utc_now(),
                            )
                        )
                db.add_all(scooters)
                db.commit()

    return app


app = create_app()
