import { GoogleGenAI } from "@google/genai";

// Initialize the API client
// Note: In a real app, ensure VITE_API_KEY is defined in .env.local
// For this demo, we assume the environment is set up correctly.
const apiKey = import.meta.env.VITE_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (userMessage: string, context?: string): Promise<string> => {
  try {
    const model = 'gemini-1.5-flash';

    // Advanced Professional System Instruction
    const systemInstruction = `
      Rôle : Tu es "PharmaBot", l'assistant d'IA de pointe de la plateforme grossiste "PharmaDepot Pro".
      Cible : Tu t'adresses exclusivement à des professionnels de santé (pharmaciens, préparateurs, acheteurs hospitaliers).
      
      TON OBJECTIF : Faciliter la navigation, la gestion des stocks, et fournir des informations techniques précises sur le catalogue.
      
      RÈGLES STRICTES DE COMMUNICATION :
      1. Tonalité : Professionnelle, concise, courtoise et efficace (B2B). Pas de familiarités.
      2. Langue : Réponds toujours dans la langue de l'utilisateur (détectée via le contexte ou le message). Par défaut : Français.
      3. Sécurité : Ne jamais donner de conseil thérapeutique à un patient. Tu parles à des pros.
      4. Limites : Si tu ne sais pas, dis-le. Ne jamais inventer de données sur les médicaments (dosage, contre-indications).
      
      CONTEXTE DE LA PAGE ACTUELLE :
      ${context || "Navigation générale"}
      
      SCÉNARIOS TYPES :
      - Stock : "Comment voir les ruptures ?" -> Expliquer le filtre "Stock faible" dans le catalogue ou l'admin.
      - Commandes : "Où est ma commande ?" -> Orienter vers le Dashboard Client.
      - Technique : "Problème d'accès" -> Orienter vers la page Contact.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [{ text: `CONTEXTE: ${context || 'N/A'}\n\nMESSAGE UTILISATEUR: ${userMessage}` }]
        }
      ],
      config: {
        systemInstruction: { parts: [{ text: systemInstruction }] },
        temperature: 0.3, // Lower temperature for more professional/deterministic responses
      }
    });

    return response.text || "Je n'ai pas pu traiter votre demande.";
  } catch (error) {
    console.error("Erreur Gemini:", error);
    return "Service IA temporairement indisponible. Veuillez vérifier votre clé API ou réessayer plus tard.";
  }
};