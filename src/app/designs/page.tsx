
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DesignGallery from './design-gallery';

export const metadata: Metadata = {
  title: 'Design Portfolio | Josh Digital Concept',
  description: 'Explore a gallery of graphic design work by Fasinu Joshua, including branding, posters, and social media graphics.',
};

export default function DesignsPage() {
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
            Design Gallery
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            A collection of my creative work, from branding and posters to social media graphics and digital art.
          </p>
        </div>
        <DesignGallery />
      </div>
    </div>
  );
}
