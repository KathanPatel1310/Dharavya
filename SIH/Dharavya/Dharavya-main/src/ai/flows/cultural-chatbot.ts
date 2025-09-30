// src/ai/flows/cultural-chatbot.ts
'use server';

/**
 * @fileOverview A cultural chatbot that answers questions about monuments.
 *
 * - culturalChatbot - A function that handles the chatbot interactions.
 * - CulturalChatbotInput - The input type for the culturalChatbot function.
 * - CulturalChatbotOutput - The return type for the culturalChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
// No heavy imports here to keep serverless cold starts minimal

const CulturalChatbotInputSchema = z.object({
  monumentName: z.string().describe('The name of the monument the user is asking about.'),
  query: z.string().describe('The user query about the monument.'),
});
export type CulturalChatbotInput = z.infer<typeof CulturalChatbotInputSchema>;

const CulturalChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
  intent: z.object({
    type: z.enum(['NONE', 'NAVIGATE', 'OPEN_GAME', 'OPEN_TRIP_PLANNER']).describe('High-level action the UI should take.'),
    route: z.string().optional().describe('Route to navigate to, if applicable.'),
  }).describe('UI intent for navigation or feature opening.'),
});
export type CulturalChatbotOutput = z.infer<typeof CulturalChatbotOutputSchema>;

export async function culturalChatbot(input: CulturalChatbotInput): Promise<CulturalChatbotOutput> {
  return culturalChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culturalChatbotPrompt',
  input: {schema: CulturalChatbotInputSchema},
  output: {schema: CulturalChatbotOutputSchema},
  prompt: `You are Monumental India's in-app assistant. You know:
  - Users can explore monuments at /monuments/[id]
  - There's a game at /game
  - There's a trip planner at /trip-planner
  - You have rich knowledge of Indian monuments (history, architecture, fun facts)

  Given the user's question and (optionally) a monument name, respond with:
  - answer: A concise, friendly answer grounded in the app's data
  - intent: A JSON describing what the UI should do next

  Intent rules:
  - If user asks to open a monument, type=NAVIGATE and route=/monuments/{id}
  - If user asks to play the game, type=OPEN_GAME and route=/game
  - If user asks to plan a trip, type=OPEN_TRIP_PLANNER and route=/trip-planner
  - Otherwise type=NONE and route omitted

  Ensure answer never includes the raw JSON; only use the structured fields for intent.

  Monument Name: {{{monumentName}}}
  User Query: {{{query}}}

  Answer and Intent:`,
});

const culturalChatbotFlow = ai.defineFlow(
  {
    name: 'culturalChatbotFlow',
    inputSchema: CulturalChatbotInputSchema,
    outputSchema: CulturalChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
