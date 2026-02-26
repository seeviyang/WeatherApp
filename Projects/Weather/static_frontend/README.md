# Static Fallback Frontend

This is a minimal, framework-free frontend to exercise the backend without needing Node or Angular CLI.

How to run:

1. Ensure the backend is running at http://localhost:8000 (use docker-compose or run locally).
2. In this folder, start a simple static server. Using Python 3:

```bash
cd static_frontend
python3 -m http.server 5500
```

3. Open http://localhost:5500 in your browser.

What it does:
- Search a city (calls GET /api/weather)
- Save favorites (POST /api/favorites)
- List favorites (GET /api/favorites)
- Remove favorite (DELETE /api/favorites/{id})

Notes:
- CORS: backend enables CORS for all origins in the scaffold, so this static server should be able to call the API.
- This is a fallback to test end-to-end quickly. If you want the full Angular app running, we can continue debugging the Angular CLI setup.
