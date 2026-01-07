import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { experiences } from '@/lib/data.tsx';

export default function Experience() {
  return (
    <section id="experience" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          My Journey
        </h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border" aria-hidden="true"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.title} className="relative flex items-center">
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  {index % 2 !== 0 && (
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader>
                        <p className="text-sm text-muted-foreground">{exp.date}</p>
                        <CardTitle>{exp.title}</CardTitle>
                        <p className="font-semibold text-primary">{exp.company}</p>
                        <CardDescription>{exp.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  )}
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="w-5 h-5 rounded-full bg-primary border-4 border-secondary"></div>
                </div>

                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
                  {index % 2 === 0 && (
                     <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader>
                        <p className="text-sm text-muted-foreground">{exp.date}</p>
                        <CardTitle>{exp.title}</CardTitle>
                        <p className="font-semibold text-primary">{exp.company}</p>
                        <CardDescription>{exp.description}</CardDescription>
                      </CardHeader>
                    </Card>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
