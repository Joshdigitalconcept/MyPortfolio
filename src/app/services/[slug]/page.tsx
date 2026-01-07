import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services } from '@/lib/data';
import { kebabCase, startCase } from 'lodash';
import { notFound } from 'next/navigation';

type ServicePageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return services.map(service => ({
    slug: kebabCase(service.title),
  }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = services.find(s => kebabCase(s.title) === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: `${service.title} | Josh Digital Concept`,
    description: `Portfolio and details for ${service.title}.`,
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find(s => kebabCase(s.title) === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <header className="text-center max-w-4xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-4 mb-4">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-primary/10 text-primary">
              <service.icon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">
              {service.title}
            </h1>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground">
            {service.description}
          </p>
        </header>

        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Portfolio for {service.title}</h2>
            <p className="text-muted-foreground">This is a placeholder page for the {service.title} portfolio. More content coming soon!</p>
        </div>
      </div>
    </div>
  );
}
