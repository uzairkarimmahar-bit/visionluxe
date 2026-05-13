import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const AIService = {
  async getRecommendations(userPreferences: string, availableProducts: Product[]): Promise<string[]> {
    if (!process.env.GEMINI_API_KEY) return [];

    try {
      const productList = availableProducts.map(p => `${p.id}: ${p.brand} ${p.name} (${p.category})`).join('\n');
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a luxury fashion stylist for Vision Luxe. 
        Available Products:
        ${productList}
        
        User Preference: ${userPreferences}
        
        Recommend 3 product IDs from the list that best match the preference. 
        Return ONLY a JSON array of IDs.`,
        config: {
          responseMimeType: "application/json",
        }
      });

      const text = response.text;
      if (text) {
        return JSON.parse(text);
      }
      return [];
    } catch (error) {
      console.error("AI Recommendation Error:", error);
      return [];
    }
  }
};
