'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { projects as staticProjects } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, ExternalLink, Info, ArrowRight, LayoutDashboard } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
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

const FEATURED_PROJECT_COUNT = 6;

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
  const firestore = useFirestore();

  const dynamicProjectsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'), limit(10));
  }, [firestore]);

  const { data: dynamicProjects } = useCollection(dynamicProjectsQuery);

  // Combine static and dynamic projects
  const allProjects = useMemo(() => {
    const dynamic = (dynamicProjects || []).map((p: any) => ({
      ...p,
      isDynamic: true,
      links: { 
        github: p.github || (typeof p.links === 'object' ? p.links?.github : ''), 
        live: p.live || (typeof p.links === 'object' ? p.links?.live : '') 
      }
    }));
    
    // Merge database projects with code-based projects, deduplicating strictly by ID
    // Priority: Cloud wins (so Cloud comes last in the Map spread)
    const unique = Array.from(new Map([...staticProjects, ...dynamic].map(item => [item.id, item])).values());
    
    return unique.slice(0, FEATURED_PROJECT_COUNT);
  }, [dynamicProjects]);

  return (
    <section id="projects" className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Featured Projects</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Here are some of the projects I&apos;m proud to have worked on.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allProjects.map((project: any) => {
          const projectImages = PlaceHolderImages.filter(p => p.id === project.id);
          const displayImage = project.imageUrl || (projectImages.length > 0 ? projectImages[0].imageUrl : null);
          const imageHint = projectImages.length > 0 ? projectImages[0].imageHint : "project thumbnail";

          return (
            <Card key={project.id} className="flex flex-col overflow-hidden group">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {displayImage ? (
                  <div className="relative w-full h-full">
                    <img
                      src={displayImage}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={imageHint}
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground/50">
                    <LayoutDashboard className="w-12 h-12" />
                  </div>
                )}
                <Badge variant="default" className="absolute top-2 right-2">{project.category}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack?.map((tech: string) => (
                    <Badge key={tech} variant="secondary">{tech}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="line-clamp-3">{project.description}</CardDescription>
                {project.features && project.features.length > 0 && (
                  <>
                    <h4 className="font-semibold mt-4 mb-2 text-sm">Key Features:</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                        {project.features.slice(0, 3).map((feature: string) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </>
                )}
              </CardContent>
              <CardFooter className="gap-2">
                 {(project.links?.github || project.github) && (
                    <RequestInfoDialog
                      triggerButton={
                        <Button variant="outline" size="sm">
                          <Github className="mr-2 h-4 w-4" /> GitHub
                        </Button>
                      }
                    />
                  )}
                  {(project.links?.live || project.live) && (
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

      <div className="text-center mt-12">
        <Button asChild size="lg" variant="outline">
          <Link href="/projects">
            View All Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
