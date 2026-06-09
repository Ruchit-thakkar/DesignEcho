import { analyzeDesignWithGemini } from '../services/geminiService.js';
import { analysisQueue } from '../utils/queue.js';
import User from '../features/auth/models/User.js';
import TokenTransaction from '../features/auth/models/TokenTransaction.js';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Lock mapping to prevent duplicate simultaneous requests from same user
const activeAnalyses = new Set();

export const analyzeDesign = async (req, res) => {
  const io = req.app.get('io');
  const { socketId } = req.body;
  const userId = req.user._id.toString();
  
  const emit = (event, data = null) => {
    if (socketId && io) {
      io.to(socketId).emit(event, data);
    }
  };

  // Prevent concurrent requests for the same user (race conditions & duplicate requests)
  if (activeAnalyses.has(userId)) {
    return res.status(409).json({ 
      error: 'An analysis is already in progress. Please wait for it to complete.' 
    });
  }

  activeAnalyses.add(userId);

  try {
    if (!req.file) {
      activeAnalyses.delete(userId);
      return res.status(400).json({ error: 'No image uploaded' });
    }

    // Fetch user and check token balance on the backend (authoritative)
    const user = await User.findById(req.user._id);
    if (!user) {
      activeAnalyses.delete(userId);
      return res.status(404).json({ error: 'User not found' });
    }

    // Handle existing users without a tokenBalance gracefully
    if (user.tokenBalance === undefined || user.tokenBalance === null) {
      user.tokenBalance = 9;
    }

    if (user.tokenBalance < 3) {
      activeAnalyses.delete(userId);
      return res.status(403).json({ 
        error: 'Insufficient tokens. Please wait for the weekly refresh.' 
      });
    }

    emit('upload_received', { message: 'Image received by server' });
    
    // Fire off the progress events asynchronously to simulate step-by-step thinking
    const simulateProgress = async () => {
      const delays = [
        { event: 'extracting_colors', delay: 1500 },
        { event: 'detecting_typography', delay: 1500 },
        { event: 'analyzing_layout', delay: 1500 },
        { event: 'mapping_hierarchy', delay: 1500 },
        { event: 'analyzing_psychology', delay: 1500 },
        { event: 'generating_prompts', delay: 2000 }
      ];
      
      for (const step of delays) {
        await sleep(step.delay);
        emit(step.event);
      }
    };
    
    // Start progress simulation but don't await it here so Gemini starts immediately
    const progressPromise = simulateProgress();
 
    // Analyze with Gemini using memory buffer and the global queue
    console.log(`[Controller] Adding analysis to queue for socket: ${socketId}`);
    const analysisResult = await analysisQueue.add(() => 
      analyzeDesignWithGemini(req.file.buffer, req.file.mimetype)
    );
    console.log(`[Controller] Analysis completed for socket: ${socketId}`);
    
    // Wait for the simulation to finish at least (so the UI looks good)
    await progressPromise;

    // Deduct tokens ONLY after a successful analysis request
    user.tokenBalance = Math.max(0, user.tokenBalance - 3);
    await user.save();

    // Log token transaction for audit purposes
    await TokenTransaction.create({
      userId: user._id,
      actionType: 'consume',
      tokensUsed: 3,
      remainingTokens: user.tokenBalance
    });

    emit('analysis_complete', { message: 'Analysis successful' });

    res.status(200).json({
      success: true,
      analysis: analysisResult,
      tokenBalance: user.tokenBalance
    });

  } catch (error) {
    console.error('Analysis controller error:', error);
    emit('analysis_failed', { error: error.message || 'An error occurred during analysis' });
    res.status(500).json({ error: 'Failed to analyze design' });
  } finally {
    // Release lock for this user
    activeAnalyses.delete(userId);
  }
};
