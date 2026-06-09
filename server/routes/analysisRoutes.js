import express from 'express';
import multer from 'multer';
import { analyzeDesign } from '../controllers/analysisController.js';
import { refinePrompt } from '../controllers/chatController.js';

const router = express.Router();

// Setup Multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 } // 20MB limit
});

router.post('/upload', upload.single('image'), analyzeDesign);
router.post('/refine', refinePrompt);

export default router;
