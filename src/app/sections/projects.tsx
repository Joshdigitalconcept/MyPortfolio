
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, ExternalLink, Info, ArrowRight, LayoutDashboard, Sparkles } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';
import { differenceInDays } from 'date-fns';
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

const FEATURED_LIMIT = 6;

function ProjectButton({ 
  url, 
  type 
}: { 
  url?: string; 
  type: 'github' | 'live' 
}) {
  const isLink = url && url !== '#' && url !== '';
  const label = type === 'github' ? 'GitHub' : 'Live Demo';
  const Icon = type === 'github' ? Github : ExternalLink;

  if (isLink) {
    return (
      <Button asChild variant={type === 'github' ? 'outline' : 'default'} size="sm">
        <a href={url} target="_blank" rel="noopener noreferrer">
          <Icon className="mr-2 h-4 w-4" /> {label}
        </a>
      </Button>
    );
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant={type === 'github' ? 'outline' : 'default'} size="sm">
          <Icon className="mr-2 h-4 w-4" /> {label}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Access Information
          </AlertDialogTitle>
          <AlertDialogDescription>
            Access to the {label.toLowerCase()} is available upon request for verification or recruitment purposes. Please contact me directly to discuss further.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Link href="/#contact">Contact Me</Link>
          </AlertDialogAction>
          <AlertDialogAction>Got it</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function Projects() {
  const firestore = useFirestore();

  // Explicitly fetch projects marked as isFeatured from Cloud
  const featuredQuery = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'projects'), 
      where('isFeatured', '==', true),
      orderBy('createdAt', 'desc'),
      limit(FEATURED_LIMIT)
    );
  }, [firestore]);

  const { data: cloudFeatured } = useCollection(featuredQuery);

  const featuredProjects = useMemo(() => {
    return (cloudFeatured || []).map((p: any) => ({
      ...p,
      isDynamic: true,
      links: { 
        github: p.github || (typeof p.links === 'object' ? p.links?.github : ''), 
        live: p.live || (typeof p.links === 'object' ? p.links?.live : '') 
      }
    }));
  }, [cloudFeatured]);

  return (
    <section id="projects" className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Featured Projects</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          A selection of projects I've built using modern web and mobile technologies.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredProjects.map((project: any) => {
          const projectImages = PlaceHolderImages.filter(p => p.id === project.id);
          const displayImage = project.imageUrl || (projectImages.length > 0 ? projectImages[0].imageUrl : null);
          const imageHint = projectImages.length > 0 ? projectImages[0].imageHint : "project thumbnail";

          const githubUrl = project.links?.github || project.github;
          const liveUrl = project.links?.live || project.live;

          const createdAt = project.createdAt?.toDate?.() || (project.createdAt ? new Date(project.createdAt) : null);
          const isNew = createdAt && differenceInDays(new Date(), createdAt) <= 7;

          return (
            <Card key={project.id} className="flex flex-col overflow-hidden group border-2 border-transparent hover:border-primary/20 transition-all">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {displayImage ? (
                  <div className="relative w-full h-full">
                    <img
                      src={displayImage}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={imageHint}
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground/50">
                    <LayoutDashboard className="w-12 h-12" />
                  </div>
                )}
                
                <div className="absolute top-2 left-2 flex gap-2">
                  <Badge variant="default" className="backdrop-blur-md bg-primary/80">{project.category}</Badge>
                  {isNew && (
                    <Badge variant="secondary" className="bg-green-500 text-white border-none flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" /> New
                    </Badge>
                  )}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-1 group-hover:text-primary transition-colors">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack?.slice(0, 3).map((tech: string) => (
                    <Badge key={tech} variant="secondary" className="text-[10px]">{tech}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="line-clamp-3 text-sm">{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="gap-2 border-t pt-4">
                <ProjectButton url={githubUrl} type="github" />
                <ProjectButton url={liveUrl} type="live" />
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {featuredProjects.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/5">
              <LayoutDashboard className="mx-auto h-12 w-12 text-muted-foreground/10 mb-4" />
              <p className="text-muted-foreground">No featured projects yet. Check back soon!</p>
          </div>
      )}

      <div className="text-center mt-12">
        <Button asChild size="lg" variant="outline" className="rounded-full px-8">
          <Link href="/projects">
            Explore All Work <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
