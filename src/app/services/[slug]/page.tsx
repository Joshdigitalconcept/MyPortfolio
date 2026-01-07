import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, CheckCircle, ExternalLink, Github, Info, Search, Layout, Code2, TestTube, Rocket, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { services, processSteps } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { kebabCase } from 'lodash';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/lib/data.tsx';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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
    description: service.hero.problem,
  };
}

function RequestInfoDialog({ triggerButton }: { triggerButton: React.ReactNode }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {triggerButton}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Access Information
            </AlertDialogTitle>
          <AlertDialogDescription>
            Access to the source code and live demonstration is available upon request.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction>Got it</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find(s => kebabCase(s.title) === params.slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = projects.filter(p => service.relatedProjectIds.includes(p.id));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/#services">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Link>
        </Button>
        
        <header className="relative text-center max-w-4xl mx-auto mb-12 md:mb-16 py-12 rounded-lg overflow-hidden">
            <div className="absolute inset-0 animated-gradient -z-10 opacity-20"></div>
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-primary/10 text-primary">
              <service.icon className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 font-headline">
              {service.hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-4">
              <span className="font-semibold text-foreground">Who it's for:</span> {service.hero.who}
            </p>
            <p className="text-lg md:text-xl text-muted-foreground">
                <span className="font-semibold text-foreground">The Problem I Solve:</span> {service.hero.problem}
            </p>
        </header>

        <div className="max-w-5xl mx-auto space-y-12 md:space-y-16">
            {/* 2. What I Offer */}
            <section id="offerings">
                <h2 className="text-3xl font-bold text-center mb-8 font-headline">What I Offer</h2>
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                        <ul className="space-y-4">
                            {service.offerings.map(offering => (
                                <li key={offering} className="flex items-start gap-3">
                                    <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                                    <span className="text-lg text-muted-foreground">{offering}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-secondary p-6 rounded-lg">
                        <h3 className="text-xl font-semibold mb-4">Tools & Technologies</h3>
                        <div className="flex flex-wrap gap-3">
                            {service.tools.map(tool => (
                                <Badge key={tool} variant="default" className="text-base py-1 px-3">{tool}</Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. My Process */}
            <section id="process">
                <h2 className="text-3xl font-bold text-center mb-12 font-headline">My Process</h2>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
                     <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-4 hidden md:block" />
                     {processSteps.map((step, index) => (
                         <div key={step.title} className="relative flex flex-col items-center text-center">
                            <div className="absolute top-1/2 -translate-y-4 h-full w-0.5 bg-border left-8 -z-10 md:hidden" />
                            <div className="relative bg-background z-10 h-16 w-16 mb-4 flex items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-primary">
                                <step.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                            <p className="text-muted-foreground text-sm">{step.description}</p>
                         </div>
                     ))}
                </div>
            </section>
            
            {/* 4. Related Projects */}
            {relatedProjects.length > 0 && (
                <section id="related-projects">
                    <h2 className="text-3xl font-bold text-center mb-8 font-headline">Related Projects</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {relatedProjects.map(project => {
                             const projectImage = PlaceHolderImages.find(p => p.id === project.id);
                             return (
                                 <Card key={project.title} className="flex flex-col overflow-hidden group">
                                     {projectImage && (
                                         <div className="relative h-48 w-full overflow-hidden">
                                             <Image
                                                 src={projectImage.imageUrl}
                                                 alt={project.title}
                                                 fill
                                                 className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                 data-ai-hint={projectImage.imageHint}
                                             />
                                         </div>
                                     )}
                                     <CardHeader>
                                         <CardTitle>{project.title}</CardTitle>
                                     </CardHeader>
                                     <CardContent className="flex-grow">
                                         <CardDescription>{project.description}</CardDescription>
                                     </CardContent>
                                     <CardFooter className="gap-2">
                                         {project.links.github && (
                                            <RequestInfoDialog
                                              triggerButton={
                                                <Button variant="outline" size="sm">
                                                  <Github className="mr-2 h-4 w-4" /> GitHub
                                                </Button>
                                              }
                                            />
                                          )}
                                          {project.links.live && (
                                            <RequestInfoDialog
                                              triggerButton={
                                                <Button size="sm">
                                                  Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                                                </Button>
                                              }
                                            />
                                          )}
                                     </CardFooter>
                                 </Card>
                             )
                        })}
                    </div>
                </section>
            )}

            {/* 5. Why Work With Me */}
            <section id="why-me">
                 <div className="bg-secondary rounded-lg p-8 md:p-12">
                    <h2 className="text-3xl font-bold text-center mb-8 font-headline">Why Choose Me for {service.title}?</h2>
                    <div className="max-w-2xl mx-auto space-y-4">
                        {service.whyMe.map(point => (
                            <div key={point} className="flex items-start gap-3 p-4 bg-background rounded-md">
                               <Sparkles className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                               <p className="text-lg">{point}</p>
                            </div>
                        ))}
                    </div>
                 </div>
            </section>
            
            {/* 6. CTA */}
            <section id="cta" className="text-center">
                 <h2 className="text-3xl font-bold mb-4 font-headline">Ready to Start a Project?</h2>
                 <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                    Let's talk about how I can help you achieve your goals. I'm here to turn your ideas into reality.
                 </p>
                 <Button asChild size="lg">
                    <Link href={`/?service=${encodeURIComponent(service.title)}#contact`}>
                        Let's Talk
                    </Link>
                </Button>
            </section>
        </div>
      </div>
    </div>
  );
}

    