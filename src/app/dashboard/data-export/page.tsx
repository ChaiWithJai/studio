"use client";

import { useState, useTransition } from "react";
import { Wand2, ShieldAlert, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { handleDeidentification } from "./actions";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { DeidentifyDataExportsOutput } from "@/ai/flows/deidentify-data-exports";

const sampleData = `Patient Name: John Appleseed
MRN: 12345
DOB: 1980-01-01
Notes: Patient presents with a persistent cough and fever. Lives at 123 Main St, Anytown. Phone: 555-123-4567.`;

export default function DataExportPage() {
  const [isPending, startTransition] = useTransition();
  const [text, setText] = useState(sampleData);
  const [result, setResult] = useState<DeidentifyDataExportsOutput | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    setError(null);
    setResult(null);
    startTransition(async () => {
      const response = await handleDeidentification(text);
      if (response.success && response.data) {
        setResult(response.data);
      } else {
        setError(response.error || "An unknown error occurred.");
      }
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Data De-identification</CardTitle>
          <CardDescription>
            Paste your data below to de-identify PII/PHI using AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Paste data here..."
            className="min-h-[300px] font-mono text-sm"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button onClick={handleSubmit} disabled={isPending}>
            {isPending ? (
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            De-identify Data
          </Button>
        </CardFooter>
      </Card>
      <div className="lg:col-span-4">
        {isPending && (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <LoaderCircle className="h-10 w-10 animate-spin" />
              <p className="font-medium">Analyzing data...</p>
              <p className="text-sm">Please wait while the AI processes your request.</p>
            </div>
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <ShieldAlert className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {result && (
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle>De-identified Text</CardTitle>
                <CardDescription>
                  Review the de-identified data below.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="p-4 bg-muted rounded-md font-mono text-sm whitespace-pre-wrap">
                  {result.deidentifiedText}
                </pre>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {result.riskAssessment}
                </p>
              </CardContent>
            </Card>
          </div>
        )}
        {!isPending && !result && !error && (
            <div className="flex h-full items-center justify-center rounded-lg border border-dashed">
                <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                    <Wand2 className="h-10 w-10" />
                    <p className="font-medium">Awaiting analysis</p>
                    <p className="text-sm max-w-xs">
                        The de-identified text and risk assessment will appear here after processing.
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
