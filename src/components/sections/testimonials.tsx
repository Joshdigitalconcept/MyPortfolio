'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Testimonials() {
  return (
    <section id="testimonials" className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
        What My Clients Say
      </h2>
      <Carousel
        opts={{ align: 'start', loop: true }}
        className="w-full max-w-4xl mx-auto"
      >
        <CarouselContent className="-ml-4">
          {testimonials.map((testimonial, index) => {
            const testimonialImage = PlaceHolderImages.find(p => p.id === testimonial.imageId);
            return (
              <CarouselItem key={index} className="pl-4 md:basis-1/2">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col">
                    <CardContent className="flex flex-col flex-grow items-center text-center justify-center p-6 gap-6">
                      <p className="text-muted-foreground italic flex-grow">&quot;{testimonial.feedback}&quot;</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          {testimonialImage && <AvatarImage src={testimonialImage.imageUrl} alt={testimonial.name} data-ai-hint={testimonialImage.imageHint} />}
                          <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  );
}
