# Book A Doctor MERN

Full-stack doctor booking app with a Vite React client and Express/MongoDB API.

## Local Development

```bash
npm run install:all
npm run dev:server
npm run dev:client
```

Copy `server/.env.example` to `server/.env` for local API configuration.

## Production Build

```bash
npm install
npm run build
npm start
```

The root `postinstall` installs both `server` and `client` dependencies. `npm run build` creates `client/dist`, and the Express server serves that build automatically when it exists.

## Required Environment Variables

Set these on the deployment platform:

```bash
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=<long-random-secret>
CLIENT_URL=https://your-app.example.com
SEED_DEMO_DATA=true
```

Use `SEED_DEMO_DATA=false` if you do not want the server to create demo doctors and wellness catalog records on startup.

For split frontend/backend hosting, set `client/.env` or platform build variables:

```bash
VITE_API_URL=https://your-api.example.com/api
```

For single-service hosting, keep `VITE_API_URL` unset or set it to `/api`.

## Health Check

```text
GET /api/health
```

Returns service status, MongoDB connection state, and uptime.

## Common Platform Settings

Build command:

```bash
npm install && npm run build
```

Start command:

```bash
npm start
```
