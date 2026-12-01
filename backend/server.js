import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import db from './config/db.js';

import adminRoutes from './routes/admin.routes.js';
import supportEnquiryRoutes from './routes/support-enquiry.routes.js';
import contactEnquiryRoutes from './routes/contact-enquiry.routes.js';
import consultationEnquiryRoutes from './routes/consultation-enquiry.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// CORS CONFIGURATION
// ==========================================

const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header,
      // such as health checks from command-line tools.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

// ==========================================
// SECURITY
// ==========================================

app.use(helmet());

// ==========================================
// REQUEST BODY PARSING
// ==========================================

app.use(express.json({ limit: '10kb' }));

app.use(
  express.urlencoded({
    extended: true,
    limit: '10kb',
  }),
);

// ==========================================
// HEALTH CHECK
// ==========================================

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Modern Minds Digital API is running.',
    timestamp: new Date().toISOString(),
  });
});

// ==========================================
// API ROUTES
// ==========================================

app.use('/api/admin', adminRoutes);
app.use('/api/support-enquiries', supportEnquiryRoutes);
app.use('/api/contact-enquiries', contactEnquiryRoutes);
app.use('/api/consultation-enquiries', consultationEnquiryRoutes);

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {
  if (error.message === 'Not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'Origin not allowed.',
    });
  }

  console.error('Server error:', error);

  res.status(500).json({
    success: false,
    message: 'Internal server error.',
  });
});

// ==========================================
// START SERVER
// ==========================================

const startServer = async () => {
  try {
    await db.execute('SELECT 1');

    console.log('MySQL database connected successfully.');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Backend running on port ${PORT}`);
      console.log('Allowed frontend origins:', allowedOrigins);
    });
  } catch (error) {
    console.error('Unable to connect to MySQL:', error.message);
    process.exit(1);
  }
};

startServer();
