# Minimal Weather Dashboard

This repository contains a minimal weather dashboard project with:
- Backend: FastAPI (Python) talking to OpenWeatherMap and MongoDB
- Frontend: Angular (TypeScript) minimal app that searches weather and stores favorite cities
- Docker Compose to run MongoDB and the backend

Quickstart

1. Copy env files

```bash
cp .env.example backend/.env
# Edit backend/.env to set OPENWEATHER_API_KEY
```

2. Start with Docker (starts Mongo and backend)

```bash
docker compose up --build
```

3. Start frontend (in a separate terminal)

```bash
cd frontend
npm install
# You need Angular CLI installed globally or use npx
npx ng serve --open
```

Backend API

- GET /api/weather?city={city} -> returns OpenWeatherMap current weather
- POST /api/favorites -> body: { "city": "London" }
- GET /api/favorites -> list favorites
- DELETE /api/favorites/{id} -> remove favorite

Notes

- You must provide an OpenWeatherMap API key in `backend/.env`. Get one at https://openweathermap.org/api
- Frontend assumes backend is available at http://localhost:8000/api

Next steps / Additions

- Add form validation and nicer UI/UX on the frontend
- Add caching or rate-limiting to the backend
- Add Dockerfile and hosting for the frontend

