import { refinePromptWithGemini } from '../services/geminiService.js';
import { analysisQueue } from '../utils/queue.js';

export const refinePrompt = async (req, res) => {
  const { currentPrompt, userInstruction, chatHistory } = req.body;

  if (!currentPrompt || !userInstruction) {
    return res.status(400).json({ error: 'currentPrompt and userInstruction are required' });
  }

  try {
    console.log(`[Controller] Adding chat refinement to queue`);
    const updatedPrompt = await analysisQueue.add(() => 
      refinePromptWithGemini(currentPrompt, userInstruction, chatHistory)
    );
    console.log(`[Controller] Chat refinement completed`);
    
    res.status(200).json({
      success: true,
      updatedPrompt
    });
  } catch (error) {
    console.error('Chat controller error:', error);
    res.status(500).json({ error: 'Failed to refine prompt' });
  }
};
