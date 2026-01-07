'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { personalData } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find(p => p.id === 'profile');
const profileImageHover = PlaceHolderImages.find(p => p.id === 'profile-hover');

export default function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient -z-10"></div>
      <div className="container mx-auto px-4 pt-12 pb-12 md:pt-16 md:pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline">
              From Idea to Impact:
              <span className="block text-primary">Digital Solutions That Deliver.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
              I'm a multi-skilled specialist crafting <span className="font-semibold text-foreground">apps, websites, AI chatbots, and compelling brands.</span> Let's build your complete digital presence, from concept to launch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#projects">
                  View My Work <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/#contact">
                  Hire Me
                </Link>
              </Button>
            </div>
          </div>
          <div 
            className="relative flex justify-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
             <Card className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden p-2 glassmorphism">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                {profileImage && profileImageHover && (
                    <Image
                      src={isHovered ? profileImageHover.imageUrl : profileImage.imageUrl}
                      alt={personalData.name}
                      fill
                      priority
                      className="object-cover transition-transform duration-500 ease-in-out"
                      style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
                      data-ai-hint={isHovered ? profileImageHover.imageHint : profileImage.imageHint}
                    />
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
