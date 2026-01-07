'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Progress } from '@/components/ui/progress';
import { journey } from '@/lib/data.tsx';
import { Badge } from '../ui/badge';

export default function Experience() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const onSelect = useCallback((api: CarouselApi) => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
  }, []);

  const onScroll = useCallback((api: CarouselApi) => {
    if (!api) return;
    const progress = Math.max(0, Math.min(1, api.scrollProgress()));
    setScrollProgress(progress * 100);
  }, []);

  useEffect(() => {
    if (!api) return;
    onSelect(api);
    onScroll(api);
    api.on('select', onSelect);
    api.on('scroll', onScroll);

    return () => {
      api.off('select', onSelect);
      api.off('scroll', onScroll);
    };
  }, [api, onSelect, onScroll]);

  return (
    <section id="experience" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          My Journey
        </h2>
        <Carousel setApi={setApi} className="w-full max-w-6xl mx-auto" opts={{align: "start"}}>
          <CarouselContent className="-ml-4">
            {journey.map((item, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card
                    className={`h-full glassmorphism flex flex-col transition-all duration-300 border-2 ${
                      current === index ? 'border-primary/50 shadow-2xl' : 'border-transparent'
                    }`}
                  >
                     <div className="h-1 bg-primary/50 w-full rounded-t-lg animated-gradient"></div>
                    <CardHeader>
                      <CardTitle className="text-xl font-bold font-headline">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-grow">
                      <p className="text-muted-foreground flex-grow">{item.description}</p>
                      <div className="mt-4">
                        <p className="font-semibold text-sm mb-2 text-foreground">Focus:</p>
                        <div className="flex flex-wrap gap-2">
                          {item.focus.map(focusItem => (
                            <Badge key={focusItem} variant="secondary">{focusItem}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
        <div className="py-4 mt-4 max-w-sm mx-auto">
          <Progress value={scrollProgress} className="w-full h-1" />
        </div>
      </div>
    </section>
  );
}
