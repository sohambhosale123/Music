# Deploy to Render

## Backend (Web Service)
- Build: Docker, root: `server/`
- Health check: `GET /api/health`
- Env: `PORT=4000`, `DATABASE_URL=postgres://...`

## Database (PostgreSQL)
- Create a PostgreSQL instance on Render.
- Set `DATABASE_URL` in the backend service.

## Frontend (Static Site)
- Build command: `npm ci && npm run build`
- Publish directory: `client/dist`
- Node version: 20

## Local dev
```
docker compose up --build
npm run dev:server
npm run dev:client
```
