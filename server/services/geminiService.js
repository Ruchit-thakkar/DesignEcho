import { GoogleGenAI } from '@google/genai';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const analyzeDesignWithGemini = async (imageBuffer, mimeType, attempt = 1) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not defined');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const prompt = `
You are an expert design analyst and AI prompt engineer.
Analyze the provided design image and return a detailed, structured JSON response exactly matching the schema provided below. Do not include markdown formatting like \`\`\`json around the response, just the raw JSON object.

Required JSON Schema:
{
  "designType": {
    "type": "string",
    "confidenceScore": "number (0-100)"
  },
  "colorAnalysis": {
    "primaryColor": "string (hex)",
    "secondaryColor": "string (hex)",
    "accentColor": "string (hex)",
    "psychology": "string",
    "usagePurpose": "string"
  },
  "typographyAnalysis": {
    "category": "string",
    "style": "string",
    "weight": "string",
    "estimatedFamily": "string",
    "personality": "string"
  },
  "layoutAnalysis": {
    "gridStructure": "string",
    "alignment": "string",
    "composition": "string",
    "spacing": "string",
    "architecture": "string"
  },
  "visualHierarchy": {
    "primaryFocus": "string",
    "secondaryFocus": "string",
    "ctaLocation": "string",
    "eyeMovementPath": "string"
  },
  "marketingPsychology": {
    "emotionalTriggers": ["string"],
    "conversionStrategy": "string",
    "trustSignals": ["string"],
    "attentionMechanisms": ["string"]
  },
  "designDNA": {
    "industry": "string",
    "audience": "string",
    "style": "string",
    "tone": "string",
    "brandPersonality": "string",
    "visualEnergy": "string",
    "complexity": "string"
  },
  "similarityScore": {
    "score": "string (e.g., '94%')",
    "reasoning": "string"
  },
  "recreationDifficulty": {
    "level": "string (Easy, Medium, Hard, Extreme)",
    "reasoning": "string"
  },
  "recreationPrompt": "string (Highly detailed AI image generation prompt including layout, typography, colors, hierarchy, composition, design goals, branding style)",
  "editablePrompt": "string (Prompt builder template using variables like [HEADLINE], [SUBHEADLINE], [BRAND_NAME], [PRIMARY_COLOR], [SECONDARY_COLOR], [CTA_TEXT], [IMAGE_SUBJECT], [TARGET_AUDIENCE])"
}

Ensure the output is strictly valid JSON without any markdown code blocks or trailing characters.
`;

  try {
    const base64Image = imageBuffer.toString('base64');
    const safeMimeType = mimeType || 'image/jpeg';

    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Image,
                mimeType: safeMimeType
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: 'application/json',
      }
    });

    const responseText = result.text;
    
    console.log(`[Gemini] Analysis successful on attempt ${attempt}`);
    // Attempt to parse JSON safely
    try {
        return JSON.parse(responseText);
    } catch (e) {
        // Fallback: Try to clean up markdown if the model still returns it
        const cleaned = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleaned);
    }
  } catch (error) {
    console.error(`[Gemini] API error on attempt ${attempt}:`, error.message);
    
    // Check if error is 429 Too Many Requests or 503 Unavailable and we haven't exceeded 5 retries
    if ((error.message?.includes('429') || error.message?.includes('503')) && attempt <= 5) {
      const delay = Math.pow(2, attempt - 1) * 1000;
      console.log(`[Gemini] Rate limit or high demand hit. Retrying in ${delay}ms... (Attempt ${attempt + 1}/6)`);
      await sleep(delay);
      return analyzeDesignWithGemini(imageBuffer, mimeType, attempt + 1);
    }
    
    throw new Error('Failed to analyze design with Gemini');
  }
};

export const refinePromptWithGemini = async (currentPrompt, userInstruction, chatHistory, attempt = 1) => {
   if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not defined');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  
  const systemInstruction = "You are an AI prompt engineer assistant. Update the provided design generation prompt based on the user's instruction. Keep the variables like [HEADLINE] intact if they exist. Return ONLY the updated prompt text. Do not wrap in quotes or code blocks.";
  
  const prompt = `
Original Prompt:
${currentPrompt}

User Instruction:
${userInstruction}

Updated Prompt:`;

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
          systemInstruction: systemInstruction
      }
    });
    
    console.log(`[Gemini] Refinement successful on attempt ${attempt}`);
    return result.text.trim();
  } catch (error) {
    console.error(`[Gemini] Refinement error on attempt ${attempt}:`, error.message);
    
    // Exponential backoff for refine prompt as well (429 and 503)
    if ((error.message?.includes('429') || error.message?.includes('503')) && attempt <= 5) {
      const delay = Math.pow(2, attempt - 1) * 1000;
      console.log(`[Gemini] Refinement rate limit/high demand hit. Retrying in ${delay}ms... (Attempt ${attempt + 1}/6)`);
      await sleep(delay);
      return refinePromptWithGemini(currentPrompt, userInstruction, chatHistory, attempt + 1);
    }
    
    throw new Error('Failed to refine prompt');
  }
};
