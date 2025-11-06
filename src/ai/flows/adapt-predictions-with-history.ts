'use server';
/**
 * @fileOverview This file defines a Genkit flow to adapt predictions with historical user data.
 *
 * The flow takes in current vital signs and historical data, and refines the predictions to improve accuracy over time.
 * It exports:
 * - adaptPredictionsWithHistory: The main function to trigger the flow.
 * - AdaptPredictionsWithHistoryInput: The input type for the flow.
 * - AdaptPredictionsWithHistoryOutput: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const AdaptPredictionsWithHistoryInputSchema = z.object({
  heartRate: z.number().describe('Current heart rate in BPM.'),
  respirationRate: z.number().describe('Current respiration rate per minute.'),
  systolicBloodPressure: z.number().describe('Current systolic blood pressure.'),
  diastolicBloodPressure: z.number().describe('Current diastolic blood pressure.'),
  stressIndex: z.number().describe('Current stress index (0-1 scale).'),
  historicalData: z.string().describe('Historical vital signs data as a JSON string.'),
});

export type AdaptPredictionsWithHistoryInput = z.infer<
  typeof AdaptPredictionsWithHistoryInputSchema
>;

// Define the output schema
const AdaptPredictionsWithHistoryOutputSchema = z.object({
  refinedHeartRate: z.number().describe('Refined heart rate in BPM.'),
  refinedRespirationRate: z.number().describe('Refined respiration rate per minute.'),
  refinedSystolicBloodPressure: z.number().describe('Refined systolic blood pressure.'),
  refinedDiastolicBloodPressure: z.number().describe('Refined diastolic blood pressure.'),
  refinedStressIndex: z.number().describe('Refined stress index (0-1 scale).'),
  explanation: z.string().describe('Explanation of how the predictions were adapted based on historical data.'),
});

export type AdaptPredictionsWithHistoryOutput = z.infer<
  typeof AdaptPredictionsWithHistoryOutputSchema
>;

// Define the prompt
const adaptPredictionsWithHistoryPrompt = ai.definePrompt({
  name: 'adaptPredictionsWithHistoryPrompt',
  input: {schema: AdaptPredictionsWithHistoryInputSchema},
  output: {schema: AdaptPredictionsWithHistoryOutputSchema},
  prompt: `You are an AI health assistant refining vital sign predictions based on a user's historical data.

  Given the following current vital signs and historical data, analyze the trends and adjust the current predictions to improve accuracy.

  Current Vital Signs:
  - Heart Rate: {{{heartRate}}} BPM
  - Respiration Rate: {{{respirationRate}}} per minute
  - Blood Pressure: {{{systolicBloodPressure}}}/{{{diastolicBloodPressure}}} SBP/DBP
  - Stress Index: {{{stressIndex}}}

  Historical Data:
  {{{historicalData}}}

  Based on this information, provide refined estimates for each vital sign and a brief explanation of how you arrived at these refined predictions. Account for inaccuracies in rPPG readings and refine the predictions.

  Refined Vital Signs:
  - Refined Heart Rate:
  - Refined Respiration Rate:
  - Refined Blood Pressure:
  - Refined Stress Index:

  Explanation:
  `,
});

// Define the flow
const adaptPredictionsWithHistoryFlow = ai.defineFlow(
  {
    name: 'adaptPredictionsWithHistoryFlow',
    inputSchema: AdaptPredictionsWithHistoryInputSchema,
    outputSchema: AdaptPredictionsWithHistoryOutputSchema,
  },
  async input => {
    try {
      const {output} = await adaptPredictionsWithHistoryPrompt(input);
      return output!;
    } catch (error: any) {
      console.error('Error in adaptPredictionsWithHistoryFlow:', error);
      throw new Error(
        `Failed to adapt predictions with history: ${error.message}`
      );
    }
  }
);

// Exported function to call the flow
export async function adaptPredictionsWithHistory(
  input: AdaptPredictionsWithHistoryInput
): Promise<AdaptPredictionsWithHistoryOutput> {
  return adaptPredictionsWithHistoryFlow(input);
}

