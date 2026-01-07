import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { services } from '@/lib/data.tsx';
import { kebabCase } from 'lodash';

export default function Services() {
  return (
    <section id="services" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          What I Do
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link key={service.title} href={`/services/${kebabCase(service.title)}`} className="group">
              <Card className="text-center h-full transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                <CardHeader className="items-center">
                  <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardDescription className="px-6 pb-6">
                  {service.description}
                </CardDescription>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
