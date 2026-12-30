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

## Visual editor
The site owner signs in at `/admin` and edits text, photos, cards and sections on the page itself.
Edits are saved as a draft; visitors see them after **Publish**. Every publish can be restored.

Try it locally:

    PORT=5050 EDITOR_PASSWORD=a-long-password npm run dev

Set it up on Railway (both are required, otherwise the editor stays off and the site works as usual):
1. Attach a **volume** to the service, mounted at `/data`. Without one, edits would be lost on every deploy.
2. Add the variable `EDITOR_PASSWORD` (10 characters or more).

The volume holds all edits and uploaded photos, so turn on its backups in Railway.

How it works:
- `client/src/lib/content.tsx`: wrap copy in `<T id="page.piece">`, images in `<Photo>`, repeated cards in
  `<Items>` and page sections in `<Block>` to make them editable. The original copy stays in the code as the default.
- Only changes are stored, by id. **Don't rename or reuse an id** once the site is live, or its edits are lost.
- `client/src/editor/`: the editor, downloaded only by the owner's browser. `server/editor.ts`: sign-in, draft, publish, photos.
- Not editable: page titles and descriptions for Google, the contact form's fields and destination, and the
  Privacy and Terms text.
