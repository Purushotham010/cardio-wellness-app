'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { adaptVitalsAction, generateInsightsAction } from '@/lib/actions';
import type { Vitals, RefinedVitals, Insight, HistoryEntry } from './types';
import { Header } from '@/components/app/header';
import { CameraFeed } from '@/components/app/camera-feed';
import { VitalsDisplay } from '@/components/app/vitals-display';
import { InsightsDisplay } from '@/components/app/insights-display';
import { HistoryTable } from '@/components/app/history-table';
import { Card, CardContent } from '@/components/ui/card';
import {
  useCollection,
  useFirestore,
  useUser,
  addDocumentNonBlocking,
  useMemoFirebase,
} from '@/firebase';
import AuthForm from '@/components/app/auth-form';
import { collection, orderBy, query, limit } from 'firebase/firestore';

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [vitals, setVitals] = useState<RefinedVitals | null>(null);
  const [insight, setInsight] = useState<Insight | null>(null);
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const historyQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/vitalSigns`),
      orderBy('date', 'desc'),
      limit(10)
    );
  }, [user, firestore]);

  const { data: history, isLoading: isHistoryLoading } =
    useCollection<HistoryEntry>(historyQuery);

  const handleAnalysisComplete = async (rawVitals: Vitals) => {
    if (!user || !firestore) {
      toast({
        variant: 'destructive',
        title: 'Not Signed In',
        description: 'You must be signed in to save your analysis.',
      });
      return;
    }

    setIsProcessing(true);
    setVitals(null);
    setInsight(null);

    try {
      const historicalData =
        history && history.length > 0
          ? JSON.stringify(history)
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

      // Create the new entry for Firestore
      const newHistoryEntry = {
        // Omitting 'id' as Firestore will generate it
        date: new Date().toISOString(),
        refinedHeartRate: adaptedVitalsOutput.refinedHeartRate,
        refinedRespirationRate: adaptedVitalsOutput.refinedRespirationRate,
        refinedSystolicBloodPressure:
          adaptedVitalsOutput.refinedSystolicBloodPressure,
        refinedDiastolicBloodPressure:
          adaptedVitalsOutput.refinedDiastolicBloodPressure,
        refinedStressIndex: adaptedVitalsOutput.refinedStressIndex,
        explanation: adaptedVitalsOutput.explanation,
        userId: user.uid, // Ensure userId is included
      };

      const historyCollectionRef = collection(
        firestore,
        `users/${user.uid}/vitalSigns`
      );
      addDocumentNonBlocking(historyCollectionRef, newHistoryEntry);
    } catch (e: any) {
      const errorMessage =
        e.message || 'An error occurred during AI processing. Please try again.';
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: errorMessage,
      });
      console.error(e);
    } finally {
      setIsProcessing(false);
    }
  };

  if (isUserLoading) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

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
            <HistoryTable history={history || []} isLoading={isHistoryLoading} />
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
