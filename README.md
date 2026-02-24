# Travel Planner

A side project for planning trip itineraries. You can create trips, add activities per day, drag them around to reorder, and get a weather forecast for the trip dates. There's also a PDF/JSON export if you want to print or share it.

**Backend:** Java 21, Spring Boot, PostgreSQL, Flyway
**Frontend:** React + TypeScript, Tailwind CSS, React Query, dnd-kit

## Running it

Easiest way is Docker:

```bash
cp .env.example .env
# fill in the secrets in .env
docker compose up --build
```

App is on http://localhost:3000, API on :8080, Swagger on /swagger-ui.html.

For local dev without Docker:

```bash
# backend — needs Postgres running on localhost:5432
cd backend && mvn spring-boot:run

# frontend
cd frontend && npm install && npm run dev
```

## A few notes

- Auth uses JWT with refresh token rotation
- Weather data is mocked — if you want real forecasts, implement the `WeatherService` interface with an actual API key
- REST API is documented in Swagger if you want to poke around
