from fastapi import APIRouter, HTTPException, Depends
from fastapi import status
from typing import List
from .db import get_database
from .schemas import FavoriteIn, FavoriteOut
from .config import settings
import httpx

router = APIRouter()

@router.get("/weather")
async def get_weather(city: str | None = None, lat: float | None = None, lon: float | None = None):
    """Fetch current weather using OpenWeatherMap.

    Provide either `city` (name) or `lat` and `lon` (coordinates).
    """
    if not settings.openweather_api_key:
        raise HTTPException(status_code=500, detail="OpenWeather API key not configured")
    url = "https://api.openweathermap.org/data/2.5/weather"

    params = {"appid": settings.openweather_api_key, "units": "metric"}
    if city:
        params["q"] = city
    elif lat is not None and lon is not None:
        params["lat"] = lat
        params["lon"] = lon
    else:
        raise HTTPException(status_code=400, detail="Provide either 'city' or both 'lat' and 'lon'")

    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(url, params=params)
    if resp.status_code != 200:
        # propagate OpenWeather error
        try:
            detail = resp.json()
        except Exception:
            detail = resp.text
        raise HTTPException(status_code=resp.status_code, detail=detail)
    return resp.json()

@router.post("/favorites", response_model=FavoriteOut, status_code=status.HTTP_201_CREATED)
async def add_favorite(fav: FavoriteIn):
    db = get_database()
    data = {"city": fav.city}
    result = await db.favorites.insert_one(data)
    data["_id"] = str(result.inserted_id)
    return {"id": data["_id"], "city": data["city"]}

@router.get("/favorites", response_model=List[FavoriteOut])
async def list_favorites():
    db = get_database()
    items = []
    cursor = db.favorites.find()
    async for doc in cursor:
        items.append({"id": str(doc.get("_id")), "city": doc.get("city")})
    return items

@router.delete("/favorites/{fav_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_favorite(fav_id: str):
    db = get_database()
    result = await db.favorites.delete_one({"_id": __import__('bson').ObjectId(fav_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Favorite not found")
    return None
