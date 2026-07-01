
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, deleteDoc, doc, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Plus, LogOut, LayoutDashboard, Trash2, Edit, Globe, Save, LoaderCircle, AlertTriangle, Database } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import { projects as hardcodedProjects } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, loading: authLoading, auth } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const projectsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: dynamicProjects, loading: projectsLoading, error: firestoreError } = useCollection(projectsQuery);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/admin/login');
    }
  }, [user, authLoading, router]);

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/admin/login');
  };

  const handleDelete = (id: string) => {
    if (!firestore) return;
    if (!confirm('Are you sure you want to delete this project? Persisted data will be removed forever.')) return;
    
    const docRef = doc(firestore, 'projects', id);
    deleteDoc(docRef)
      .then(() => {
        toast({ title: 'Deleted', description: 'Project removed from Firestore.' });
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete'
        }));
      });
  };

  const syncProjectToDb = (project: any) => {
    if (!firestore) {
      toast({ 
        title: 'Not Connected', 
        description: 'Firebase is not configured. Please check your environment variables.',
        variant: 'destructive'
      });
      return;
    }
    
    setIsSyncing(project.id);
    
    // Find the placeholder image for this project to sync it as well
    const placeholder = PlaceHolderImages.find(p => p.id === project.id);
    
    const colRef = collection(firestore, 'projects');
    const projectData = {
      title: project.title,
      category: project.category,
      description: project.description,
      techStack: project.techStack || [],
      features: project.features || [],
      github: project.links?.github || '',
      live: project.links?.live || '',
      imageUrl: placeholder?.imageUrl || '',
      createdAt: serverTimestamp(),
      syncedFromHardcoded: true
    };

    addDoc(colRef, projectData)
      .then(() => {
        toast({ title: 'Synced!', description: `${project.title} saved to database.` });
        setIsSyncing(null);
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: projectData
        }));
        setIsSyncing(null);
      });
  };

  const unsyncedHardcoded = useMemo(() => {
    if (!dynamicProjects) return hardcodedProjects;
    return hardcodedProjects.filter(hp => 
      !dynamicProjects.some((dp: any) => dp.title === hp.title)
    );
  }, [dynamicProjects]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Authenticating...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary font-headline">
            <LayoutDashboard className="w-6 h-6" />
            <span>Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/">View Portfolio</Link>
            </Button>
            <Button onClick={handleLogout} variant="ghost" size="sm" className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-12">
        {!firestore && (
           <Alert variant="destructive" className="mb-8">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Firebase Not Connected</AlertTitle>
            <AlertDescription>
              The database service is unavailable. Please ensure your Firebase Environment Variables are correctly set in Vercel.
            </AlertDescription>
          </Alert>
        )}

        <section>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-headline">Database Projects</h1>
              <p className="text-muted-foreground">Projects currently stored in Firestore.</p>
            </div>
            <Button asChild disabled={!firestore}>
              <Link href="/admin/projects/new">
                <Plus className="mr-2 h-4 w-4" /> Add Project
              </Link>
            </Button>
          </div>

          {projectsLoading ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <LoaderCircle className="w-8 h-8 animate-spin text-primary" />
              <p>Fetching projects from Firestore...</p>
            </div>
          ) : dynamicProjects && dynamicProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dynamicProjects.map((project: any) => (
                <Card key={project.id} className="flex flex-col group border-primary/10 hover:border-primary/30 transition-all">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl line-clamp-1">{project.title}</CardTitle>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>
                  </CardContent>
                  <CardFooter className="border-t pt-4 gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1">
                      <Link href={`/admin/projects/${project.id}`}>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </Link>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => handleDelete(project.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-lg bg-muted/30">
              <Database className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No projects found in database</h3>
              <p className="text-muted-foreground">Sync your hardcoded projects or create a new one to get started.</p>
            </div>
          )}
        </section>

        {unsyncedHardcoded.length > 0 && (
          <section className="pt-12 border-t">
             <div className="mb-8">
              <h2 className="text-2xl font-bold font-headline">Unsynced Code Projects</h2>
              <p className="text-muted-foreground">These projects exist in your code but not yet in your database.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {unsyncedHardcoded.map((project) => (
                  <Card key={project.id} className="bg-muted/20 border-dashed">
                    <CardHeader>
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button 
                        onClick={() => syncProjectToDb(project)} 
                        className="w-full" 
                        variant="secondary"
                        disabled={isSyncing === project.id || !firestore}
                      >
                        {isSyncing === project.id ? (
                          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="mr-2 h-4 w-4" />
                        )}
                        Sync to Firestore
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
