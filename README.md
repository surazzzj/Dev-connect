# DevConnect
### Connect. Collaborate. Grow.

**DevConnect** is a full-stack developer networking platform designed to bring developers together in one place. Create your professional profile, publish projects, share knowledge, discover developers with overlapping skills, build meaningful connections, and communicate through persistent real-time messaging.

Built with a modern **React 19 + Spring Boot 4.1.0** architecture, DevConnect combines professional networking with an interactive developer community experience.

---

## Key Features

| Feature | Description |
|---|---|
| Public Landing Page | Responsive landing page with live DB-backed platform stats, monthly growth chart, trending projects, public activity feed, and feature showcase. |
| Authentication | Secure registration, login, JWT authentication, refresh token rotation, and BCrypt password hashing. |
| Developer Profiles | Personalized profiles with bio, role, company, skills, location, social links, avatar upload, posts tab, and projects tab. |
| Project Showcase | Publish, edit, delete, search, filter by tech stack, sort (`Trending`, `Latest`, `Most Liked`), upload thumbnails, track views, and like projects. |
| Community Feed | Create posts, share code snippets with syntax highlighting, images, links, and tags with interactive likes, comments, and feed filters. |
| Developer Connections | Skill-based developer discovery, search by name/skills/role/location, connection requests (send/accept/reject/cancel/remove), and follow/unfollow. |
| Real-Time Chat | Persistent MySQL direct messaging with image attachments, emoji picker, read receipts, unread indicators, WebSocket/STOMP live updates, and polling fallback. |
| Dashboard & Journey | Live developer statistics, 84-day contribution heatmap, real streaks, earned achievements, recent activity, and suggested connections. |
| Notifications | Real backend notifications for likes, comments, follows, and connection activity with read/unread state and navigation. |

---

## Tech Stack

**Frontend**
- React 19
- Vite
- JavaScript
- Tailwind CSS v4
- Axios
- Framer Motion
- WebSocket (STOMP + SockJS)

**Backend**
- Java 17
- Spring Boot 4.1.0
- Spring Security
- Spring Data JPA / Hibernate
- JWT Authentication
- WebSocket (STOMP)
- Maven

**Database & Services**
- MySQL 8
- Cloudinary (with local `/uploads/**` fallback)
- BCrypt

---

## Project Architecture

```text
                 DEVCONNECT
                      |
          +-----------+-----------+
          |                       |
      FRONTEND                 BACKEND
          |                       |
     React 19               Spring Boot 4.1
       Vite                   REST APIs
   Tailwind CSS             Spring Security
          |                  JWT + Refresh
       Axios                WebSocket / STOMP
          |                       |
          +-----------+-----------+
                      |
                  DATABASE
                      |
                    MySQL
                      |
              External Services
                  Cloudinary
```

## Project Structure

```text
DevConnect/
├── backend/                # Spring Boot 4.1.0 (Java 17)
│   ├── src/main/java/com/devconnect/backend/
│   │   ├── config/         # Security, CORS, JWT filter, WebSocket, Swagger, Cloudinary
│   │   ├── controller/     # Auth, User, Post, Comment, Like, Follow, Connection, Project, Message, Notification, Public, Upload
│   │   ├── dto/            # Request/response contracts
│   │   ├── entity/         # User, Post, Comment, Like, Follow, Connection, Project, ProjectLike, Conversation, Message, Notification
│   │   ├── exception/      # Custom exceptions & GlobalExceptionHandler
│   │   ├── repository/     # Spring Data JPA repositories
│   │   ├── security/       # JwtService
│   │   └── service/        # Service interfaces & transactional implementations
│   ├── Dockerfile
│   ├── docker-compose.yml
│   └── .env.example
└── frontend/               # React 19 + Vite + Tailwind CSS v4
    ├── src/
    │   ├── api/            # Axios client with auto JWT refresh interceptor
    │   ├── components/     # Navbar, Sidebars, Feed, Messages, Profile, UI components
    │   ├── context/        # AuthContext & AppContext
    │   ├── pages/          # Home, Login, Register, Dashboard, Feed, Projects, Explore, Connections, Search, Messages, Notifications, Profile, Settings
    │   ├── routes/         # AppRoutes & ProtectedRoute
    │   └── services/       # API service modules & WebSocket helper
    ├── vercel.json         # SPA rewrite rules
    └── .env.example
```

---

## Getting Started

### Prerequisites

- Java 17+
- Maven
- Node.js and npm
- MySQL 8+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/surazzzj/Dev-connect.git
cd Dev-connect
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
```

Configure `backend/.env`:

```env
DB_URL=jdbc:mysql://localhost:3306/devconnect?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret_at_least_32_characters
CORS_ALLOWED_ORIGINS=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`
Swagger API Docs: `http://localhost:8080/swagger-ui.html`

Run integration tests:

```bash
mvn test
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Optional: create `frontend/.env` to override API URLs:

```env
VITE_API_URL=http://localhost:8080/api
VITE_WS_URL=http://localhost:8080/ws
```

Start the dev server:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

---

## Deployment

| Component | Platform | Configuration |
|---|---|---|
| Frontend | Vercel | Root Directory: `frontend` (`vercel.json` handles SPA rewrites) |
| Backend | Render / Railway | Root Directory: `backend` (uses `backend/Dockerfile`, `${PORT:-8080}`) |
| Database | Managed MySQL | Set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` |
| Media Storage | Cloudinary | Optional — falls back to local `/uploads/**` if unset |

Configure all secrets via your hosting provider's environment settings. Never commit credentials to GitHub.

---

## Author

**Suraj Rawat**

Full-Stack Developer | MERN Stack | Java & Spring Boot | Exploring Generative AI

- GitHub: [@surazzzj](https://github.com/surazzzj)
- LinkedIn: [Suraj Rawat](https://linkedin.com/in/suraj-rawat-510bb1229)
- Portfolio: [Visit Portfolio](https://suraj-rawat-portfolio-xi.vercel.app)

---

<p align="center">
  <b>Built with passion, curiosity, and a love for technology.</b>
  <br/>
  <i>Connect. Collaborate. Grow.</i>
</p>
