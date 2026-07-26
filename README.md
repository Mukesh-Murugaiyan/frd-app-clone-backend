# FRD App Clone Backend 🚀

Production-ready Node.js, Express & TypeScript REST API backend for the **FRD (Friend & Dating)** mobile application.

## 🛠️ Features

- 🔐 **Authentication**: Email/Password and Phone OTP register & login with JWT tokens (`jsonwebtoken`, `bcryptjs`).
- 👤 **User Profiles**: Profile discovery feed, bio, interests, location, photo gallery, and preferences (dating / friendship).
- 💖 **Swipe & Match Engine**: Real-time mutual matching algorithm for likes & superlikes.
- 💬 **Messaging API**: Chat conversations history and instant messaging payload routing.
- 🎉 **Social Events & Hangouts**: Community event creation, local meetups discovery, and event registration.
- 🛡️ **Security**: Security headers (`helmet`), CORS configuration, input validation (`express-validator`), and global error handling middleware.

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```

The server will launch at `http://localhost:5000`.

---

## 📡 API Endpoints

### 🩺 Health Check
- `GET /api/v1/health` - Check API server status.

### 🔑 Authentication (`/api/v1/auth`)
- `POST /api/v1/auth/signup` - Register new user account.
- `POST /api/v1/auth/login` - Login with email or phone + password.
- `POST /api/v1/auth/send-otp` - Request Phone OTP code (Demo OTP: `123456`).
- `POST /api/v1/auth/verify-otp` - Verify Phone OTP code.
- `GET /api/v1/auth/me` - Get current authenticated user profile (Requires `Authorization: Bearer <token>`).

### 👤 Users & Discovery (`/api/v1/users`)
- `GET /api/v1/users/discover?mode=all` - Retrieve potential matches feed (dating, friendship, or all).
- `GET /api/v1/users/:id` - Fetch public user profile.
- `PUT /api/v1/users/profile` - Update authenticated user profile.

### 💖 Matches & Swiping (`/api/v1/matches`)
- `POST /api/v1/matches/swipe` - Record swipe (`like`, `pass`, `superlike`).
- `GET /api/v1/matches` - Get mutual matches list.

### 💬 Chat & Messages (`/api/v1/chats`)
- `GET /api/v1/chats/:matchId/messages` - Retrieve message history for a match.
- `POST /api/v1/chats/:matchId/messages` - Send a text message to a match.

### 🎉 Social Events (`/api/v1/events`)
- `GET /api/v1/events` - Get local meetup & event hangouts.
- `POST /api/v1/events` - Create a social event.
- `POST /api/v1/events/:id/join` - Join an event as an attendee.

---

## 📦 Scripts

- `npm run dev` - Start tsx hot-reloading dev server
- `npm run build` - Compile TypeScript to `dist/`
- `npm run lint` - Type-check TypeScript without emitting JS
- `npm start` - Run production build from `dist/index.js`
