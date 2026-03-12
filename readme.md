# 🔙 BringMeBack

A community-driven **lost & found platform for India** — helping people report, discover, and recover lost items and pets through location-based matching.

> _Lost it? Find it. Found it? Return it._

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Scripts](#-scripts)
- [API Reference](#-api-reference)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

- **Report Lost / Found Items** — with images (up to 5), description, category, and geolocation
- **Browse Nearby** — geospatial search within a configurable radius (1–50 km)
- **Category Filters** — wallet, phone, documents, keys, pet, bag, and more
- **Google OAuth** — one-click sign-in with Google
- **Email OTP** — secure signup verification and password reset
- **User Dashboard** — manage your reports, track recovery stats, edit profile
- **Item Recovery Toggle** — mark items as recovered
- **Contact Form** — reach the team directly via email
- **Dark / Light Theme** — toggle with DaisyUI theme controller
- **Responsive Design** — works on mobile, tablet, and desktop
- **Health Check** — automatic server ping every 5 minutes

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, DaisyUI 5, React Router 7, Axios, Lucide Icons |
| **Backend** | Express 5, Node.js, Mongoose (MongoDB), Passport.js (Google OAuth) |
| **Database** | MongoDB (Atlas or local) |
| **Auth** | JWT (httpOnly cookies), Google OAuth 2.0, bcrypt, OTP via email |
| **Storage** | Cloudinary (image uploads) |
| **Email** | Nodemailer (Gmail SMTP) |
| **DevTools** | pnpm, ESLint, Prettier, Concurrently, Nodemon |
| **Deployment** | Vercel (client), Render/Railway (server) |

---

## 📁 Project Structure

```
BringMeBack/
├── package.json              # Root monorepo scripts (pnpm workspaces)
├── readme.md                 # ← You are here
│
├── client/                   # React + Vite frontend
│   ├── package.json
│   ├── vite.config.js
│   ├── vercel.json           # SPA rewrites for Vercel
│   ├── public/
│   └── src/
│       ├── App.jsx           # Root component, routing, OAuth handler
│       ├── main.jsx          # Entry point
│       ├── index.css          # Global styles
│       ├── assets/           # Static assets
│       ├── components/       # Navbar, Footer, LocationTest
│       ├── context/          # UserAuth (global state via Context API)
│       ├── pages/            # Home, Browse, Profile, AddItem, Item, etc.
│       └── ui/               # Reusable UI components (ThemeController, etc.)
│
└── server/                   # Express + MongoDB backend
    ├── package.json
    ├── index.js              # App entry point
    └── src/
        ├── config/           # DB, Cloudinary, Passport setup
        ├── controller/       # Route handlers (auth, items, users, etc.)
        ├── middlewares/      # JWT auth middleware
        ├── models/           # Mongoose schemas (User, Item, OTP)
        ├── routes/           # Express route definitions
        └── utils/            # Helper functions, mailer
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **pnpm** ≥ 9 (`npm install -g pnpm`)
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Cloudinary** account ([cloudinary.com](https://cloudinary.com))
- **Google OAuth** credentials ([console.cloud.google.com](https://console.cloud.google.com))

### 1. Clone the repository

```bash
git clone https://github.com/your-username/BringMeBack.git
cd BringMeBack
```

### 2. Install dependencies

```bash
pnpm install
```

This runs `pnpm -C client install && pnpm -C server install` via the root `install` script.

### 3. Set up environment variables

Create `.env` files in both `client/` and `server/` directories. See [Environment Variables](#-environment-variables).

### 4. Run the dev servers

```bash
pnpm dev
```

This starts both client (Vite on `http://localhost:5173`) and server (Express on `http://localhost:5000`) concurrently.

---

## 🔐 Environment Variables

### `server/.env`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bringmeback
JWT_SECRET=your_jwt_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

API_URL=http://localhost:5000/api
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
CREATOR_EMAIL=your_email@gmail.com
```

### `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📜 Scripts

### Root (`/`)

| Command | Description |
|---------|-------------|
| `pnpm install` | Install dependencies for both client and server |
| `pnpm dev` | Start client + server concurrently |
| `pnpm format` | Format all files with Prettier |
| `pnpm lint` | Lint both client and server |

### Client (`/client`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Vite dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |

### Server (`/server`)

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start with Nodemon (hot reload) |
| `pnpm lint` | Run ESLint |

---

##  API Reference

**Base URL:** `/api`

### Authentication (`/api/user/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/signup` | ✗ | Register new user |
| POST | `/login` | ✗ | Login with email/password |
| POST | `/set-token` | ✗ | Set JWT cookie (used by OAuth flow) |
| GET | `/logout` | ✗ | Logout (clears cookie) |

### OAuth (`/api/auth`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/google` | ✗ | Initiate Google OAuth |
| GET | `/google/callback` | ✗ | Google OAuth callback |

### OTP (`/api/otp`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/send-signup-otp` | ✗ | Send OTP for signup verification |
| POST | `/verify-signup-otp` | ✗ | Verify signup OTP |
| POST | `/send-reset-otp` | ✗ | Send OTP for password reset |
| POST | `/verify-reset-otp` | ✗ | Verify OTP & reset password |

### Items (`/api/item`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create` | 🔒 | Create a lost/found item report |
| GET | `/all` | 🔒 | Get all items (paginated, default 5/page) |
| GET | `/count/items` | 🔒 | Get total item count |
| GET | `/nearby` | 🔒 | Geospatial nearby search (default 5 km) |
| GET | `/:id` | 🔒 | Get single item by ID |
| DELETE | `/:id` | 🔒 | Delete item (owner only) |

### User (`/api/user`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/profile` | 🔒 | Get current user profile |
| POST | `/profile/update` | 🔒 | Update username / avatar |
| GET | `/items` | 🔒 | Get current user's items |
| PATCH | `/items/:id/toggle-recovery` | 🔒 | Toggle item recovery status |

### Contact (`/api/send`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/contact` | ✗ | Send contact form email |

> 🔒 = Requires JWT token in `token` cookie (httpOnly)

---

## 🌐 Deployment

### Client → Vercel

1. Connect your GitHub repo to [Vercel](https://vercel.com)
2. Set the root directory to `client`
3. Add the environment variable: `VITE_API_URL=https://your-server-url.com/api`
4. Deploy — `vercel.json` handles SPA rewrites automatically

### Server → Render / Railway

1. Connect your GitHub repo
2. Set the root directory to `server`
3. Add all environment variables from `server/.env`
4. Set the start command to `node index.js`
5. Set `CLIENT_URL` to your Vercel deployment URL

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License.