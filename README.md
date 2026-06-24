# Shop West

Phase 0 foundation for a MERN clothing store. This phase contains only the application shell, MongoDB connection setup, health check API, shared error handling, routing, and placeholder pages.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
- MongoDB running locally, or a MongoDB connection string

## Setup

```powershell
npm install
Copy-Item server/.env.example server/.env
npm run dev
```

The frontend runs at `http://localhost:5173` and the backend at `http://localhost:5000`.

To check the API:

```powershell
Invoke-RestMethod http://localhost:5000/api/health
```

The health route remains available when MongoDB is not configured and reports the database state separately. Add `MONGODB_URI` to `server/.env` to enable the connection.

## Useful commands

```powershell
npm run dev:client
npm run dev:server
npm run build
npm start
```
