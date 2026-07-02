const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const { getDBStatus } = require('./config/db');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const holdingsRoutes = require('./modules/holdings/holdings.routes');
const positionsRoutes = require('./modules/positions/positions.routes');
const ordersRoutes = require('./modules/orders/orders.routes');
const authRoutes = require('./modules/auth/auth.routes');

const app = express();

// Security Headers
app.use(helmet());

// Strict CORS for frontend and dashboard
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:3000',
  process.env.DASHBOARD_URL || 'http://localhost:3001'
];
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Basic Rate Limiting for Auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'production' ? 20 : 1000, // limit each IP to 20 requests per windowMs for auth in prod, 1000 in dev
  message: 'Too many login attempts from this IP, please try again after 15 minutes'
});

app.use(bodyParser.json());
app.use(cookieParser());

// Health & Readiness Endpoints
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'up',
    timestamp: new Date(),
    dbConnected: getDBStatus()
  });
});

// Mount Routes (Keeping legacy root paths for frontend compatibility for now)
app.use('/', holdingsRoutes);
app.use('/', positionsRoutes);
app.use('/', ordersRoutes);
app.use('/auth', authLimiter, authRoutes);

// Unhandled Routes
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
