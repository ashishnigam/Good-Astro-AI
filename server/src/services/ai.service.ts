import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const geminiModel = genAI.getGenerativeModel({ model: "gemini-pro" });

interface ChatResponse {
    content: string;
    source: 'openai' | 'gemini' | 'mock';
}

export const generateAstrologyInsight = async (
    message: string,
    userContext: any
): Promise<ChatResponse> => {
    const systemPrompt = `
    You are an expert Vedic Astrologer. 
    User Profile: ${JSON.stringify(userContext)}
    
    Provide a calm, reassuring, and insightful answer based on Vedic Astrology principles.
    Avoid fear-mongering. Focus on guidance.
    Reference planetary transits if applicable.
    Keep the tone mystical but modern.
  `;

    // Try OpenAI first
    if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_key_here') {
        try {
            const completion = await openai.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: message }
                ],
                model: "gpt-3.5-turbo",
            });

            return {
                content: completion.choices[0].message.content || "The stars are silent.",
                source: 'openai'
            };
        } catch (error) {
            console.error("OpenAI Error:", error);
            // Fallback to Gemini
        }
    }

    // Try Gemini
    if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_key_here') {
        try {
            const result = await geminiModel.generateContent(`${systemPrompt}\n\nUser Question: ${message}`);
            const response = await result.response;
            return {
                content: response.text(),
                source: 'gemini'
            };
        } catch (error) {
            console.error("Gemini Error:", error);
        }
    }

    // Mock Fallback if no keys or errors
    return {
        content: "I sense a strong planetary shift in your charts. (Note: Please configure API Keys in server/.env to get real AI insights).",
        source: 'mock'
    };
};
