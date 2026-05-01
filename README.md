# 🛡️ MilCom — Military Secure Communication System

<div align="center">

![MilCom Banner](https://img.shields.io/badge/MilCom-Secure%20Communication-22c55e?style=for-the-badge&logo=shield&logoColor=white)

[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/17/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?style=flat-square&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16+-336791?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![WebSocket](https://img.shields.io/badge/WebSocket-STOMP-FF6B6B?style=flat-square&logo=socket.io&logoColor=white)](https://stomp.github.io/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**A full-stack, military-grade secure communication platform with real-time messaging, role-based access control, and file sharing.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Setup Guide](#-setup-guide) • [API Docs](#-api-endpoints) • [Screenshots](#-screenshots)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Setup Guide](#-setup-guide)
  - [Prerequisites](#prerequisites)
  - [Step 1 — Clone the Repository](#step-1--clone-the-repository)
  - [Step 2 — Backend Setup](#step-2--backend-setup)
  - [Step 3 — Frontend Setup](#step-3--frontend-setup)
  - [Step 4 — Run the Application](#step-4--run-the-application)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [WebSocket Events](#-websocket-events)
- [Role-Based Access Control](#-role-based-access-control)
- [Security Features](#-security-features)
- [Default Demo Accounts](#-default-demo-accounts)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 Overview

**MilCom** is a full-stack, production-ready secure communication system inspired by military-grade communication platforms. It features a dark, tactical UI design with real-time messaging via WebSocket, JWT-based authentication, and a strict role-based access control (RBAC) system with three distinct roles: **Admin**, **Officer**, and **Soldier**.

Built as a portfolio-quality project demonstrating:
- Secure REST API design with Spring Security
- Real-time bidirectional communication with STOMP/WebSocket
- Modern React frontend with responsive, military-themed UI
- JWT token lifecycle management
- Clean separation of concerns across all layers

---

## ✨ Features

### 🔐 Authentication & Security
- [x] Signup / Login system with form validation
- [x] **BCrypt** password hashing (strength 12)
- [x] **JWT** token generation, validation, and expiry (24h)
- [x] Stateless authentication — no server-side sessions
- [x] JWT auto-injected into every API request via Axios interceptor
- [x] Auto-redirect to login on token expiry (401 handling)

### 👥 Role-Based Access Control (RBAC)
- [x] Three roles: **ADMIN**, **OFFICER**, **SOLDIER**
- [x] Protected routes on frontend (ProtectedRoute component)
- [x] Method-level security on backend (`@PreAuthorize`)
- [x] Role-specific dashboards with different features

### 📊 Role-Based Dashboards
| Role | Dashboard Features |
|---|---|
| **ADMIN** | View all personnel, system stats, send broadcasts, monitor all messages |
| **OFFICER** | View unit soldiers, send direct orders, view unit transmissions |
| **SOLDIER** | Receive messages, view broadcasts, real-time inbox with unread badge |

### 💬 Real-Time Messaging
- [x] **Private** (one-to-one) messaging
- [x] **Group** messaging (unit-based)
- [x] **Broadcast** messaging (admin to all personnel)
- [x] Real-time delivery via **WebSocket + STOMP**
- [x] Message history loaded from REST API
- [x] Auto-scroll to latest message
- [x] Sent/received bubble styling (WhatsApp-like)

### 📁 File Sharing
- [x] Upload **PDF** and **image** files (PNG, JPG, GIF, WebP)
- [x] Drag-and-drop file upload with progress bar
- [x] Max file size: **10MB**
- [x] UUID-based filename storage (prevents path traversal)
- [x] Secure file download with proper Content-Disposition headers
- [x] File type validation on both frontend and backend

### 🎨 UI/UX
- [x] Military dark theme (deep navy + operational green)
- [x] Fully **responsive** design (mobile + desktop)
- [x] Mobile sidebar with overlay navigation
- [x] Loading states and skeleton screens
- [x] Toast notifications (success / error)
- [x] Animated message bubbles and transitions
- [x] Live connection status indicator (WS connected/offline)
- [x] Avatar initials with consistent color coding
- [x] Role badges with distinct colors

---

## 🛠 Tech Stack

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Java | 17 | Core language |
| Spring Boot | 3.2.5 | Application framework |
| Spring Security | 6.x | Authentication & authorization |
| Spring Data JPA | 3.2.5 | Database ORM |
| Spring WebSocket | 3.2.5 | Real-time communication |
| jjwt | 0.11.5 | JWT token library |
| Hibernate | 6.x | ORM implementation |
| Lombok | 1.18.32 | Boilerplate reduction |
| Maven | 3.9+ | Build tool |

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI library |
| Vite | 5 | Build tool & dev server |
| Tailwind CSS | 3 | Utility-first styling |
| @stomp/stompjs | 7 | WebSocket STOMP client |
| Axios | 1.7 | HTTP client |
| React Router DOM | 6 | Client-side routing |
| Lucide React | 0.390 | Icon library |
| React Hot Toast | 2.4 | Notification system |
| date-fns | 3.6 | Date formatting |

### Database & Infrastructure
| Technology | Version | Purpose |
|---|---|---|
| PostgreSQL | 16+ | Primary database |
| Hibernate DDL | auto | Schema management |

---

## 📁 Project Structure

```
secure-communication-system/
│
├── 📄 .gitignore                          # Excludes secrets, builds, node_modules
├── 📄 .env.example                        # Template for environment variables
├── 📄 README.md                           # This file
│
├── 📁 backend/                            # Spring Boot Application
│   ├── 📄 pom.xml                         # Maven dependencies
│   └── 📁 src/main/
│       ├── 📁 java/com/milcom/
│       │   ├── 📄 MilComApplication.java  # Application entry point
│       │   │
│       │   ├── 📁 config/
│       │   │   ├── 📄 SecurityConfig.java     # Spring Security rules
│       │   │   ├── 📄 WebSocketConfig.java    # STOMP broker setup
│       │   │   ├── 📄 CorsConfig.java         # Cross-origin settings
│       │   │   └── 📄 DataInitializer.java    # Seeds default users
│       │   │
│       │   ├── 📁 controller/
│       │   │   ├── 📄 AuthController.java     # /api/auth/**
│       │   │   ├── 📄 MessageController.java  # /api/messages/**
│       │   │   ├── 📄 UserController.java     # /api/users/**
│       │   │   ├── 📄 FileController.java     # /api/files/**
│       │   │   └── 📄 WebSocketController.java# @MessageMapping
│       │   │
│       │   ├── 📁 service/
│       │   │   ├── 📄 AuthService.java
│       │   │   ├── 📄 MessageService.java
│       │   │   ├── 📄 UserService.java
│       │   │   └── 📄 FileService.java
│       │   │
│       │   ├── 📁 repository/
│       │   │   ├── 📄 UserRepository.java
│       │   │   ├── 📄 MessageRepository.java
│       │   │   └── 📄 FileAttachmentRepository.java
│       │   │
│       │   ├── 📁 model/
│       │   │   ├── 📄 User.java
│       │   │   ├── 📄 Message.java
│       │   │   ├── 📄 FileAttachment.java
│       │   │   ├── 📄 Role.java           # Enum: ADMIN, OFFICER, SOLDIER
│       │   │   └── 📄 MessageType.java    # Enum: PRIVATE, GROUP, BROADCAST
│       │   │
│       │   ├── 📁 security/
│       │   │   ├── 📄 JwtTokenProvider.java       # JWT create/validate
│       │   │   ├── 📄 JwtAuthFilter.java          # Request interceptor
│       │   │   └── 📄 CustomUserDetailsService.java
│       │   │
│       │   └── 📁 dto/
│       │       ├── 📄 AuthRequest.java
│       │       ├── 📄 AuthResponse.java
│       │       ├── 📄 RegisterRequest.java
│       │       ├── 📄 MessageDTO.java
│       │       ├── 📄 SendMessageRequest.java
│       │       ├── 📄 UserDTO.java
│       │       ├── 📄 FileDTO.java
│       │       └── 📄 WebSocketMessageDTO.java
│       │
│       └── 📁 resources/
│           ├── 📄 application.properties          # ✅ Safe to commit (no secrets)
│           └── 📄 application-local.properties    # 🚫 Gitignored (real credentials)
│
└── 📁 frontend/                           # React + Vite Application
    ├── 📄 package.json
    ├── 📄 vite.config.js
    ├── 📄 tailwind.config.js
    ├── 📄 postcss.config.js
    ├── 📄 index.html
    ├── 📄 .env.local                      # 🚫 Gitignored (real URLs)
    │
    └── 📁 src/
        ├── 📄 main.jsx                    # React entry point
        ├── 📄 App.jsx                     # Router + Providers
        ├── 📄 index.css                   # Global styles + Tailwind
        │
        ├── 📁 context/
        │   ├── 📄 AuthContext.jsx         # Global auth state
        │   └── 📄 WebSocketContext.jsx    # STOMP client lifecycle
        │
        ├── 📁 services/
        │   ├── 📄 api.js                  # Axios instance + JWT interceptor
        │   ├── 📄 authService.js
        │   ├── 📄 messageService.js
        │   ├── 📄 fileService.js
        │   └── 📄 userService.js
        │
        ├── 📁 components/
        │   ├── 📄 Navbar.jsx              # Top navigation bar
        │   ├── 📄 Sidebar.jsx             # Personnel list
        │   ├── 📄 ChatWindow.jsx          # Main messaging area
        │   ├── 📄 MessageBubble.jsx       # Individual message
        │   ├── 📄 FileUpload.jsx          # Drag-and-drop uploader
        │   ├── 📄 AdminDashboard.jsx      # Admin view
        │   ├── 📄 OfficerDashboard.jsx    # Officer view
        │   ├── 📄 SoldierDashboard.jsx    # Soldier view
        │   ├── 📄 ProtectedRoute.jsx      # Auth guard
        │   └── 📄 LoadingSpinner.jsx
        │
        ├── 📁 pages/
        │   ├── 📄 LoginPage.jsx
        │   ├── 📄 RegisterPage.jsx
        │   ├── 📄 DashboardPage.jsx
        │   └── 📄 ChatPage.jsx
        │
        └── 📁 utils/
            └── 📄 helpers.js              # Time, avatar, file size utils
```

---

## 🗄️ Database Schema

```sql
-- Users table
CREATE TABLE users (
    id          BIGSERIAL PRIMARY KEY,
    username    VARCHAR(50)  UNIQUE NOT NULL,
    email       VARCHAR(100) UNIQUE NOT NULL,
    password    VARCHAR(255) NOT NULL,           -- BCrypt hashed
    role        VARCHAR(20)  NOT NULL,           -- ADMIN | OFFICER | SOLDIER
    unit        VARCHAR(100),                    -- e.g. "Alpha-7"
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages table
CREATE TABLE messages (
    id           BIGSERIAL PRIMARY KEY,
    sender_id    BIGINT NOT NULL REFERENCES users(id),
    receiver_id  BIGINT REFERENCES users(id),   -- NULL for BROADCAST
    content      TEXT   NOT NULL,
    message_type VARCHAR(20) NOT NULL,           -- PRIVATE | GROUP | BROADCAST
    is_read      BOOLEAN DEFAULT FALSE,
    timestamp    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- File attachments table
CREATE TABLE file_attachments (
    id            BIGSERIAL PRIMARY KEY,
    filename      VARCHAR(255) NOT NULL,         -- UUID-based stored name
    original_name VARCHAR(255) NOT NULL,         -- Original filename
    file_path     VARCHAR(500) NOT NULL,         -- Absolute path on server
    file_type     VARCHAR(100),                  -- MIME type
    file_size     BIGINT,                        -- Size in bytes
    uploader_id   BIGINT NOT NULL REFERENCES users(id),
    uploaded_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

> **Note:** Tables are auto-created by Hibernate on first startup (`ddl-auto=update`). No manual SQL needed.

---

## ⚙️ Setup Guide

### Prerequisites

Make sure you have the following installed:

| Tool | Version | Download |
|---|---|---|
| **Java JDK** | 17+ | [Microsoft OpenJDK](https://learn.microsoft.com/en-us/java/openjdk/download) or [Adoptium](https://adoptium.net/) |
| **Maven** | 3.8+ | [apache.org/maven](https://maven.apache.org/download.cgi) |
| **Node.js** | 18+ | [nodejs.org](https://nodejs.org/) |
| **PostgreSQL** | 14+ | [postgresql.org](https://www.postgresql.org/download/) |
| **Git** | any | [git-scm.com](https://git-scm.com/) |

**Verify installations:**
```bash
java -version    # should show 17+
mvn -version     # should show 3.8+
node -version    # should show 18+
npm -version     # should show 9+
psql --version   # should show 14+
```

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/secure-communication-system.git
cd secure-communication-system
```

---

### Step 2 — Backend Setup

#### 2a. Create the PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Inside psql shell:
CREATE DATABASE milcom_db;
\q
```

#### 2b. Configure Environment Variables

Copy the example file and fill in your real values:

```bash
# Copy example to the actual local config (gitignored)
cp .env.example backend/src/main/resources/application-local.properties
```

Edit `backend/src/main/resources/application-local.properties`:

```properties
DB_URL=jdbc:postgresql://localhost:5432/milcom_db
DB_USERNAME=postgres
DB_PASSWORD=your_actual_postgres_password

JWT_SECRET=your_base64_encoded_secret_min_32_chars
JWT_EXPIRATION=86400000

FILE_UPLOAD_DIR=./uploads
```

> **Generate a JWT Secret:**
> ```bash
> # PowerShell
> [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes("milcom-super-secret-2024-military-256bit"))
>
> # Or use: https://jwtsecret.com/generate
> ```

#### 2c. Install Dependencies & Run

```bash
cd backend
mvn spring-boot:run
```

**First startup will:**
1. Download all Maven dependencies (~2-3 mins on first run)
2. Auto-create all database tables
3. Seed 3 demo users (admin, officer1, soldier1)

**Look for this in the console:**
```
✅ Default admin user created: admin / Admin@123
✅ Demo officer created: officer1 / Officer@123
✅ Demo soldier created: soldier1 / Soldier@123
Started MilComApplication in 4.328 seconds
```

Backend is now running at **`http://localhost:8080`** ✅

---

### Step 3 — Frontend Setup

#### 3a. Configure Frontend Environment

Create `frontend/.env.local` (already gitignored):

```bash
# frontend/.env.local
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080/ws-native
```

#### 3b. Install Dependencies

```bash
cd frontend
npm install
```

#### 3c. Start Dev Server

```bash
npm run dev
```

Frontend is now running at **`http://localhost:5173`** ✅

---

### Step 4 — Run the Application

You need **two terminals** running simultaneously:

| Terminal | Command | URL |
|---|---|---|
| Terminal 1 (Backend) | `cd backend && mvn spring-boot:run` | `http://localhost:8080` |
| Terminal 2 (Frontend) | `cd frontend && npm run dev` | `http://localhost:5173` |

Open your browser at **`http://localhost:5173`** 🚀

---

## 🔑 Environment Variables

### Backend — `application-local.properties` (🚫 Never commit)

| Variable | Description | Example |
|---|---|---|
| `DB_URL` | PostgreSQL JDBC connection URL | `jdbc:postgresql://localhost:5432/milcom_db` |
| `DB_USERNAME` | Database username | `postgres` |
| `DB_PASSWORD` | Database password | `yourpassword` |
| `JWT_SECRET` | Base64-encoded JWT signing secret (min 256-bit) | `bWlsY29tLXN1cGVy...` |
| `JWT_EXPIRATION` | Token lifetime in milliseconds | `86400000` (24 hours) |
| `FILE_UPLOAD_DIR` | Server path for uploaded files | `./uploads` |

### Frontend — `.env.local` (🚫 Never commit)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend REST API base URL | `http://localhost:8080` |
| `VITE_WS_URL` | WebSocket connection URL | `ws://localhost:8080/ws-native` |

> ✅ **Safe to commit:** `application.properties`, `.env.example`
> 🚫 **Never commit:** `application-local.properties`, `.env.local`, `.env`

---

## 📡 API Endpoints

### Authentication (Public)

| Method | Endpoint | Body | Response |
|---|---|---|---|
| `POST` | `/api/auth/register` | `{ username, email, password, role, unit }` | `{ token, username, role, userId, unit }` |
| `POST` | `/api/auth/login` | `{ username, password }` | `{ token, username, role, userId, unit }` |

### Users (Requires JWT)

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/users` | ADMIN only | Get all users |
| `GET` | `/api/users/me` | Any role | Current user profile |
| `GET` | `/api/users/role/{role}` | Any role | Users by role |
| `GET` | `/api/users/stats` | ADMIN only | System statistics |

### Messages (Requires JWT)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/messages/send` | Send a message (PRIVATE/GROUP/BROADCAST) |
| `GET` | `/api/messages/get` | Get all messages for current user |
| `GET` | `/api/messages/conversation/{userId}` | Get conversation with a user |

**Send Message Request Body:**
```json
{
  "content": "Alpha team, move to position B!",
  "receiverId": 5,
  "messageType": "PRIVATE"
}
```
> For BROADCAST: set `receiverId: null` and `messageType: "BROADCAST"`

### Files (Requires JWT)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/files/upload` | Upload a file (multipart/form-data) |
| `GET` | `/api/files/download/{id}` | Download a file by ID |
| `GET` | `/api/files` | List all uploaded files |

**Upload Example (curl):**
```bash
curl -X POST http://localhost:8080/api/files/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "file=@/path/to/document.pdf"
```

---

## 🔌 WebSocket Events

**Connection URL:** `ws://localhost:8080/ws-native`

### Subscribe Channels

| Destination | Message Type | Description |
|---|---|---|
| `/topic/broadcast` | All users | Admin broadcast messages |
| `/user/queue/messages` | Current user | Private messages |
| `/topic/group/{unit}` | Unit members | Group messages (e.g. `/topic/group/Alpha-7`) |

### Publish Channel

| Destination | Description |
|---|---|
| `/app/chat.send` | Send a message via WebSocket |

**STOMP Connection Example (JavaScript):**
```javascript
import { Client } from '@stomp/stompjs'

const client = new Client({
  brokerURL: 'ws://localhost:8080/ws-native',
  connectHeaders: {
    Authorization: `Bearer ${jwtToken}`
  },
  onConnect: () => {
    // Subscribe to private messages
    client.subscribe('/user/queue/messages', (frame) => {
      const message = JSON.parse(frame.body)
      console.log('Received:', message)
    })

    // Send a message
    client.publish({
      destination: '/app/chat.send',
      body: JSON.stringify({
        content: 'Hello, soldier!',
        receiverId: 5,
        messageType: 'PRIVATE'
      })
    })
  }
})
client.activate()
```

---

## 🎖️ Role-Based Access Control

```
┌─────────────────────────────────────────────────────────┐
│                     RBAC Overview                        │
├──────────┬──────────────────────────────────────────────┤
│   Role   │  Permissions                                 │
├──────────┼──────────────────────────────────────────────┤
│  ADMIN   │  ✅ View all users                           │
│          │  ✅ Send broadcast to ALL                    │
│          │  ✅ View system statistics                   │
│          │  ✅ Send private messages to anyone          │
│          │  ✅ Upload/download files                    │
│          │  ✅ Access all API endpoints                 │
├──────────┼──────────────────────────────────────────────┤
│  OFFICER │  ✅ View soldiers in own unit               │
│          │  ✅ Send private messages to unit soldiers   │
│          │  ✅ Send group messages to unit              │
│          │  ✅ Upload/download files                    │
│          │  ❌ Cannot view all users                   │
│          │  ❌ Cannot send broadcasts                  │
├──────────┼──────────────────────────────────────────────┤
│  SOLDIER │  ✅ Receive private messages                │
│          │  ✅ Receive broadcasts                       │
│          │  ✅ Receive group messages from unit         │
│          │  ✅ Upload/download files                    │
│          │  ❌ Cannot send messages (view-only inbox)  │
│          │  ❌ Cannot view other users                 │
└──────────┴──────────────────────────────────────────────┘
```

---

## 🔒 Security Features

| Feature | Implementation |
|---|---|
| **Password Hashing** | BCrypt with strength 12 |
| **Authentication** | JWT (HS256), 24h expiry |
| **Authorization** | Spring Security + `@PreAuthorize` |
| **CSRF** | Disabled for stateless REST API |
| **Session** | Stateless — no server-side sessions |
| **SQL Injection** | Prevented by JPA/Hibernate parameterized queries |
| **XSS** | Content sanitized (HTML tags stripped) before saving |
| **Path Traversal** | UUID-based filenames prevent directory attacks |
| **File Type Validation** | MIME type checked server-side before storing |
| **CORS** | Configured to allow only trusted frontend origins |
| **JWT Exposure** | Stored in localStorage, injected via Axios interceptor |
| **Secrets** | Never hardcoded — loaded from `application-local.properties` |

---

## 👤 Default Demo Accounts

These are auto-seeded on first application startup:

| Username | Password | Role | Unit |
|---|---|---|---|
| `admin` | `Admin@123` | ADMIN | HQ |
| `officer1` | `Officer@123` | OFFICER | Alpha-7 |
| `soldier1` | `Soldier@123` | SOLDIER | Alpha-7 |

> ⚠️ **Change these credentials immediately in production!**

---

## 🖥️ Screenshots

> *(Add screenshots here after running the application)*

| Screen | Description |
|---|---|
| Login Page | Military-themed login with demo access buttons |
| Register Page | Role selection cards (Admin/Officer/Soldier) |
| Admin Dashboard | System stats, personnel table, broadcast panel |
| Officer Dashboard | Unit soldiers, quick message panel |
| Soldier Dashboard | Message inbox with real-time updates |
| Chat Interface | WhatsApp-like chat with file upload |

---

## 🚀 Building for Production

### Backend
```bash
cd backend
mvn clean package -DskipTests
java -jar target/milcom-backend-1.0.0.jar
```

### Frontend
```bash
cd frontend
npm run build
# Output in: frontend/dist/
```

> For production, set real environment variables on your server instead of using `application-local.properties`.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Aryan Gupta**

[![GitHub](https://img.shields.io/badge/GitHub-guptaaryan8092-181717?style=flat-square&logo=github)](https://github.com/guptaaryan8092)

---

<div align="center">

Made with ❤️ and ☕ | MilCom — Secure. Reliable. Operational.

</div>
