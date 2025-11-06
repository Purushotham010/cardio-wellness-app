'use client';

import { useState, useRef, useCallback } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, Camera, CameraOff, VideoOff, XCircle } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';
import type { Vitals } from '@/app/types';
import { useToast } from '@/hooks/use-toast';

interface CameraFeedProps {
  onAnalysisComplete: (vitals: Vitals) => void;
  isProcessing: boolean;
}

export function CameraFeed({ onAnalysisComplete, isProcessing }: CameraFeedProps) {
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const analysisTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
      setIsCameraOn(true);
    } catch (err) {
      console.error('Error accessing camera:', err);
      toast({
        variant: 'destructive',
        title: 'Camera Error',
        description: 'Could not access the camera. Please ensure you have a camera enabled and have granted permission.',
      });
    }
  }, [toast]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    streamRef.current = null;
    setIsCameraOn(false);
  }, []);

  const handleStartAnalysis = () => {
    if (!isCameraOn) {
       toast({
        title: 'Camera Off',
        description: 'Please turn on the camera first.',
      });
      return;
    }
    setIsAnalyzing(true);
    
    analysisTimeoutRef.current = setTimeout(() => {
      const mockVitals: Vitals = {
        heartRate: Math.floor(Math.random() * (100 - 60 + 1)) + 60,
        respirationRate: Math.floor(Math.random() * (20 - 12 + 1)) + 12,
        systolicBloodPressure: Math.floor(Math.random() * (130 - 110 + 1)) + 110,
        diastolicBloodPressure: Math.floor(Math.random() * (85 - 70 + 1)) + 70,
        stressIndex: parseFloat(Math.random().toFixed(2)),
      };
      onAnalysisComplete(mockVitals);
      setIsAnalyzing(false);
      stopCamera();
    }, 7000);
  };
  
  const handleStopAnalysis = () => {
    if (analysisTimeoutRef.current) {
      clearTimeout(analysisTimeoutRef.current);
    }
    setIsAnalyzing(false);
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera className="text-primary" />
          Vital Signs Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-secondary">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover transition-opacity ${isCameraOn ? 'opacity-100' : 'opacity-0'}`}
          />
          {!isCameraOn && (
             <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <VideoOff className="h-12 w-12" />
                <p>Camera is off</p>
            </div>
          )}
          {(isAnalyzing || isProcessing) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/80 backdrop-blur-sm">
              <Spinner className="h-12 w-12 text-primary" />
              <p className="font-medium text-foreground">
                {isAnalyzing ? 'Analyzing your vitals...' : 'Generating insights...'}
              </p>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-4 sm:flex-row">
        <Button
          onClick={isCameraOn ? stopCamera : startCamera}
          variant="outline"
          disabled={isAnalyzing || isProcessing}
        >
          {isCameraOn ? <CameraOff /> : <Camera />}
          <span>{isCameraOn ? 'Turn Off Camera' : 'Turn On Camera'}</span>
        </Button>
        {isAnalyzing ? (
            <Button
              onClick={handleStopAnalysis}
              variant="destructive"
            >
              <XCircle />
              <span>Stop Analysis</span>
            </Button>
        ) : (
            <Button
              onClick={handleStartAnalysis}
              disabled={!isCameraOn || isAnalyzing || isProcessing}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Activity />
              <span>Start Analysis</span>
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
