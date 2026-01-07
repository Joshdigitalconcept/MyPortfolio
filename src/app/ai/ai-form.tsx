'use client';

import { useState } from 'react';
import { generateProjectInsights, ProjectInsightsOutput } from '@/ai/flows/generate-project-insights';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, LoaderCircle, Terminal } from 'lucide-react';

export default function AiForm() {
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<ProjectInsightsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const output = await generateProjectInsights({ projectDescription: description });
      setResult(output);
    } catch (err) {
      setError('An error occurred while generating insights. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., A social media app for pet owners to share photos and schedule playdates..."
          className="min-h-[150px] text-base"
          required
        />
        <Button type="submit" disabled={loading || !description} className="w-full md:w-auto">
          {loading ? (
            <>
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Lightbulb className="mr-2 h-4 w-4" />
              Generate Insights
            </>
          )}
        </Button>
      </form>

      {error && (
        <Alert variant="destructive" className="mt-8">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="mr-2 h-5 w-5 text-primary" />
              Suggested Enhancements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-blue dark:prose-invert max-w-none">
              <p>{result.suggestedEnhancements}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
