import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AiForm from './ai-form';

export const metadata: Metadata = {
  title: 'AI Project Insights | Josh Digital Concept',
  description: 'Generate AI-powered insights for your mobile app projects.',
};

export default function AiPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/#projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </Button>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-headline">
            AI Project Insights Generator
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Get instant, AI-powered suggestions to enhance your mobile app ideas. Describe your project below to discover new features and capabilities that can make your app stand out.
          </p>
        </div>
        <AiForm />
      </div>
    </div>
  );
}
