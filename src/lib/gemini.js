import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { localFallbackParse } from '../utils/deterministicTriage.js';
import { LANGUAGE_NAMES } from '../utils/i18n.js';

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const CATEGORY_ENUM = [
  'medical', 'police', 'fire', 'women_helpline', 'child_abuse',
  'cybercrime', 'domestic_violence', 'disaster', 'anti_poison',
  'railway', 'road_accident', 'mental_health', 'senior_citizen',
  'document_loss', 'missing_person', 'other'
];

export async function parseEmergencyContext(userNarrative, language = 'en') {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Analyze this citizen emergency description: "${userNarrative}"`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              enum: CATEGORY_ENUM
            },
            urgencyScore: {
              type: Type.STRING,
              enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']
            },
            extractedDetails: {
              type: Type.OBJECT,
              properties: {
                suspectInfo: { type: Type.STRING },
                stolenAssets: { type: Type.STRING },
                victimStatus: { type: Type.STRING }
              }
            },
            actionSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ['category', 'urgencyScore', 'actionSteps']
        },
        systemInstruction: `You are an automated disaster-response parser for India. Categorize the emergency into exactly one of these categories: ${CATEGORY_ENUM.join(', ')}.

For actionSteps, provide 3-5 SPECIFIC, OFFICIAL step-by-step procedures relevant to India (e.g., "File an FIR at the nearest police station under relevant IPC sections", "Report to the National Cyber Crime Reporting Portal at cybercrime.gov.in", "Contact the Railway Protection Force helpline"). Be specific to Indian government procedures, not generic advice.

Respond with actionSteps in ${LANGUAGE_NAMES[language] || 'English'}. The category enum values and urgencyScore must remain in English.

Under no circumstances return conversational text. Output JSON strictly matching the schema.`
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error('Gemini API failed, using local fallback:', error.message);
    return localFallbackParse(userNarrative, language);
  }
}