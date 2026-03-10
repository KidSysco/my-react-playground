# My React Playground

Frontend app powered by React + Vite.

## Deploy with Docker Desktop (Quick Start)

### Prerequisites
- Docker Desktop installed and running
- Open this project folder in a terminal

### 1) Build and start the frontend container
```bash
docker compose up --build
```

### 2) Open the app
- URL: http://localhost:5173

### 3) Stop containers
```bash
docker compose down
```

### 4) Rebuild from scratch (if dependencies change)
```bash
docker compose down
docker compose build --no-cache
docker compose up
```

## Useful local command (without Docker)
```bash
npm install
npm run dev
```
