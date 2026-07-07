'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, LoaderCircle } from 'lucide-react';
import { personalData } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { isBirthday } from '@/lib/birthday';
import { cn } from '@/lib/utils';
import CodeRain from '@/components/code-rain';
import FloatingIcons from '@/components/floating-icons';

const profileImage = PlaceHolderImages.find(p => p.id === 'profile');
const baseDynamicWords = ["apps", "websites", "AI chatbots", "compelling brands"];

export default function Hero() {
  const [isProfileImageLoaded, setIsProfileImageLoaded] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const showBirthdayFeatures = isBirthday();

  const dynamicWords = showBirthdayFeatures 
    ? [...baseDynamicWords, "Today, I’m celebrating growth 🎉"] 
    : baseDynamicWords;

  useEffect(() => {
    const typingSpeed = 150;
    const deletingSpeed = 75;
    const delay = 1500;

    const currentWord = dynamicWords[wordIndex];

    const handleTyping = () => {
      if (isDeleting) {
        setText(currentWord.substring(0, text.length - 1));
      } else {
        setText(currentWord.substring(0, text.length + 1));
      }

      if (!isDeleting && text === currentWord) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), delay);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setWordIndex((prevIndex) => (prevIndex + 1) % dynamicWords.length);
      }
    };

    const timeout = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, dynamicWords]);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient z-0"></div>
      <CodeRain className="absolute inset-0 z-0 opacity-90 pointer-events-none" />
      <FloatingIcons className="absolute inset-0 z-0 pointer-events-none" />
      <div className="container relative z-10 mx-auto px-4 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className={cn(
              "text-4xl md:text-6xl font-extrabold tracking-tight font-headline",
              showBirthdayFeatures && "birthday-glow"
            )}>
              From Idea to Impact:
              <span className="block text-primary">Digital Solutions That Deliver.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0 min-h-[56px] md:min-h-[2.5rem]">
              I'm a multi-skilled specialist crafting <span className="font-semibold text-foreground">{text}</span><span className="animate-ping">|</span>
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
          >
             <Card className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden p-2 glassmorphism">
                <div className="relative w-full h-full rounded-full overflow-hidden flex items-center justify-center">
                  {!isProfileImageLoaded && <LoaderCircle className="h-10 w-10 animate-spin text-primary" />}
                  {profileImage && (
                      <Image
                        src={profileImage.imageUrl}
                        alt={personalData.name}
                        fill
                        priority
                        sizes="(max-width: 768px) 256px, 320px"
                        className="object-cover"
                        style={{ objectPosition: 'center 25%', opacity: isProfileImageLoaded ? 1 : 0 }}
                        data-ai-hint={profileImage.imageHint}
                        onLoad={() => setIsProfileImageLoaded(true)}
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
