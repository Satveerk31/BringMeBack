# ⚙️ BringMeBack — Server

The backend API for BringMeBack, built with **Express 5**, **MongoDB** (Mongoose), **Passport.js** (Google OAuth), and **JWT** authentication.

---

## 📑 Table of Contents

- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [API Routes](#-api-routes)
- [Models](#-models)
- [Authentication](#-authentication)
- [Middleware](#-middleware)
- [Utilities](#-utilities)
- [Scripts](#-scripts)
- [Deployment](#-deployment)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| Express 5 | Web framework |
| Mongoose 9 | MongoDB ODM |
| Passport.js | Google OAuth 2.0 strategy |
| JWT (jsonwebtoken) | Token-based authentication |
| bcryptjs | Password hashing |
| Cloudinary | Image upload & storage |
| Nodemailer | Email delivery (OTP, contact form) |
| cookie-parser | Parse JWT from httpOnly cookies |
| dotenv | Environment variable management |
| disposable-email-domains | Block disposable/temp email signups |
| Nodemon | Hot-reload during development |

---

## 🚀 Getting Started

```bash
cd server
pnpm install
pnpm dev
```

The server starts at `http://localhost:5000`.

### Prerequisites

- **Node.js** ≥ 20
- **MongoDB** — local instance or [MongoDB Atlas](https://www.mongodb.com/atlas)
- **Cloudinary** account — for image uploads
- **Google Cloud Console** — OAuth 2.0 credentials
- **Gmail** — with [App Password](https://support.google.com/accounts/answer/185833) for SMTP

---

## 🔐 Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bringmeback
JWT_SECRET=your_strong_secret_key

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

API_URL=http://localhost:5000/api
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
CREATOR_EMAIL=contact_recipient@gmail.com
```

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWTs |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `API_URL` | Public base URL of this server (used in OAuth callback) |
| `CLIENT_URL` | Frontend URL (for CORS + OAuth redirect) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `EMAIL_USER` | Gmail address for sending OTP/contact emails |
| `EMAIL_PASS` | Gmail App Password |
| `CREATOR_EMAIL` | Email address that receives contact form submissions |

---

## 📁 Project Structure

```
server/
├── package.json
├── index.js              # App entry point — Express setup, middleware, route mounting
└── src/
    ├── config/
    │   ├── DB.js         # MongoDB connection (mongoose.connect)
    │   ├── cloudinary.js # Cloudinary SDK configuration
    │   └── passport.js   # Google OAuth 2.0 Passport strategy
    │
    ├── controller/
    │   ├── auth.controller.js    # Signup, login, set-token, logout
    │   ├── oauth.controller.js   # Google OAuth callback handler
    │   ├── otp.controller.js     # Send/verify OTP (signup + reset)
    │   ├── item.controller.js    # CRUD for lost/found items
    │   ├── user.controller.js    # Profile, user items, recovery toggle
    │   └── contact.controller.js # Contact form email sender
    │
    ├── middlewares/
    │   └── userAuth.middleware.js # JWT verification from cookies
    │
    ├── models/
    │   ├── user.model.js  # User schema
    │   ├── item.model.js  # Item schema (with GeoJSON)
    │   └── otp.model.js   # OTP schema (TTL auto-expiry)
    │
    ├── routes/
    │   ├── auth.routes.js    # /api/user/auth/*
    │   ├── oauth.routes.js   # /api/auth/*
    │   ├── otp.routes.js     # /api/otp/*
    │   ├── item.routes.js    # /api/item/*
    │   ├── user.routes.js    # /api/user/*
    │   └── contact.routes.js # /api/send/*
    │
    └── utils/
        ├── helper.js  # JWT, bcrypt, cookie utilities
        └── mailer.js  # Nodemailer (OTP email, contact email, validation)
```

---

## 📡 API Routes

### Health Check

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | ✗ | API running confirmation |
| GET | `/api/health` | ✗ | Health check endpoint |

### Authentication — `/api/user/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/signup` | ✗ | Register new user (uploads avatar to Cloudinary, hashes password, sets JWT cookie) |
| POST | `/login` | ✗ | Login with email/password (sets JWT cookie) |
| POST | `/set-token` | ✗ | Set JWT as httpOnly cookie (used after OAuth redirect) |
| GET | `/logout` | ✗ | Clear JWT cookie |

### Google OAuth — `/api/auth`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/google` | ✗ | Initiate Google OAuth flow (Passport) |
| GET | `/google/callback` | ✗ | Handle Google callback → redirect to client with token + user data in URL |

### OTP — `/api/otp`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/send-signup-otp` | ✗ | Generate 6-digit OTP, store in DB (3 min TTL), email to user |
| POST | `/verify-signup-otp` | ✗ | Validate OTP, delete on success |
| POST | `/send-reset-otp` | ✗ | Send OTP for password reset (rejects Google-auth users) |
| POST | `/verify-reset-otp` | ✗ | Verify OTP, hash new password, update user |

### Items — `/api/item`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create` | 🔒 | Create item report (uploads images to Cloudinary, stores GeoJSON location) |
| GET | `/all` | 🔒 | Get all items (paginated, default 5/page, newest first, populates reporter) |
| GET | `/count/items` | 🔒 | Get total item count |
| GET | `/nearby` | 🔒 | Geospatial search — `?lat=...&lng=...&radius=5` (km, uses `$geoNear`) |
| GET | `/:id` | 🔒 | Get single item with populated reporter info |
| DELETE | `/:id` | 🔒 | Delete item (owner only) |

### User — `/api/user`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/profile` | 🔒 | Get current user profile (excludes password) |
| POST | `/profile/update` | 🔒 | Update username and/or avatar (Cloudinary upload, blocked for Google-auth users) |
| GET | `/items` | 🔒 | Get all items created by current user |
| PATCH | `/items/:id/toggle-recovery` | 🔒 | Toggle item `isRecovered` status (owner only) |

### Contact — `/api/send`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/contact` | ✗ | Send contact form email (validates fields, rejects disposable emails) |

> 🔒 = Requires valid JWT in `token` cookie (httpOnly)

---

## 📦 Models

### User

| Field | Type | Details |
|-------|------|---------|
| `username` | String | — |
| `email` | String | Unique |
| `password` | String | Hashed with bcrypt (only for local auth) |
| `authProvider` | String | `local` or `google` (default: `local`) |
| `providerId` | String | Google profile ID |
| `avatarUrl` | String | Cloudinary URL |
| `emailVerified` | Date | — |

### Item

| Field | Type | Details |
|-------|------|---------|
| `title` | String | Required |
| `description` | String | — |
| `category` | String | Enum: `wallet`, `phone`, `documents`, `keys`, `pet`, `bag`, `other` |
| `status` | String | Enum: `lost`, `found` |
| `images` | [String] | Array of Cloudinary URLs |
| `location` | GeoJSON Point | `2dsphere` index for geospatial queries |
| `lostDate` | Date | — |
| `foundDate` | Date | — |
| `reportedBy` | ObjectId | Ref → User |
| `isRecovered` | Boolean | Default: `false` |
| `createdAt` | Date | Auto (timestamps) |
| `updatedAt` | Date | Auto (timestamps) |

### OTP

| Field | Type | Details |
|-------|------|---------|
| `email` | String | Required, unique |
| `otp` | String | Required, 6-digit |
| `createdAt` | Date | TTL: 180 seconds (auto-expires) |

---

## 🔑 Authentication

### JWT Strategy
- Tokens are signed with `JWT_SECRET` and expire in **7 days**
- Stored as `httpOnly`, `secure`, `SameSite=None` cookies
- Verified by the `userAuth` middleware on protected routes

### Google OAuth Flow
1. `GET /api/auth/google` → Passport redirects to Google consent screen
2. Google redirects back to `GET /api/auth/google/callback`
3. Passport strategy finds/creates user in DB
4. Controller generates JWT, redirects to client URL with `?oauth=success&token=...&user=...`
5. Client calls `POST /api/user/auth/set-token` to set the cookie via AJAX (cross-origin compatible)

### Password Reset
1. `POST /api/otp/send-reset-otp` → sends 6-digit OTP (3 min expiry)
2. `POST /api/otp/verify-reset-otp` → verifies OTP + hashes & saves new password

---

## 🛡️ Middleware

### `userAuth.middleware.js`

Protects routes by:
1. Reading JWT from `req.cookies.token`
2. Verifying with `jsonwebtoken`
3. Attaching `req.userId` for downstream controllers
4. Returns **401 Unauthorized** if token is missing or invalid

---

## 🔧 Utilities

### `helper.js`

| Export | Description |
|--------|-------------|
| `generateToken(userId)` | Signs a JWT with 7-day expiry |
| `verifyToken(token)` | Verifies and decodes a JWT |
| `clearCookies(res)` | Clears the `token` cookie |
| `hashPassword(password)` | Hashes with bcrypt (10 salt rounds) |
| `verifyPassword(plain, hash)` | Compares password with bcrypt |

### `mailer.js`

| Export | Description |
|--------|-------------|
| `sendOtpEmail(email, otp)` | Sends OTP verification email via Gmail SMTP |
| `sendContactEmail(data)` | Sends contact form submission to `CREATOR_EMAIL` |
| `isDisposableEmail(email)` | Checks against known disposable email domains |
| `isValidEmail(email)` | Regex email format validation |

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start server with Nodemon (hot reload) |
| `pnpm lint` | Run ESLint |

---

## 🌐 Deployment

### Render / Railway

1. Connect your GitHub repo
2. Set **Root Directory** to `server`
3. Set **Build Command** to `pnpm install`
4. Set **Start Command** to `node index.js`
5. Add all environment variables from `.env`
6. Make sure `CLIENT_URL` points to your deployed frontend

### Important Production Notes

- Set `CLIENT_URL` to your actual frontend domain (for CORS)
- Set `API_URL` to your actual server URL (for Google OAuth callback)
- Update Google Cloud Console with the production callback URL: `https://your-server.com/api/auth/google/callback`
- Use a strong, unique `JWT_SECRET`
- For MongoDB, use Atlas connection string in `MONGO_URI`
