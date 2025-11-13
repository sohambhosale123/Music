# mood-music

End-to-end starter for a Mood and Activity based Music recommendation system.

- Client: React + Vite + Tailwind (5173)
- Server: Node + Express + Postgres (4000 / 5432)
- ML: FastAPI text emotion microservice (8000/8001)
- Optional: Spotify integration stubs

## Local development

1) Postgres via Docker

```
docker compose up -d postgres
```

2) Server (Express)

```
cd server
npm install
cp .env.example .env   # set DATABASE_URL, JWT_SECRET, PORT
npm run migrate        # create tables
npm run seed           # insert sample tracks
npm run dev            # http://localhost:4000
```

3) Client (React)

```
cd client
npm install
npm run dev            # http://localhost:5173
```

4) ML Service (text emotion)

```
cd ml/text_emotion
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

## Seeding the database

- Using scripts (recommended):

```
cd server
npm run migrate
npm run seed
```

## Environment variables

- Client (`client/.env`):
  - `VITE_API_URL=http://localhost:4000`

- Server (`server/.env`):
  - `PORT=4000`
  - `DATABASE_URL=postgres://postgres:postgres@localhost:5432/mood_music`
  - `JWT_SECRET=change_me`
  - `SPOTIFY_CLIENT_ID=your_spotify_client_id` (optional)
  - `SPOTIFY_CLIENT_SECRET=your_spotify_client_secret` (optional)

## Deployment

### Client (Vercel)
- Framework: Vite (Static)
- Build command: `npm install && npm run build --workspace client`
- Output directory: `client/dist`
- Environment: `VITE_API_URL` pointing to your server URL

### Server (Render)
- Service type: Web Service (Node 20)
- Start command: `npm start`
- Build command: `npm install`
- Health check: `/api/health`
- Environment variables:
  - `PORT` (Render provides one; ensure app reads from it)
  - `DATABASE_URL` (Render Postgres connection string)
  - `JWT_SECRET`
  - Optional Spotify vars

### Database (Render Postgres)
- Create a Postgres instance
- Copy its `DATABASE_URL` into the server service
- Run migrations: `npm run migrate` (via Render Shell) and `npm run seed` as needed

## Security & privacy

- Webcam usage is explicitly permission-based in the browser.
- By default, the system does not store raw images. Only derived labels (e.g., "happy", "calm") are sent to the server.
- The server `POST /api/face-analyze` endpoint is a stub and does not persist images. Integrate a trusted analyzer only if needed.
- JWT-based auth is used. Keep `JWT_SECRET` secure and rotate periodically.

## Features checklist

MVP
- Mood + Activity input with local emoji and text
- Rule-based recommendations and playback via HTML5 audio
- Basic auth (register/login) and feedback capture
- Admin: simple CRUD for tracks, view feedback, export CSV

Nice-to-have
- Full Spotify OAuth and playback SDK integration
- Collaborative filtering in recommender
- ML webcam-based face emotion with on-device models and caching
- S3/MinIO media storage and CDN
- E2E tests and CI/CD
