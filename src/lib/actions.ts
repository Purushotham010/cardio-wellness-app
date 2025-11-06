'use server';

import { 
  adaptPredictionsWithHistory,
  type AdaptPredictionsWithHistoryInput,
  type AdaptPredictionsWithHistoryOutput
} from "@/ai/flows/adapt-predictions-with-history";
import { 
  generateAdaptiveInsights,
  type GenerateAdaptiveInsightsInput,
  type GenerateAdaptiveInsightsOutput
} from "@/ai/flows/generate-adaptive-insights";

export async function adaptVitalsAction(
  input: AdaptPredictionsWithHistoryInput
): Promise<AdaptPredictionsWithHistoryOutput> {
  const output = await adaptPredictionsWithHistory(input);
  return output;
}

export async function generateInsightsAction(
  input: GenerateAdaptiveInsightsInput
): Promise<GenerateAdaptiveInsightsOutput> {
  const output = await generateAdaptiveInsights(input);
  return output;
}
