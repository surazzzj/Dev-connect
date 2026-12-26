# DevConnect 🚀
### Connect. Collaborate. Grow.

**DevConnect** is a full-stack developer networking platform designed to bring developers together in one place. Create your professional profile, share knowledge, discover like-minded developers, build meaningful connections, and communicate through real-time messaging.

Built with a modern **React + Spring Boot** architecture, DevConnect combines professional networking with an interactive developer community experience.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure registration, login, JWT authentication, refresh token rotation, and BCrypt password hashing. |
| 👨‍💻 Developer Profiles | Personalized profiles with bio, skills, experience, location, social links, and profile images. |
| 📰 Social Feed | Create posts, share code snippets, images, links, and tags with interactive likes and comments. |
| 🤝 Developer Connections | Discover developers, send connection requests, manage connections, and follow users. |
| 💬 Real-Time Chat | Direct messaging with persistent conversations, image attachments, emoji support, read receipts, and unread indicators. |
| 🔔 Notifications | Stay updated with connection requests, interactions, and other activities. |
| 📊 Dashboard | Personalized dashboard with developer statistics, recent activity, and suggested connections. |
| 🔎 Developer Discovery | Find developers through name, skills, role, and location-based searches. |

## 🛠️ Tech Stack

**Frontend**
- React 19
- Vite
- JavaScript
- Tailwind CSS v4
- Axios
- Framer Motion
- WebSocket (STOMP)

**Backend**
- Java 17
- Spring Boot 4
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- WebSocket (STOMP)
- Maven

**Database & Services**
- MySQL
- Cloudinary
- BCrypt

**Development Tools**
- Git & GitHub
- Postman
- VS Code
- MySQL Workbench

---

## 🏗️ Project Architecture

DevConnect follows a client-server architecture with REST APIs for application operations and WebSocket communication for real-time messaging.

```text
                 DEVCONNECT
                      |
          +-----------+-----------+
          |                       |
      FRONTEND                 BACKEND
          |                       |
     React 19                Spring Boot 4
       Vite                  REST APIs
   Tailwind CSS             Spring Security
          |                  JWT Authentication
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

## 📂 Project Structure

```text
DevConnect/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── assets/
│   ├── public/
│   ├── vercel.json
│   └── package.json
│
└── README.md
```

## ⚙️ Getting Started

Follow these instructions to run DevConnect locally.

### Prerequisites

Make sure you have the following installed:

- Java 17+
- Maven
- Node.js and npm
- MySQL 8+
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/surazzzj/DevConnect.git

cd DevConnect
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a `.env` file using the provided example:

```bash
cp .env.example .env
```

Configure your environment variables:

```env
DB_URL=jdbc:mysql://localhost:3306/devconnect
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password

JWT_SECRET=your_secure_jwt_secret

CORS_ALLOWED_ORIGINS=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

API Documentation:

`http://localhost:8080/swagger-ui.html`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create your frontend environment file:

```env
VITE_API_URL=http://localhost:8080/api
VITE_WS_URL=http://localhost:8080/ws
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

---

## 🌐 Deployment

DevConnect supports separate frontend and backend deployment.

| Component | Platform | Configuration |
|---|---|---|
| Frontend | Vercel | Root Directory: `frontend` |
| Backend | Render / Railway | Root Directory: `backend` |
| Database | MySQL Hosting | Configure production database credentials |
| Image Storage | Cloudinary | Configure Cloudinary credentials |

**Frontend environment variables:**

```env
VITE_API_URL=https://your-backend-url/api
VITE_WS_URL=https://your-backend-url/ws
```

**Backend environment variables:**

```env
DB_URL=your_production_database_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
JWT_SECRET=your_production_jwt_secret
CORS_ALLOWED_ORIGINS=your_frontend_url
```

Configure all secrets through your deployment platform's environment settings. Never commit credentials to GitHub.

---

## 🔮 Future Enhancements

- Group conversations and community channels.
- Developer collaboration spaces.
- Advanced developer recommendations.
- Job and internship discovery.
- Enhanced profile analytics.
- Community events and discussions.

---

## 👨‍💻 Author

**Suraj Rawat**

Full-Stack Developer | MERN Stack | Java & Spring Boot | Exploring Generative AI

- GitHub: [@surazzzj](https://github.com/surazzzj)
- LinkedIn: [Suraj Rawat](https://linkedin.com/in/suraj-rawat-510bb1229)
- Portfolio: [Visit Portfolio](https://suraj-rawat-portfolio-xi.vercel.app)

---

<p align="center">
  <b>Built with passion, curiosity, and a love for technology. ❤️</b>
  <br/>
  <i>Connect. Collaborate. Grow.</i>
</p>
