import { analyzeDesignWithGemini } from '../services/geminiService.js';
import { analysisQueue } from '../utils/queue.js';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyzeDesign = async (req, res) => {
  const io = req.app.get('io');
  const { socketId } = req.body;
  
  const emit = (event, data = null) => {
    if (socketId && io) {
      io.to(socketId).emit(event, data);
    }
  };

  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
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

    emit('analysis_complete', { message: 'Analysis successful' });

    res.status(200).json({
      success: true,
      analysis: analysisResult
    });

  } catch (error) {
    console.error('Analysis controller error:', error);
    emit('analysis_failed', { error: error.message || 'An error occurred during analysis' });
    res.status(500).json({ error: 'Failed to analyze design' });
  }
};
