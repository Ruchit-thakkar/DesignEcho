import express from 'express';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import { analyzeDesign } from '../controllers/analysisController.js';
import { refinePrompt } from '../controllers/chatController.js';
import { protect } from '../features/auth/middlewares/authMiddleware.js';

const router = express.Router();

// Specific rate limiter for analysis to prevent abuse
const analysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // limit each user/IP to 15 requests per windowMs
  message: { error: 'Too many analysis requests. Please try again after 15 minutes.' }
});

// Setup Multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB limit
});

router.post('/upload', protect, analysisLimiter, upload.single('image'), analyzeDesign);
router.post('/refine', protect, analysisLimiter, refinePrompt);

export default router;
