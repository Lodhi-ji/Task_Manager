# Task Manager

A full-stack task management app with a Node.js/Express backend and a React 18/Vite frontend.

## Setup

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Running

### Backend (API server on port 3000)

```bash
cd backend
npm start
```

For development with auto-reload:

```bash
cd backend
npm run dev
```

### Frontend (dev server on port 5173)

```bash
cd frontend
npm run dev
```

## Testing

### Backend tests

```bash
cd backend
npm test
```

### Frontend tests

```bash
cd frontend
npm test
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/tasks` | Return all tasks |
| POST | `/tasks` | Create a task (`{ "title": "..." }`) |
| PATCH | `/tasks/:id` | Update a task (`{ "completed": true/false }`) |
| DELETE | `/tasks/:id` | Delete a task |
