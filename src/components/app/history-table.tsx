import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { HistoryEntry } from "@/app/types";
import { format } from 'date-fns';
import { History } from "lucide-react";

interface HistoryTableProps {
  history: HistoryEntry[];
}

export function HistoryTable({ history }: HistoryTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <History className="text-primary"/>
            Analysis History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Heart Rate</TableHead>
                  <TableHead className="text-right">Respiration</TableHead>
                  <TableHead className="text-right">Blood Pressure</TableHead>
                  <TableHead className="text-right">Stress</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {history.length > 0 ? (
                  history.map((entry) => (
                    <TableRow key={entry.date}>
                      <TableCell className="font-medium">{format(new Date(entry.date), 'MMM d, yyyy')}</TableCell>
                      <TableCell className="text-right">{entry.refinedHeartRate} BPM</TableCell>
                      <TableCell className="text-right">{entry.refinedRespirationRate}/min</TableCell>
                      <TableCell className="text-right">{entry.refinedSystolicBloodPressure}/{entry.refinedDiastolicBloodPressure}</TableCell>
                      <TableCell className="text-right">{entry.refinedStressIndex}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      No history yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
