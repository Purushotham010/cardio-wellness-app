'use server';

/**
 * @fileOverview A flow for generating personalized adaptive insights summarizing cardiovascular condition, trends, and recommendations.
 *
 * - generateAdaptiveInsights - A function that handles the generation of adaptive insights.
 * - GenerateAdaptiveInsightsInput - The input type for the generateAdaptiveInsights function.
 * - GenerateAdaptiveInsightsOutput - The return type for the generateAdaptiveInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdaptiveInsightsInputSchema = z.object({
  heartRate: z.number().describe('Heart rate in BPM.'),
  respirationRate: z.number().describe('Respiration rate per minute.'),
  bloodPressureSystolic: z
    .number()
    .describe('Systolic blood pressure in mmHg.'),
  bloodPressureDiastolic: z
    .number()
    .describe('Diastolic blood pressure in mmHg.'),
  stressIndex: z.number().describe('Stress index on a scale from 0 to 1.'),
  historicalData: z
    .string()
    .describe('Historical health data of the user in JSON format.'),
});
export type GenerateAdaptiveInsightsInput = z.infer<
  typeof GenerateAdaptiveInsightsInputSchema
>;

const GenerateAdaptiveInsightsOutputSchema = z.object({
  insightSummary: z.string().describe('A summary of the cardiovascular condition and trends.'),
  recommendations: z
    .array(z.string())
    .describe('A list of personalized recommendations.'),
});
export type GenerateAdaptiveInsightsOutput = z.infer<
  typeof GenerateAdaptiveInsightsOutputSchema
>;

export async function generateAdaptiveInsights(
  input: GenerateAdaptiveInsightsInput
): Promise<GenerateAdaptiveInsightsOutput> {
  return generateAdaptiveInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdaptiveInsightsPrompt',
  input: {schema: GenerateAdaptiveInsightsInputSchema},
  output: {schema: GenerateAdaptiveInsightsOutputSchema},
  prompt: `You are an AI Health Intelligence System for Adaptive Personalized Cardiology Care. Analyze the user’s vital signs and historical data to provide personalized insights and recommendations.

Current Vital Signs:
- Heart Rate: {{heartRate}} BPM
- Respiration Rate: {{respirationRate}} per min
- Blood Pressure: {{bloodPressureSystolic}}/{{bloodPressureDiastolic}} mmHg
- Stress Index: {{stressIndex}} (0-1 scale)

Historical Data: {{historicalData}}

Generate a personalized adaptive insight summarizing cardiovascular condition, trends, and recommendations. Provide 3 short personalized recommendations.
`,
});

const generateAdaptiveInsightsFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveInsightsFlow',
    inputSchema: GenerateAdaptiveInsightsInputSchema,
    outputSchema: GenerateAdaptiveInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
