'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { personalData } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find(p => p.id === 'profile');
const profileImageHover = PlaceHolderImages.find(p => p.id === 'profile-hover');

export default function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isProfileImageLoaded, setIsProfileImageLoaded] = useState(false);
  const [isProfileHoverImageLoaded, setIsProfileHoverImageLoaded] = useState(false);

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
            className="relative flex justify-center [perspective:1000px]"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
          >
            <style jsx>{`
              .flip-card-inner {
                position: relative;
                width: 100%;
                height: 100%;
                transition: transform 0.6s;
                transform-style: preserve-3d;
              }
              .flip-card-front, .flip-card-back {
                position: absolute;
                width: 100%;
                height: 100%;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                border-radius: 9999px;
                overflow: hidden;
                display: flex;
                align-items: center;
                justify-content: center;
              }
              .flip-card-back {
                transform: rotateY(180deg);
              }
            `}</style>
             <Card className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden p-2 glassmorphism">
                <div 
                  className="flip-card-inner"
                  style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
                >
                  <div className="flip-card-front">
                    {!isProfileImageLoaded && <LoaderCircle className="h-10 w-10 animate-spin text-primary" />}
                    {profileImage && (
                        <Image
                          src={profileImage.imageUrl}
                          alt={personalData.name}
                          fill
                          priority
                          className="object-cover"
                          style={{ objectPosition: 'center 25%', opacity: isProfileImageLoaded ? 1 : 0 }}
                          data-ai-hint={profileImage.imageHint}
                          onLoad={() => setIsProfileImageLoaded(true)}
                        />
                    )}
                  </div>
                  <div className="flip-card-back">
                    {!isProfileHoverImageLoaded && <LoaderCircle className="h-10 w-10 animate-spin text-primary" />}
                     {profileImageHover && (
                        <Image
                          src={profileImageHover.imageUrl}
                          alt="Coder"
                          fill
                          priority
                          className="object-cover"
                          style={{opacity: isProfileHoverImageLoaded ? 1 : 0}}
                          data-ai-hint={profileImageHover.imageHint}
                          onLoad={() => setIsProfileHoverImageLoaded(true)}
                        />
                    )}
                  </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
