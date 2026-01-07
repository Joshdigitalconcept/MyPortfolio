'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { projects } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, ExternalLink, Info } from 'lucide-react';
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
import Link from 'next/link';

const allCategories = Array.from(new Set(projects.map(p => p.category)));
const filters = ['All', ...allCategories];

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


export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Featured Projects</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Here are some of the projects I&apos;m proud to have worked on.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {filters.map(filter => (
          <Button
            key={filter}
            variant={activeFilter === filter ? 'default' : 'secondary'}
            onClick={() => setActiveFilter(filter)}
            className="rounded-full"
          >
            {filter}
          </Button>
        ))}
         <Button asChild variant="outline" className="rounded-full">
            <Link href="/ai">
                AI Insights
            </Link>
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => {
          const projectImages = PlaceHolderImages.filter(p => p.id.startsWith(project.id));
          return (
            <Card key={project.title} className="flex flex-col overflow-hidden group">
              <div className="relative h-48 w-full overflow-hidden">
                {projectImages.length > 0 && (
                  <Image
                    src={projectImages[0].imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={projectImages[0].imageHint}
                  />
                )}
                <Badge variant="default" className="absolute top-2 right-2">{project.category}</Badge>
              </div>
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map(tech => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{project.description}</CardDescription>
                <h4 className="font-semibold mt-4 mb-2">Key Features:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                    {project.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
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
          );
        })}
      </div>
    </section>
  );
}
