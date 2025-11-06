'use server';

/**
 * @fileOverview Generates three personalized recommendations based on current vital signs and historical health information.
 *
 * - providePersonalizedRecommendations - A function that generates personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the providePersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the providePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  heartRate: z.number().describe('Current heart rate in BPM.'),
  respirationRate: z.number().describe('Current respiration rate per minute.'),
  systolicBloodPressure: z.number().describe('Current systolic blood pressure.'),
  diastolicBloodPressure: z.number().describe('Current diastolic blood pressure.'),
  stressIndex: z.number().describe('Current stress index (0-1 scale).'),
  historicalData: z.string().describe('Historical health data in JSON format.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.string().describe('A personalized recommendation.')
  ).length(3).describe('Three personalized recommendations based on vital signs and historical data.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function providePersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return providePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI health assistant providing personalized recommendations based on vital signs and historical data.

  Current Vital Signs:
  - Heart Rate: {{{heartRate}}} BPM
  - Respiration Rate: {{{respirationRate}}} per minute
  - Blood Pressure: {{{systolicBloodPressure}}}/{{{diastolicBloodPressure}}} mmHg
  - Stress Index: {{{stressIndex}}}

  Historical Data:
  {{{historicalData}}}

  Generate three concise, personalized recommendations tailored to the user's specific needs based on the provided vital signs and historical data.
  Ensure the recommendations are actionable and relevant to improving cardiovascular health and overall well-being.

  Output the recommendations as a JSON array of strings. Do not include any intro or outro text.
  `,
});

const providePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'providePersonalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
