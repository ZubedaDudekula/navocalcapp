
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

export const getMathInsight = async (expression: string, result: string): Promise<AIInsight> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Explain the mathematical process for: ${expression} = ${result}. Provide a clear explanation, breakdown of steps, and the core mathematical concept involved.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          explanation: { type: Type.STRING, description: "A brief summary of the calculation." },
          steps: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Step-by-step breakdown of the operation."
          },
          concept: { type: Type.STRING, description: "The underlying mathematical concept (e.g., Order of Operations, Trigonometry, Logarithms)." }
        },
        required: ["explanation", "steps", "concept"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const solveWordProblem = async (problem: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Act as a master mathematician. Solve this word problem step-by-step: ${problem}`,
  });
  return response.text;
};
