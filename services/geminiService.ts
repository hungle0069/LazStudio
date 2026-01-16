
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { TrendingInsight, AIEditResponse } from "../types";

// Note: process.env.API_KEY is pre-configured
const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Helper to handle retries with exponential backoff for 429 errors
 */
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3, initialDelay = 2000): Promise<T> {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const isQuotaError = 
        error?.message?.includes('RESOURCE_EXHAUSTED') || 
        error?.status === 429 || 
        (error?.toString && error.toString().includes('429'));
      
      if (isQuotaError && i < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, i);
        console.warn(`Quota exceeded. Retrying in ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

/**
 * Edit an image using Gemini 2.5 Flash Image (Nano Banana)
 */
export const editImageWithAI = async (
  imageBase64: string,
  prompt: string
): Promise<AIEditResponse> => {
  return withRetry(async () => {
    const ai = getAIClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: imageBase64.split(',')[1] || imageBase64,
            },
          },
          {
            text: prompt
          },
        ],
      },
    });

    let imageUrl = '';
    let text = '';

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      } else if (part.text) {
        text = part.text;
      }
    }

    return { imageUrl, text };
  });
};

/**
 * Use Google Search Grounding to find design trends
 */
export const fetchTrendingDesignInsights = async (topic: string): Promise<TrendingInsight> => {
  return withRetry(async () => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `What are the current trending ${topic} in digital design for 2024 and 2025? Provide a concise summary.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web?.title || 'External Source',
        uri: chunk.web?.uri || ''
      }));

    return {
      title: `Design Trends for ${topic}`,
      summary: response.text || "No summary available.",
      sources: sources as { title: string; uri: string }[]
    };
  });
};

/**
 * Analyze resource content for better descriptions or tags
 */
export const analyzeContent = async (text: string): Promise<string> => {
  return withRetry(async () => {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Switched to flash for efficiency and higher quota
      contents: `Analyze the following product description and suggest 5 improved SEO-friendly tags and a more professional summary: ${text}`,
    });
    return response.text || "";
  });
};
