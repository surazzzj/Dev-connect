# DevConnect

A full-stack developer networking platform built with **Spring Boot**, **MySQL**, **WebSocket (STOMP)**, **React 19**, **Vite**, and **Tailwind CSS v4**.

## Features

- **Authentication**: Register, login, refresh token rotation, BCrypt hashing, stateless JWT security, protected routes.
- **Developer Profiles**: Bio, headline/role, company, location, skills, GitHub/LinkedIn/portfolio links, avatar upload (Cloudinary with local fallback).
- **Posts & Feed**: Text, code snippets with syntax highlighting, links, tags, and optional image uploads; edit/delete with ownership checks; filtered feeds (`For You`, `Following`, `Connections`, `Trending`, `Latest`); likes & comments.
- **Connections & Discovery**: Search developers by name, role, location, or skills; send, accept, reject, cancel, and remove connections; follow/unfollow.
- **Direct Messaging (Chat)**: Persistent MySQL conversations & messages, image attachments, emoji picker, unread badges, read receipts, delete own messages, WebSocket + polling sync.
- **Dashboard & Notifications**: Live backend statistics, recent activity, suggested developers, and notification management.

## Project Structure

```
DevConnect/
├── backend/    # Spring Boot 4 (Java 17), JPA/Hibernate, MySQL, JWT, WebSocket
└── frontend/   # React 19, Vite, Tailwind CSS v4, Axios, Framer Motion
```

## Local Setup

### 1. Backend

Copy `backend/.env.example` to `backend/.env` and configure your MySQL, Cloudinary, and JWT values, or export them as environment variables:

```bash
cd backend
mvn spring-boot:run
```

API docs (Swagger UI): `http://localhost:8080/swagger-ui.html`

### 2. Frontend

Copy `frontend/.env.example` to `frontend/.env` if your API runs at a non-default URL:

```bash
cd frontend
npm install
npm run dev
```

App URL: `http://localhost:5173`

## Deployment

- **Frontend (Vercel)**: Set Root Directory to `frontend`, Framework Preset to `Vite`, and configure `VITE_API_URL=https://<your-backend-url>/api` (and optional `VITE_WS_URL=https://<your-backend-url>/ws`). `frontend/vercel.json` handles SPA routing.
- **Backend (Render / Railway / Docker)**: Use `backend/Dockerfile` with Root Directory `backend`. Set environment variables: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `CORS_ALLOWED_ORIGINS`, and optional `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
