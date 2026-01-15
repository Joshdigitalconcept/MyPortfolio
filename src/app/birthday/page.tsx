import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Briefcase, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { personalData } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: 'Happy Birthday to Me! | Josh Digital Concept',
  description: 'Celebrating another year of growth, learning, and building.',
};

const profileImage = PlaceHolderImages.find(p => p.id === 'profile');

export default function BirthdayPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center birthday-mode-active">
       <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="absolute top-8 left-4">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        
        <div className="max-w-2xl mx-auto text-center">
            <Card className="glassmorphism">
                <CardHeader>
                    <div className="w-24 h-24 mx-auto mb-6">
                        {profileImage && (
                          <Image
                            src={profileImage.imageUrl}
                            alt={personalData.name}
                            width={96}
                            height={96}
                            className="rounded-full border-4 border-primary/50 shadow-lg"
                            data-ai-hint={profileImage.imageHint}
                          />
                        )}
                    </div>
                    <CardTitle className="text-3xl font-bold font-headline birthday-glow">Celebrating Another Year!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-xl text-muted-foreground">
                       Today marks another year of learning, building, failing, fixing, and growing. I'm grateful for the journey and excited for what’s next.
                    </p>
                    <p className="text-muted-foreground">
                        Thank you for being a part of it.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/#projects">
                            <Briefcase className="mr-2 h-4 w-4" />
                            Here’s what I’ve been building
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
