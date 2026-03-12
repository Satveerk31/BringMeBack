# 📋 Developer Instructions — BringMeBack

> **Read this before writing any code.** These are the rules and conventions every contributor must follow.

---

## 🔧 Project Setup

1. **Package manager:** Use **pnpm** only. Do not use npm or yarn.
2. **Node version:** ≥ 20 (LTS recommended).
3. Install everything from root:
   ```bash
   pnpm install
   ```
4. Copy env files before running:
   - `server/.env.example` → `server/.env`
   - Create `client/.env` with `VITE_API_URL=http://localhost:5000/api`
5. Start both client + server:
   ```bash
   pnpm dev
   ```

---

## 📁 Project Layout

```
BringMeBack/
├── client/     → React + Vite frontend (port 5173)
├── server/     → Express + MongoDB backend (port 5000)
├── package.json → Root monorepo scripts
```

- **Do not** put shared code in the root `src/`. Client and server are independent.
- Each has its own `package.json` and `eslint.config.js`.

---

## ✍️ Code Style & Formatting

### Prettier (enforced project-wide)

| Rule | Value |
|------|-------|
| Semicolons | Yes |
| Quotes | Single quotes (`'`) |
| Tab width | 2 spaces |
| Trailing commas | ES5 |
| Print width | 80 characters |
| Line endings | LF (`\n`) — no CRLF |

Run before committing:
```bash
pnpm format
```

### ESLint

- **Client:** React hooks rules, React Refresh rules, Prettier integration.
- **Server:** Node.js globals, `no-console` allowed, unused vars warned (prefix unused args with `_`).

Run lint:
```bash
pnpm lint
```

> ⚠️ **Do not disable ESLint rules** with inline comments (`// eslint-disable`) unless absolutely necessary. If you must, add a comment explaining why.

---

## 🗂️ File & Naming Conventions

| What | Convention | Example |
|------|-----------|---------|
| React components | PascalCase `.jsx` | `AddItem.jsx`, `Navbar.jsx` |
| Pages | PascalCase `.jsx` in `pages/` | `Browse.jsx`, `Profile.jsx` |
| Server files | camelCase with dot-separator | `auth.controller.js`, `item.model.js` |
| Routes | `<name>.routes.js` | `otp.routes.js` |
| Controllers | `<name>.controller.js` | `user.controller.js` |
| Models | `<name>.model.js` | `item.model.js` |
| Middleware | `<name>.middleware.js` | `userAuth.middleware.js` |
| Environment vars | UPPER_SNAKE_CASE | `MONGO_URI`, `JWT_SECRET` |
| Client env vars | Must start with `VITE_` | `VITE_API_URL` |

---

## 🔀 Git Workflow

### Branch naming
```
feature/<short-description>    → new features
fix/<short-description>        → bug fixes
refactor/<short-description>   → code refactoring
docs/<short-description>       → documentation only
```

### Commit messages

Use clear, imperative messages:
```
✅  Add geospatial nearby search for items
✅  Fix OAuth cookie not setting in production
❌  fixed stuff
❌  updates
```

### Before pushing

1. **Format:** `pnpm format`
2. **Lint:** `pnpm lint` — fix all errors
3. **Test locally:** Make sure both client and server start without errors
4. **No `.env` files** in commits — they are gitignored

---

## 🔐 Environment & Secrets

- **Never** commit `.env` files. They are in `.gitignore`.
- Update `.env.example` files when adding new environment variables.
- Server secrets: `JWT_SECRET`, Cloudinary keys, Google OAuth keys, email credentials.
- Client only has `VITE_API_URL` — it gets baked into the build at compile time.

---

## 🖥️ Client-Side Rules

### React
- **Functional components only** — no class components.
- Use **React Context** (`context/UserAuth.jsx`) for global state — no Redux.
- Use `axios` with `{ withCredentials: true }` for all API calls (for cookie auth).
- Protect routes in `App.jsx` using `user ? <Component /> : <Navigate to="/login" />`.

### Styling
- **Tailwind CSS 4 + DaisyUI 5** — no custom CSS files unless absolutely necessary.
- Use DaisyUI semantic classes (`bg-base-100`, `text-primary`, `btn-primary`) for theme compatibility.
- Both light and dark themes must look good — test both.

### Images
- User avatars and item images go through **Cloudinary** — never store locally.
- Compress images client-side before upload (already implemented in `AddItem.jsx`).
- Max 5 images per item.

### Routing
- All routes are defined in `App.jsx`.
- Navbar and Footer are conditionally hidden on `/login`, `/signup`, `/forgot-password`.

---

## ⚙️ Server-Side Rules

### Express
- All routes are prefixed under `/api/`.
- Use the existing pattern: `routes/ → controller/ → model/`.
- Always wrap controller logic in `try/catch` and return proper status codes.
- Use `req.userId` (set by `userAuth` middleware) for authenticated requests.

### Database
- Use **Mongoose** for all DB operations.
- Define schemas in `models/` — include proper validation and types.
- Use `timestamps: true` on all schemas.
- For geospatial queries, ensure `2dsphere` index on location fields.

### Authentication
- JWT is stored in an **httpOnly, secure, SameSite=None** cookie named `token`.
- Token expiry: **7 days**.
- For OAuth: token is passed via redirect URL, then set via `POST /set-token` endpoint.
- **Never** return passwords in API responses — always exclude with `.select('-password')` or omit.

### Email
- OTP codes expire in **3 minutes** (MongoDB TTL on OTP model).
- Block disposable email domains using `disposable-email-domains` package.
- Use Gmail SMTP with App Passwords (not regular password).

---

##  Common Pitfalls

| Problem | Solution |
|---------|----------|
| Cookie not set in production | Ensure `sameSite: 'None'`, `secure: true`, and use AJAX (`withCredentials`) — not redirect-based cookie setting |
| `VITE_*` env var undefined | Restart Vite dev server after changing `.env` |
| CORS errors | Make sure `CLIENT_URL` in server `.env` matches your actual frontend URL exactly (no trailing slash) |
| Google OAuth callback fails | `API_URL` must match the callback URL registered in Google Cloud Console |
| Geolocation not working | Browser requires HTTPS in production for `navigator.geolocation` |
| Image upload fails | Check Cloudinary credentials and ensure base64 size is under 50 MB (Express body limit) |
| `Date.now()` in render | Never call impure functions during React render — compute values in `useEffect` or `useMemo` |
| `setInterval` without cleanup | Always wrap in `useEffect` with a `return () => clearInterval(id)` cleanup |

---

## 📝 Adding New Features Checklist

- [ ] Create model in `server/src/models/` (if new data)
- [ ] Create controller in `server/src/controller/`
- [ ] Create route in `server/src/routes/` and mount in `server/index.js`
- [ ] Add `userAuth` middleware to protected routes
- [ ] Create page/component in `client/src/pages/` or `client/src/components/`
- [ ] Add route in `client/src/App.jsx`
- [ ] Update nav links in `Navbar.jsx` if needed
- [ ] Add any new env vars to `.env.example`
- [ ] Run `pnpm format && pnpm lint`
- [ ] Test on both light and dark themes
- [ ] Update README if the feature adds new endpoints or pages