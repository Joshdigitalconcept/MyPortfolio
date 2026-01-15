'use client';

import { useContext } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { journey } from '@/lib/data.tsx';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { ArrowRight, Star } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { isBirthday } from '@/lib/birthday';
import { BirthdayContext } from '@/context/birthday-context';

function Curve({ direction }: { direction: 'left' | 'right' }) {
  return (
    <div
      className={cn(
        'absolute top-1/2 -mt-px h-[200px] w-1/2 border-primary',
        direction === 'left' ? 'left-1/2 border-r-2' : 'right-1/2 border-l-2'
      )}
    >
      <div
        className={cn(
          'absolute top-full h-8 w-full border-b-2 border-primary',
          direction === 'left' ? '-translate-y-px rounded-br-full' : '-translate-y-px rounded-bl-full'
        )}
      ></div>
    </div>
  );
}

function TimelineNode() {
    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-4 w-4 rounded-full border-2 border-primary bg-background animate-pulse"></div>
        </div>
    )
}

export default function Experience() {
  const { birthdayMode } = useContext(BirthdayContext);
  const showBirthdayHighlight = isBirthday() && birthdayMode;

  return (
    <section id="experience" className={cn("relative", showBirthdayHighlight ? "bg-secondary" : "bg-background")}>
       {showBirthdayHighlight && (
          <div className="absolute inset-0 animated-gradient -z-10 opacity-20" />
       )}
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              My Journey
            </h2>
            {showBirthdayHighlight && (
                 <Badge className="mt-4 gap-2 birthday-glow">
                    <Star className="h-4 w-4" />
                    Birthday Highlight
                 </Badge>
            )}
        </div>


        <div className="relative max-w-4xl mx-auto">
          {/* The central timeline stem */}
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-primary/30" aria-hidden="true"></div>

          <div className="space-y-16 md:space-y-0">
            {journey.map((item, index) => (
              <div
                key={index}
                className={cn(
                  'relative flex items-center',
                  'md:w-1/2',
                  index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:pr-8'
                )}
              >
                {/* Desktop: Render curves for non-first items */}
                <div className="hidden md:block">
                  {index > 0 && <Curve direction={index % 2 === 0 ? 'left' : 'right'} />}
                </div>

                {/* Mobile: Vertical line connector for non-last items */}
                {index < journey.length - 1 && (
                    <div className="md:hidden absolute top-full left-6 -ml-px h-full w-px bg-primary/30" />
                )}

                <div className="relative w-full">
                  <div className="md:hidden absolute top-0 left-0 -translate-x-1/2">
                     <div className="h-12 w-12 flex items-center justify-center">
                       <div className="h-4 w-4 rounded-full border-2 border-primary bg-background"></div>
                     </div>
                  </div>
                   <div className="hidden md:block">
                     <TimelineNode />
                   </div>

                  <Card className="glassmorphism border-2 border-transparent hover:border-primary/50 hover:shadow-2xl transition-all duration-300 ml-12 md:ml-0">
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
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/journey">
                Explore My Full Journey <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
