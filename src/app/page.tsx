'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  adaptVitalsAction,
  generateInsightsAction,
} from '@/lib/actions';
import type { Vitals, RefinedVitals, Insight, HistoryEntry } from './types';
import { Header } from '@/components/app/header';
import { CameraFeed } from '@/components/app/camera-feed';
import { VitalsDisplay } from '@/components/app/vitals-display';
import { InsightsDisplay } from '@/components/app/insights-display';
import { HistoryTable } from '@/components/app/history-table';
import { Card, CardContent } from '@/components/ui/card';

const HISTORY_STORAGE_KEY = 'cardioai-history';

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [vitals, setVitals] = useState<RefinedVitals | null>(null);
  const [insight, setInsight] = useState<Insight | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load history from localStorage", error);
    }
  }, []);

  const handleAnalysisComplete = useCallback(async (rawVitals: Vitals) => {
    setIsProcessing(true);
    setVitals(null);
    setInsight(null);

    try {
      const currentHistory = JSON.parse(localStorage.getItem(HISTORY_STORAGE_KEY) || '[]');
      const historicalData =
        currentHistory.length > 0
          ? JSON.stringify(currentHistory)
          : 'No historical data available.';

      const adaptedVitalsOutput = await adaptVitalsAction({
        ...rawVitals,
        historicalData,
      });
      setVitals(adaptedVitalsOutput);

      const insightOutput = await generateInsightsAction({
        heartRate: adaptedVitalsOutput.refinedHeartRate,
        respirationRate: adaptedVitalsOutput.refinedRespirationRate,
        bloodPressureSystolic: adaptedVitalsOutput.refinedSystolicBloodPressure,
        bloodPressureDiastolic:
          adaptedVitalsOutput.refinedDiastolicBloodPressure,
        stressIndex: adaptedVitalsOutput.refinedStressIndex,
        historicalData,
      });
      setInsight(insightOutput);

      const newHistoryEntry: HistoryEntry = {
        date: new Date().toISOString(),
        ...adaptedVitalsOutput,
      };

      const updatedHistory = [newHistoryEntry, ...currentHistory].slice(0, 10);
      setHistory(updatedHistory);
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory));

    } catch (e) {
      const errorMessage =
        'An error occurred during AI processing. Please try again.';
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: errorMessage,
      });
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  }, [toast]);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <CameraFeed
              onAnalysisComplete={handleAnalysisComplete}
              isProcessing={isProcessing}
            />
            <VitalsDisplay vitals={vitals} isLoading={isProcessing} />
          </div>
          <div className="flex flex-col gap-6">
            <InsightsDisplay
              insight={insight}
              explanation={vitals?.explanation}
              isLoading={isProcessing}
            />
            <HistoryTable history={history} />
          </div>
        </div>
        <Card className="mx-auto mt-8 max-w-7xl">
          <CardContent className="p-6">
            <p className="text-center text-sm text-muted-foreground">
              <span className="font-semibold">Disclaimer:</span> CardioAI
              Wellness provides estimates for wellness monitoring and is not a
              medical device. The results should not be used for clinical
              diagnosis. Consult a healthcare professional for any health
              concerns.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
