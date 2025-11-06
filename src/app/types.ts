export interface Vitals {
  heartRate: number;
  respirationRate: number;
  systolicBloodPressure: number;
  diastolicBloodPressure: number;
  stressIndex: number;
}

export interface RefinedVitals {
  refinedHeartRate: number;
  refinedRespirationRate: number;
  refinedSystolicBloodPressure: number;
  refinedDiastolicBloodPressure: number;
  refinedStressIndex: number;
  explanation: string;
}

export interface Insight {
  insightSummary: string;
  recommendations: string[];
}

export interface HistoryEntry extends RefinedVitals {
  id: string;
  date: string;
  userId: string;
}
