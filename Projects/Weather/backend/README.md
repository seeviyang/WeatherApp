# Minimal Weather Dashboard - Backend

This is a FastAPI backend that provides:
- GET /api/weather?city={city} -> fetches current weather from OpenWeatherMap
- POST /api/favorites -> add a favorite city
- GET /api/favorites -> list favorite cities
- DELETE /api/favorites/{id} -> remove a favorite

Required environment variables (use `.env`):
- OPENWEATHER_API_KEY - your OpenWeatherMap API key
- MONGO_URI - MongoDB connection string

Quick run (local):

1. Create a virtualenv and install requirements

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```
2. Copy `.env.example` to `.env` and set values.
3. Run a MongoDB instance (see root docker-compose) or use a hosted Mongo.
4. Start the app:

```bash
uvicorn app.main:app --reload --port 8000
```

API docs available at `http://localhost:8000/docs`.
