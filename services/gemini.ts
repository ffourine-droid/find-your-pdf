
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeBook = async (title: string, author: string, type: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a detailed 3-sentence summary and 3 relevant category tags for the ${type} book titled "${title}" by ${author}. Return in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            category: { type: Type.STRING },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["summary", "category", "tags"]
        }
      }
    });

    if (!response.text) return null;
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return null;
  }
};

export const getSmartRecommendations = async (bookTitles: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on these books in my library: ${bookTitles.join(", ")}, suggest 3 new books I might like with a brief reason why.`,
    });
    return response.text;
  } catch (error) {
    console.error("Recommendations failed:", error);
    return "Could not load recommendations at this time.";
  }
};
