import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, FileText, Bot } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Insight } from "@/app/types";

interface InsightsDisplayProps {
  insight: Insight | null;
  explanation: string | undefined;
  isLoading: boolean;
}

export function InsightsDisplay({ insight, explanation, isLoading }: InsightsDisplayProps) {
  return (
    <Card className="flex-grow">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Bot className="text-primary"/>
            AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold">
            <FileText className="h-5 w-5" />
            Adaptive Insight Summary
          </h3>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          ) : insight ? (
            <p className="text-sm text-muted-foreground">{insight.insightSummary}</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Complete an analysis to generate your personalized insight summary.
            </p>
          )}
        </div>

        {explanation && (
           <div>
            <h4 className="mb-2 text-md font-semibold">Prediction Refinement</h4>
            <p className="text-sm text-muted-foreground italic">
             "{explanation}"
            </p>
           </div>
        )}

        <div>
          <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <Lightbulb className="h-5 w-5" />
            Personalized Recommendations
          </h3>
          {isLoading ? (
            <ul className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Skeleton className="mt-1 h-4 w-4 rounded-full" />
                  <Skeleton className="h-4 w-full" />
                </li>
              ))}
            </ul>
          ) : insight ? (
            <ul className="space-y-3">
              {insight.recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <span className="text-sm text-muted-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              Your AI-powered recommendations will appear here after analysis.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
