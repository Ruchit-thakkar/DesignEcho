import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import connectDB from './config/db.js';
import analysisRoutes from './routes/analysisRoutes.js';
import authRoutes from './features/auth/routes/authRoutes.js';
import { setupSockets } from './sockets/socketHandler.js';
import { initTokenRefreshScheduler } from './services/tokenRefreshService.js';

dotenv.config();

// Connect to MongoDB
connectDB().then(() => {
  // Start token refresh background scheduler
  initTokenRefreshScheduler();
});

const app = express();
const server = http.createServer(app);

// Setup Socket.io
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

// Security middleware
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json());

// Make io available to routes/controllers
app.set('io', io);

// Setup routes
app.use('/api/auth', authRoutes);
app.use('/api/analysis', analysisRoutes);

// Socket.io handlers
setupSockets(io);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
