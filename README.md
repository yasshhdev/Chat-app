# Chat App

This repo hosts a simple WebSocket chat service and a React frontend that connects to it.

## Projects
- `chat-app-using-WS-BE`: TypeScript WebSocket server (port 3030).
- `chat-app-using-WS-FE`: React + Vite UI that connects to the backend.

## Prerequisites
- Node.js 18+ (recommended)
- npm (comes with Node)

## Setup
```sh
cd chat-app-using-WS-BE
npm install

cd ../chat-app-using-WS-FE
npm install
```

## Running locally
1) Start the WebSocket server:
```sh
cd chat-app-using-WS-BE
npm run dev
```

2) In a new terminal, start the frontend:
```sh
cd chat-app-using-WS-FE
npm run dev
```

The Vite dev server prints the local URL (default http://localhost:5173). The backend listens on `ws://localhost:3030`.

## Building
```sh
cd chat-app-using-WS-FE
npm run build
```

## Repo status
- Root `.gitignore` covers common Node/Vite build outputs, caches, and environment files.
- `dist` outputs are generated and not tracked.

