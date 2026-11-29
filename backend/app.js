import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import errorMiddleware from './src/middleware/error.middleware.js';
import healthRouter from './src/routes/healthRoutes.js';
import authRouter from './src/routes/auth.routes.js';
import snippetRouter from './src/routes/snippet.routes.js';

const app = express();

// Trust Render's reverse proxy in production.
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Security headers
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

// Request parsing
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Routes
app.use('/api', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/snippets', snippetRouter);

// Centralized error handling (must remain last)
app.use(errorMiddleware);

export default app;
