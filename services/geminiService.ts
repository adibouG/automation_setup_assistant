import { GoogleGenAI, GenerateContentResponse, Content } from "@google/genai";
import { ChatMessage } from '../types';

export const getChatResponse = async (prompt: string, history: ChatMessage[]): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const geminiHistory: Content[] = history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: geminiHistory,
      config: {
        systemInstruction: `You are an expert AI assistant specializing in helping a user with a complex JSON configuration for a web automation task. 
        Your task is to answer user questions about the configuration.
        Help the user understand the different fields, what they mean, and suggest valid values or formats.
        If the user asks a question not related to the configuration, politely decline to answer.`,
      },
    });

    const response: GenerateContentResponse = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error('Gemini API error:', error);
    return "There was an error communicating with the AI. Please check the console for details.";
  }
};