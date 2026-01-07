import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { detailedJourney } from '@/lib/data.tsx';

export const metadata: Metadata = {
  title: 'My Journey | Josh Digital Concept',
  description: 'Follow the journey of Fasinu Joshua, from creative beginnings to a multi-skilled digital product specialist.',
};

export default function JourneyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="absolute inset-0 animated-gradient -z-10 opacity-30"></div>
      <div className="container mx-auto px-4 py-8 md:py-16">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        
        <header className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary mb-4 font-headline tracking-tight">
            My Journey
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            From curiosity to complete digital solutions.
          </p>
          <div className="mt-4 h-0.5 w-24 bg-primary/50 mx-auto animate-pulse" />
        </header>

        {/* Vertical Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* The central timeline stem */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-primary/20" aria-hidden="true"></div>

          <div className="space-y-12">
            {detailedJourney.map((item, index) => (
              <div key={index} className="relative flex items-start md:items-center">
                 {/* Dot on the timeline */}
                <div className="absolute top-1 left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="h-8 w-8 rounded-full bg-background border-2 border-primary/30 flex items-center justify-center">
                      <div className="h-4 w-4 rounded-full bg-primary animate-pulse"></div>
                    </div>
                </div>

                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} pl-12 md:pl-0`}>
                  <Card className={`glassmorphism border-2 border-transparent hover:border-primary/50 hover:shadow-2xl transition-all duration-300 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <CardHeader className={`${index % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                      <div className="flex items-center gap-3">
                         <div className={`p-2 bg-primary/10 rounded-lg text-primary ${index % 2 === 0 ? 'md:order-2' : ''}`}>
                            <item.icon className="h-6 w-6" />
                         </div>
                        <CardTitle className="text-2xl font-bold font-headline">{item.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-blue dark:prose-invert max-w-none text-muted-foreground">{item.description}</div>
                      <div className="mt-4">
                        <p className="font-semibold text-sm mb-2 text-foreground">Key Skills Gained:</p>
                        <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                          {item.skills.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                {/* Empty div for spacing on the other side */}
                <div className={`hidden md:block w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}></div>
              </div>
            ))}
          </div>
        </div>

        <footer className="text-center max-w-3xl mx-auto mt-24">
            <p className="text-xl text-muted-foreground mb-6 italic">
                “Every step of my journey has been about building better solutions. Let’s build something meaningful together.”
            </p>
            <Button asChild size="lg">
                <Link href="/#projects">
                    View My Work <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </Button>
        </footer>
      </div>
    </div>
  );
}
