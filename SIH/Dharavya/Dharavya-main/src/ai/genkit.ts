import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const apiKey = process.env.GOOGLE_GENAI_API_KEY || process.env.GOOGLE_API_KEY;

if (!apiKey) {
  // Surface a clear error early in server-side usage
  console.error(
    '[Genkit] Missing Google Gemini API key. Set GOOGLE_GENAI_API_KEY (preferred) or GOOGLE_API_KEY in your environment.'
  );
  // Throw error in production to prevent silent failures
  if (process.env.NODE_ENV === 'production') {
    throw new Error('GOOGLE_GENAI_API_KEY or GOOGLE_API_KEY must be set in production environment');
  }
}

export const ai = genkit({
  plugins: [googleAI({ apiKey: apiKey || '' })],
  model: 'googleai/gemini-2.0-flash-exp',
});
