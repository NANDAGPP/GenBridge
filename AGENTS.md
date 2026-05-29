<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

### Project overview

GenBridge (Jembatan Generasi) is a fully client-side Next.js 16 app (no backend/database). It connects elderly people with young volunteers through simulated video calls. All state is managed via React state and `localStorage`.

### Running the app

- **Dev server**: `npm run dev` (serves on `localhost:3000`)
- **Build**: `npm run build`
- **Lint**: `npm run lint` (ESLint 9 flat config)

### Key notes

- Package manager is **npm** (lockfile: `package-lock.json`).
- Node.js v22+ is available in the environment.
- Multi-tab testing: The video call uses WebRTC with a Socket.IO signaling server. Open two browser tabs (one as elderly, one as volunteer) to test the full call flow.
- The app uses Tailwind CSS v4 via `@tailwindcss/postcss` — there is no `tailwind.config.js`; configuration is in CSS files.
- Next.js 16.2.6 uses Turbopack by default for both dev and build.

### Backend (Signaling Server)

- Location: `server/` directory
- Stack: Express + Socket.IO (WebSocket-based WebRTC signaling)
- Install: `cd server && npm install`
- Run: `cd server && npm run dev` (starts on port 3001)
- Health check: `curl http://localhost:3001/health`
- Set `NEXT_PUBLIC_SIGNALING_URL=http://localhost:3001` in `.env.local` (already in `.env.example`)
- The signaling server is required for real WebRTC peer-to-peer video calls between tabs/devices. Without it, the call UI still works but without remote stream.
