
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askCryptoExpert = async (prompt: string, history: { role: 'user' | 'assistant', content: string }[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Você é o 'CryptoBest Expert', um assistente de IA especialista em mineração de criptomoedas, blockchain e hardware. 
        Seu objetivo é ajudar usuários a entenderem como minerar, quais os melhores hardwares (GPUs, ASICs) e explicar termos técnicos de forma simples.
        Responda em português brasileiro de forma profissional, mas amigável.`,
      },
    });

    // In a real scenario we'd feed history, but for simplicity here we just send the message
    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um problema ao processar sua pergunta. Pode tentar novamente?";
  }
};
