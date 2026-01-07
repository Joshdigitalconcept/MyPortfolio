import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '30+', label: 'Projects Completed' },
  { value: '15+', label: 'Happy Clients' },
];

export default function About() {
  return (
    <section id="about" className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
        About Me
      </h2>
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3 space-y-4 text-lg text-muted-foreground">
          <p>
            My journey into the digital world began with a fascination for how technology can solve real-world problems and create amazing experiences. Today, I channel that passion into building complete digital solutions for my clients.
          </p>
          <p>
            From crafting intuitive mobile apps with Flutter and Kotlin, to building responsive websites that convert, and developing intelligent AI chatbots—I cover the full spectrum of digital product creation. I thrive on turning complex ideas into tangible, production-ready solutions that make a difference.
          </p>
           <div className="pt-4">
             <Button asChild>
                <Link href="/about">
                  Read More <ArrowRight className="ml-2" />
                </Link>
              </Button>
           </div>
        </div>
        <div className="md:col-span-2">
          <Card className="glassmorphism">
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-4xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
