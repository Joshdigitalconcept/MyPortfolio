
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AllProjects from './all-projects';

export const metadata: Metadata = {
  title: 'All Projects | Josh Digital Concept',
  description: 'Explore a comprehensive list of projects by Fasinu Joshua, including mobile apps, websites, AI chatbots, and more.',
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-headline">
            All Projects
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Here is a comprehensive list of my work. Use the filters to explore projects by category.
          </p>
        </div>
        <AllProjects />
      </div>
    </div>
  );
}

