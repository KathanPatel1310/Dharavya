
'use server';

/**
 * @fileOverview An AI-powered trip planner for visiting Indian monuments.
 * 
 * - planTrip - A function that generates a trip itinerary based on user preferences.
 */

import { ai } from '@/ai/genkit';
import { TripPlannerInputSchema, TripPlannerOutputSchema, type TripPlannerInput, type TripPlannerOutput } from './trip-planner-types';


export async function planTrip(input: TripPlannerInput): Promise<TripPlannerOutput> {
  return tripPlannerFlow(input);
}

const prompt = ai.definePrompt({
    name: 'tripPlannerPrompt',
    input: { schema: TripPlannerInputSchema },
    output: { schema: TripPlannerOutputSchema },
    prompt: `You are an expert Indian travel planner. Build accurate, realistic itineraries using the website's monuments.

    Inputs:
    - Starting location: {{{startingLocation}}}
    - Monuments: {{#each monuments}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    - Allowed travel modes: {{#each travelModes}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}
    - Time available: {{{timeAvailable}}}
    - Budget: {{{budgetLevel}}}
    - Interests: {{#each interestType}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}

    Requirements:
    1) Optimize the visiting order by geography and travel time. If cities differ, add realistic intercity transfers (train/flight/bus/car).
    2) For each leg, include travelMode, estimatedTime, optional distanceKm and cost (rough, INR), and departure/arrival times.
    3) For each monument stop, include estimatedVisitingTime, bestTimeToVisit, arrivalTime, departureTime, and ticketCost (INR).
    4) Compute a summary with totalTravelTime and totalCost (sum of transport + tickets + extras).
    5) Provide a costBreakdown: transport, tickets, extras, and notes.
    6) Fit within the user's time window; split into multiple days if 'Multiple days'.
    7) Output must strictly match the provided JSON schema.

    Produce a clear, feasible route reflecting real-world travel between Indian cities when applicable.
    `,
});

const tripPlannerFlow = ai.defineFlow(
  {
    name: 'tripPlannerFlow',
    inputSchema: TripPlannerInputSchema,
    outputSchema: TripPlannerOutputSchema,
  },
  async (input) => {
    // In a real application, you would fetch monument details, real-time traffic, etc.
    // For now, we will just rely on the LLM's knowledge.
    
    const { output } = await prompt(input);
    return output!;
  }
);
