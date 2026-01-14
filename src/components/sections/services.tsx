import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { services } from '@/lib/data.tsx';
import { kebabCase } from 'lodash';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function Services() {
  return (
    <section id="services" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          What I Do
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const href = service.title === 'Graphics & Brand Design' ? '/designs' : `/services/${kebabCase(service.title)}`;
            return (
              <Link key={service.title} href={href} className="group flex">
                <Card className="text-center h-full transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl flex flex-col w-full">
                  <CardHeader className="items-center">
                    <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>
                      {service.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="justify-center mt-auto">
                      <Button variant="link" className="text-primary group-hover:underline">
                          {service.title === 'Graphics & Brand Design' ? 'View Gallery' : 'View Details'}
                          <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                  </CardFooter>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}
