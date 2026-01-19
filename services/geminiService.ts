
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiChatResponse = async (userMessage: string, chatHistory: {role: string, content: string}[]) => {
  if (!API_KEY) return "I'm sorry, I'm currently disconnected from my brain (API Key missing). Please check back later!";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    // Convert history to Gemini format
    const contents = chatHistory.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));
    
    // Add current message
    contents.push({ role: 'user', parts: [{ text: userMessage }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: `You are Aniruddha Adak's AI assistant. 
        Aniruddha is a Full Stack Developer and AI Engineer.
        He has expertise in Next.js (95%), React (90%), TypeScript (85%), Python (90%), and AI/ML (85%).
        Education: B.Tech from MAKAUT.
        Key Projects: FolioMotion, ContentCraft AI, MarketPulse AI, SupplyGuard AI, SkillSphere.
        Achievements: Hacktoberfest 2024 Contributor.
        Tone: Professional, friendly, and slightly tech-enthusiastic. 
        Keep responses concise. If someone asks for his contact, tell them to use the contact form on the website.`,
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 500,
      }
    });

    return response.text || "I couldn't generate a response. Try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong while processing your request.";
  }
};
