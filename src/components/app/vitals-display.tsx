import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { HeartPulse, Wind, Gauge, BrainCircuit } from "lucide-react";
import type { RefinedVitals } from "@/app/types";

interface VitalsDisplayProps {
  vitals: RefinedVitals | null;
  isLoading: boolean;
}

const VitalCard = ({
  icon,
  title,
  value,
  unit,
  isLoading,
}: {
  icon: React.ReactNode;
  title: string;
  value: string | number | null;
  unit: string;
  isLoading: boolean;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      {isLoading ? (
        <Skeleton className="h-8 w-3/4" />
      ) : value !== null ? (
        <div className="text-2xl font-bold">
          {value} <span className="text-sm font-medium text-muted-foreground">{unit}</span>
        </div>
      ) : (
        <div className="text-2xl font-bold">-</div>
      )}
    </CardContent>
  </Card>
);

export function VitalsDisplay({ vitals, isLoading }: VitalsDisplayProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <VitalCard
        icon={<HeartPulse className="h-4 w-4 text-muted-foreground" />}
        title="Heart Rate"
        value={vitals?.refinedHeartRate ?? null}
        unit="BPM"
        isLoading={isLoading}
      />
      <VitalCard
        icon={<Wind className="h-4 w-4 text-muted-foreground" />}
        title="Respiration"
        value={vitals?.refinedRespirationRate ?? null}
        unit="per min"
        isLoading={isLoading}
      />
      <VitalCard
        icon={<Gauge className="h-4 w-4 text-muted-foreground" />}
        title="Blood Pressure"
        value={vitals ? `${vitals.refinedSystolicBloodPressure}/${vitals.refinedDiastolicBloodPressure}` : null}
        unit="SBP/DBP"
        isLoading={isLoading}
      />
      <VitalCard
        icon={<BrainCircuit className="h-4 w-4 text-muted-foreground" />}
        title="Stress Index"
        value={vitals?.refinedStressIndex ?? null}
        unit="0-1 scale"
        isLoading={isLoading}
      />
    </div>
  );
}
