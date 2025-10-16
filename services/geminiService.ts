import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Opinion } from "../types";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("API_KEY environment variable not found. Gemini API functionality will be disabled.");
}

export const isGeminiAvailable = (): boolean => !!ai;

export const summarizeOpinionsForAdmin = async (opinionsToSummarize: Opinion[]): Promise<string> => {
  if (!ai) {
    return "Gemini API no está disponible. Verifica la configuración de API_KEY.";
  }
  if (opinionsToSummarize.length === 0) {
    return "No hay opiniones pendientes para resumir.";
  }

  const opinionsText = opinionsToSummarize.map(op => `Título: ${op.title}\nContenido: ${op.content}`).join("\n\n---\n\n");

  const prompt = `
Eres un asistente para directivos de una institución educativa.
Resume las siguientes opiniones de estudiantes de forma concisa, destacando los temas principales y preocupaciones recurrentes.
Formato deseado:
- Un resumen general (2-3 frases).
- Puntos clave (lista de viñetas).

Opiniones:
${opinionsText}
`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash', // Use the specified model
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error al generar resumen con Gemini:", error);
    if (error instanceof Error) {
        if (error.message.includes("API key not valid")) {
             return "Error: La API key de Gemini no es válida. Por favor, verifica la configuración.";
        }
         return `Error al contactar Gemini API: ${error.message}`;
    }
    return "Error desconocido al generar resumen con Gemini.";
  }
};