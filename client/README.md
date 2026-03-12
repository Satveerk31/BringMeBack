# 🌐 BringMeBack — Client

The frontend application for BringMeBack, built with **React 19**, **Vite 7**, **Tailwind CSS 4**, and **DaisyUI 5**.

---

## 📑 Table of Contents

- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Pages](#-pages)
- [Components](#-components)
- [Context](#-context)
- [Authentication Flow](#-authentication-flow)
- [Scripts](#-scripts)
- [Deployment](#-deployment)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI library |
| Vite 7 | Build tool & dev server |
| Tailwind CSS 4 | Utility-first CSS |
| DaisyUI 5 | Tailwind component library (themes) |
| React Router 7 | Client-side routing |
| Axios | HTTP client |
| Lucide React | Icon library |
| React Hot Toast | Toast notifications |

---

## 🚀 Getting Started

```bash
cd client
pnpm install
pnpm dev
```

The dev server starts at `http://localhost:5173`.

---

## 🔐 Environment Variables

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL for the backend API (must include `/api`) |

> Vite inlines `VITE_*` variables at build time.

---

## 📁 Project Structure

```
client/
├── package.json
├── vite.config.js        # Vite + React + Tailwind plugin
├── vercel.json           # SPA rewrites for Vercel deployment
├── index.html            # HTML entry point
├── public/               # Static public assets
└── src/
    ├── main.jsx          # React entry point (BrowserRouter + ContextProvider)
    ├── App.jsx           # Root component — routing, OAuth handler, health check
    ├── index.css         # Global styles & Tailwind imports
    │
    ├── assets/           # Static assets (images, team data)
    │   └── assets.js
    │
    ├── components/       # Shared layout components
    │   ├── Navbar.jsx    # Responsive nav bar with theme toggle
    │   ├── Footer.jsx    # Site footer with links & socials
    │   └── LocationTest.jsx
    │
    ├── context/
    │   └── UserAuth.jsx  # Global context (user, theme, loading, navigate)
    │
    ├── pages/            # Route-level page components
    │   ├── Home.jsx      # Landing page with hero, categories, CTA
    │   ├── Browse.jsx    # Item feed with filters, nearby search, pagination
    │   ├── Profile.jsx   # User dashboard, stats, item management
    │   ├── AddItem.jsx   # Report lost/found item form
    │   ├── Item.jsx      # Single item detail view
    │   ├── About.jsx     # Team members & tech stack
    │   ├── Contact.jsx   # Contact form
    │   ├── Login.jsx     # Email/password + Google OAuth login
    │   ├── Signup.jsx    # Two-step signup (OTP verification)
    │   └── ForgotPassword.jsx  # Two-step password reset (OTP)
    │
    └── ui/               # Reusable presentational components
        └── ThemeController.jsx  # Light/dark theme toggle
```

---

## 📄 Pages

| Page | Route | Auth | Description |
|------|-------|------|-------------|
| **Home** | `/` | ✗ | Landing page — hero section, category grid, recovery steps, CTA |
| **Browse** | `/browse` | 🔒 | Item feed with category/status filters, text search, nearby geolocation mode (1–50 km radius), pagination |
| **Profile** | `/profile` | 🔒 | User dashboard — avatar, stats (total/recovered/success rate), item list with tabs (all/active/recovered), edit profile, toggle recovery, delete items |
| **AddItem** | `/add-item` | 🔒 | Report form — status (lost/found), title, category, description, image upload (up to 5, client-side compressed), geolocation capture |
| **Item** | `/item/:id` | 🔒 | Detail view — image carousel, badges, description, date, coordinates, reporter info |
| **About** | `/about` | ✗ | Team members, architecture cards, tech stack |
| **Contact** | `/contact` | ✗ | Contact form (name, email, subject, message) → sends email via API |
| **Login** | `/login` | ✗ | Email/password login + Google OAuth button |
| **Signup** | `/signup` | ✗ | Step 1: enter details + send OTP → Step 2: verify OTP + register |
| **ForgotPassword** | `/forgot-password` | ✗ | Step 1: email → OTP → Step 2: new password |

> 🔒 = Redirects to `/login` if not authenticated

---

## 🧩 Components

### Navbar
- Fixed position with blur backdrop
- Scroll-aware shrinking animation
- Desktop: pill-style nav links, profile dropdown, theme toggle
- Mobile: hamburger menu with slide-down panel
- Logout clears cookies and localStorage

### Footer
- Branding, navigation links, social media icons
- Rounded top corners design

### ThemeController
- Toggles between light and dark DaisyUI themes
- Persisted in localStorage

---

## 🔄 Context

### `UserAuth.jsx` — Global App Context

Provides via React Context API:

| Value | Type | Description |
|-------|------|-------------|
| `user` | object \| null | Current user data (persisted in localStorage) |
| `setuser` | function | Update user state |
| `theme` | string | Current theme (`light` / `dark`) |
| `settheme` | function | Update theme |
| `loading` | boolean | Global loading state |
| `setloading` | function | Update loading state |
| `navigate` | function | React Router `useNavigate` |

---

## 🔑 Authentication Flow

### Email/Password Login
1. User submits email + password on `/login`
2. `POST /api/user/auth/login` → server sets `httpOnly` JWT cookie
3. Client stores user data in context + localStorage

### Google OAuth Login
1. User clicks "Sign in with Google" → redirects to `/api/auth/google`
2. Google auth → server callback → redirects to client with `?oauth=success&token=...&user=...`
3. `App.jsx` extracts token from URL → calls `POST /api/user/auth/set-token` (sets cookie via AJAX)
4. User data stored in context + localStorage

### Signup with OTP
1. User fills signup form → `POST /api/otp/send-signup-otp` (sends 6-digit OTP to email)
2. User enters OTP → `POST /api/otp/verify-signup-otp`
3. On success → `POST /api/user/auth/signup` (registers + sets cookie)

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Vite dev server (`http://localhost:5173`) |
| `pnpm build` | Build for production → `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |

---

## 🌐 Deployment

### Vercel (Recommended)

1. Connect your GitHub repo to [Vercel](https://vercel.com)
2. Set **Root Directory** to `client`
3. Add environment variable: `VITE_API_URL=https://your-server-url.com/api`
4. Deploy — `vercel.json` handles SPA rewrites:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
   ```

