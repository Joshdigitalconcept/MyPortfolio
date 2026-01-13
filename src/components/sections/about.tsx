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
            I’m Fasinu Joshua, a mobile app developer focused on building scalable, user-friendly applications using Flutter and native Android (Kotlin).
          </p>
          <p>
            My journey into tech started early with web development and gradually expanded into chatbot development, AI prompt engineering, graphics design, and data-related learning. While I’ve explored multiple areas of technology, mobile development is where my passion and long-term focus truly lie.
          </p>
          <p>
            With 4+ years of hands-on experience in the tech world, I approach every project with a product mindset, combining clean UI, solid architecture, and real-world problem solving. My diverse background allows me to think beyond code and deliver solutions that are both functional and well-designed.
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
