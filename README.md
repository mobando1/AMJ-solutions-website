# AMJ Solutions Website

## Requirements
- Node.js 18+ (recommended)

## Install
npm install

## Run (dev)
npm run dev

## Build
npm run build
npm run start

## Deployment (Railway)
Deployed on Railway. On every push to `main`, Railway builds with Nixpacks:
- Build: `npm run build`
- Start: `npm run start`

The server listens on the `PORT` injected by Railway (falls back to 5000 locally).
Set environment variables (e.g. `VITE_WEB3FORMS_KEY`) in the Railway project dashboard.
