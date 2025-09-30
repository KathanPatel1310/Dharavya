
import { z } from 'zod';

export const TripPlannerInputSchema = z.object({
  startingLocation: z.string().min(2, 'Please enter your starting city or address.'),
  monuments: z.array(z.string()).min(1, 'Select at least one monument.'),
  travelModes: z.array(z.enum(['Car', 'Train', 'Flight', 'Bus', 'Walking'])).min(1, 'Choose at least one mode.'),
  timeAvailable: z.enum(['Half-day', 'Full-day', 'Multiple days']),
  budgetLevel: z.enum(['Low', 'Medium', 'High']),
  interestType: z.array(z.string()).default([]),
});
export type TripPlannerInput = z.infer<typeof TripPlannerInputSchema>;

const MonumentStopSchema = z.object({
    monumentName: z.string(),
    estimatedVisitingTime: z.string(),
    bestTimeToVisit: z.string(),
    reasoning: z.string().describe("Reason for including this stop and its placement in the itinerary."),
    arrivalTime: z.string().optional(),
    departureTime: z.string().optional(),
    ticketCost: z.number().optional(),
});

const RouteSegmentSchema = z.object({
    from: z.string(),
    to: z.string(),
    travelMode: z.string(),
    estimatedTime: z.string(),
    directions: z.string().describe("Brief, high-level directions."),
    distanceKm: z.number().optional(),
    cost: z.number().optional(),
    departureTime: z.string().optional(),
    arrivalTime: z.string().optional(),
});

export const TripPlannerOutputSchema = z.object({
  itinerary: z.array(z.union([MonumentStopSchema, RouteSegmentSchema])),
  summary: z.object({
    totalTravelTime: z.string(),
    totalCost: z.number().optional(),
    highlights: z.array(z.string()).optional(),
  }),
  costBreakdown: z.object({
    transport: z.number().optional(),
    tickets: z.number().optional(),
    extras: z.number().optional(),
    notes: z.array(z.string()).optional(),
  }).optional(),
  recommendations: z.object({
    restaurants: z.array(z.string()).optional(),
    hotels: z.array(z.string()).optional(),
  }).optional(),
  aiTips: z.array(z.string()).default([]),
});
export type TripPlannerOutput = z.infer<typeof TripPlannerOutputSchema>;
