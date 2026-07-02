# TradeSphere

![TradeSphere Banner](apps/frontend/public/media/images/kite-logo.svg)

> Modern stock & derivatives trading, simplified. TradeSphere is a premium fintech simulation platform with a scalable MERN workspace monorepo architecture.

## 🚀 Overview

TradeSphere is a complete end-to-end trading platform clone designed for speed, reliability, and an exceptional user experience. It features a modern marketing frontend, a high-performance interactive trading dashboard, and a robust Express backend.

## ✨ Key Features

- **High-Performance UI**: Real-time mock price updates and instant order execution.
- **Secure Auth**: JWT-based authentication with httpOnly refresh token flow, Zustand client state, and secure route protection.
- **Transparent Execution**: Simulated flat-fee pricing model (₹20 intraday and F&O trades).
- **Workspace Architecture**: Scalable NPM workspaces with shared configurations (`eslint`, `typescript`).
- **Original Fintech Branding**: Custom UI/UX that draws inspiration from industry leaders while maintaining an original, clean aesthetic.

## 🏗️ Architecture & Monorepo Structure

This project uses an `npm` workspace monorepo.

```text
TradeSphere/
├── apps/
│   ├── backend/        # Express.js REST API, MongoDB, JWT auth
│   ├── dashboard/      # React + Vite (Trading Portal on port 3001)
│   └── frontend/       # React + Vite (Marketing Site on port 3000)
├── packages/
│   ├── config-eslint/  # Shared ESLint configuration
│   └── config-typescript/ # Shared tsconfig
├── package.json        # Root workspace package.json
└── README.md
```

## 🛠️ Tech Stack

### Frontend & Dashboard
- **React 18** + **Vite**
- **Zustand** (Global state & auth management)
- **React Router v6** (Protected & Public routing)
- **Vanilla CSS / Custom CSS Variables** (Theming and Design System)
- **Material-UI Icons** / **Chart.js**

### Backend
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JWT** (Access + Refresh tokens with cookie management)
- **Bcrypt.js** (Password hashing)
- **Zod** (Schema validation)
- **Express Rate Limit** & **Helmet** (Security)

## 🔐 Authentication Flow

The application implements a secure, enterprise-grade authentication system:
1. **Login/Signup**: Credentials are exchanged for an `accessToken` (short-lived, returned in JSON) and a `refreshToken` (long-lived, returned as an `httpOnly` cookie).
2. **Persistence**: `Zustand` persists the `accessToken` in memory/localStorage.
3. **Axios Interceptors**: The `api.js` client automatically attaches the `accessToken` to headers.
4. **Silent Refresh**: On `401 Unauthorized`, the interceptor pauses outgoing requests, hits the `/auth/refresh` endpoint (which securely reads the `httpOnly` cookie), retrieves a new `accessToken`, and replays the paused requests.
5. **Route Protection**: `ProtectedRoute` and `PublicRoute` components ensure seamless transitions between the marketing site and the private dashboard.

## 💻 Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Mirza-Altamash/TradeSphere.git
   cd TradeSphere
   ```

2. **Install all workspace dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Copy `.env.example` to `.env` in `apps/backend/` and configure your MongoDB URI.
   ```bash
   # apps/backend/.env
   PORT=3002
   MONGO_URI=mongodb://127.0.0.1:27017/tradesphere
   JWT_ACCESS_SECRET=your_super_secret_access_key
   JWT_REFRESH_SECRET=your_super_secret_refresh_key
   FRONTEND_URL=http://localhost:3000
   DASHBOARD_URL=http://localhost:3001
   ```

4. **Run the Development Server**:
   From the root folder, run all three apps concurrently:
   ```bash
   npm run dev
   ```
   - Marketing Site: `http://localhost:3000`
   - Trading Dashboard: `http://localhost:3001`
   - Backend API: `http://localhost:3002`

## 📡 API Overview (High Level)

- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Authenticate and receive JWTs
- `POST /auth/refresh` - Silently refresh access token using cookie
- `POST /auth/logout` - Clear refresh cookie
- `GET /allHoldings` - Fetch portfolio holdings
- `GET /allPositions` - Fetch open positions
- `GET /allOrders` - Fetch order history

## 👨‍💻 Author

**Mirza Altamash**

## 📄 License

This project is for educational and simulation purposes. Feel free to fork and use it as a reference for scalable React/Node.js architecture.
