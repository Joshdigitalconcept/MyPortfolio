
'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github, ExternalLink, LayoutDashboard, Info, Search, Sparkles } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Input } from '@/components/ui/input';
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
            Direct links are restricted. Please contact me for verification or portfolio review.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Link href="/#contact">Contact</Link>
          </AlertDialogAction>
          <AlertDialogAction>Close</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default function AllProjects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const firestore = useFirestore();

  const dynamicProjectsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: dynamicProjects, loading } = useCollection(dynamicProjectsQuery);

  const allProjects = useMemo(() => {
    return (dynamicProjects || []).map((p: any) => ({
      ...p,
      isDynamic: true,
      links: { 
        github: p.github || (typeof p.links === 'object' ? p.links?.github : ''), 
        live: p.live || (typeof p.links === 'object' ? p.links?.live : '') 
      }
    }));
  }, [dynamicProjects]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allProjects.map(p => p.category)));
    return ['All', ...cats];
  }, [allProjects]);

  const filteredProjects = useMemo(() => {
    return allProjects.filter(p => {
      const matchesFilter = activeFilter === 'All' || p.category === activeFilter;
      const matchesSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.techStack?.some((t: string) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesFilter && matchesSearch;
    });
  }, [allProjects, activeFilter, searchTerm]);

  return (
    <div className="space-y-12">
      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
        <div className="flex flex-wrap justify-center md:justify-start gap-2 flex-1">
          {categories.map(filter => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'secondary'}
              onClick={() => setActiveFilter(filter)}
              className="rounded-full text-xs h-8"
            >
              {filter}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search projects..." 
            className="pl-10 rounded-full bg-muted/50 border-transparent focus:bg-background"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project: any) => {
          const projectImages = PlaceHolderImages.filter(p => p.id === project.id);
          const displayImage = project.imageUrl || (projectImages.length > 0 ? projectImages[0].imageUrl : null);
          
          const githubUrl = project.links?.github || project.github;
          const liveUrl = project.links?.live || project.live;

          const createdAt = project.createdAt?.toDate?.() || (project.createdAt ? new Date(project.createdAt) : null);
          const isNew = createdAt && differenceInDays(new Date(), createdAt) <= 7;

          return (
            <Card key={project.id} className="flex flex-col overflow-hidden group border-2 border-transparent hover:border-primary/20 transition-all duration-300">
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                {displayImage ? (
                  <div className="relative w-full h-full">
                    <img
                      src={displayImage}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground/30">
                    <LayoutDashboard className="w-16 h-16" />
                  </div>
                )}
                
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant="secondary" className="backdrop-blur-md bg-background/80 text-[10px]">{project.category}</Badge>
                  {isNew && (
                    <Badge variant="secondary" className="bg-green-500 text-white border-none text-[10px] flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" /> New
                    </Badge>
                  )}
                </div>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl line-clamp-1">{project.title}</CardTitle>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack?.map((tech: string) => (
                    <Badge key={tech} variant="outline" className="text-[9px] px-2 py-0">{tech}</Badge>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow pt-2">
                <CardDescription className="line-clamp-3 text-sm leading-relaxed">{project.description}</CardDescription>
              </CardContent>
              <CardFooter className="gap-2 border-t mt-4 pt-4">
                <ProjectButton url={githubUrl} type="github" />
                <ProjectButton url={liveUrl} type="live" />
              </CardFooter>
            </Card>
          );
        })}
      </div>
      
      {!loading && filteredProjects.length === 0 && (
        <div className="text-center py-24 bg-muted/20 rounded-2xl border-2 border-dashed">
          <LayoutDashboard className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">No projects found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
