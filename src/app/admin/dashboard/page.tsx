
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, deleteDoc, doc, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Plus, LogOut, LayoutDashboard, Trash2, Edit, Save, LoaderCircle, AlertTriangle, Database, CheckCircle2, XCircle, ShieldCheck, User, RefreshCcw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import { projects as hardcodedProjects } from '@/lib/data.tsx';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Link from 'next/link';

const ADMIN_EMAIL = "fasinujoshua0@gmail.com";

export default function AdminDashboard() {
  const { user, loading: authLoading, auth } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  // Case-insensitive check
  const isAuthorized = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!authLoading && (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase())) {
      if (user && auth) signOut(auth);
      router.push('/admin/login');
    }
  }, [user, authLoading, router, auth]);

  const projectsQuery = useMemo(() => {
    // If not authorized locally, don't even try the query to avoid noise
    if (!firestore || !isAuthorized) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'));
  }, [firestore, isAuthorized]);

  const { data: dynamicProjects, loading: projectsLoading, error: projectsError } = useCollection(projectsQuery);

  const isFirebaseConnected = !!firestore;

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/admin/login');
  };

  const handleDelete = (id: string) => {
    if (!firestore || !isAuthorized) return;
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
        description: 'Firebase configuration is missing.',
        variant: 'destructive'
      });
      return;
    }

    if (!isAuthorized) {
      toast({ 
        title: 'Permission Denied', 
        description: `Account ${user?.email} is not authorized for writes.`,
        variant: 'destructive'
      });
      return;
    }
    
    setIsSyncing(project.id);
    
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
    };

    addDoc(colRef, projectData)
      .then(() => {
        toast({ title: 'Success!', description: `${project.title} saved to cloud.` });
        setIsSyncing(null);
      })
      .catch(async (err) => {
        setIsSyncing(null);
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: projectData
        }));
      });
  };

  const unsyncedHardcoded = useMemo(() => {
    if (!dynamicProjects) return hardcodedProjects;
    return hardcodedProjects.filter(hp => 
      !dynamicProjects.some((dp: any) => dp.title === hp.title)
    );
  }, [dynamicProjects]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Verifying credentials...</div>;
  if (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase()) return null;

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

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Status Indicators */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className={isFirebaseConnected ? "border-green-500/20 bg-green-500/5" : "border-red-500/20 bg-red-500/5"}>
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    {isFirebaseConnected ? <CheckCircle2 className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />}
                    <div>
                        <CardTitle className="text-xs font-bold uppercase tracking-wider">Firebase Config</CardTitle>
                        <CardDescription className="text-[10px]">
                            {isFirebaseConnected ? "Keys Detected" : "Keys Missing"}
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className={isAuthorized ? "border-green-500/20 bg-green-500/5" : "border-red-500/20 bg-red-500/5"}>
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <ShieldCheck className={isAuthorized ? "text-green-500" : "text-red-500"} size={20} />
                    <div>
                        <CardTitle className="text-xs font-bold uppercase tracking-wider">Access Level</CardTitle>
                        <CardDescription className="text-[10px]">
                            {isAuthorized ? "Authorized Admin" : "Restricted Access"}
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <User className="text-primary" size={20} />
                    <div className="overflow-hidden">
                        <CardTitle className="text-xs font-bold uppercase tracking-wider">Logged In As</CardTitle>
                        <CardDescription className="text-[10px] truncate">
                            {user.email}
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <Database className="text-primary" size={20} />
                    <div>
                        <CardTitle className="text-xs font-bold uppercase tracking-wider">Live Items</CardTitle>
                        <CardDescription className="text-[10px]">
                            {(dynamicProjects?.length || 0)} Cloud Records
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>
        </section>

        {projectsError && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Sync Issue Detected</AlertTitle>
                <AlertDescription>
                    The database is currently restricting access. This usually means the Security Rules haven't finished deploying or your email doesn't match the allowed admin list.
                </AlertDescription>
            </Alert>
        )}

        <section>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-headline">Cloud Projects</h1>
              <p className="text-muted-foreground text-sm">Active records in your live Firestore database.</p>
            </div>
            <div className="flex gap-2">
                 <Button onClick={() => window.location.reload()} variant="outline" size="icon" title="Refresh Page">
                    <RefreshCcw className="h-4 w-4" />
                </Button>
                <Button asChild disabled={!isAuthorized}>
                    <Link href="/admin/projects/new">
                        <Plus className="mr-2 h-4 w-4" /> Add New Project
                    </Link>
                </Button>
            </div>
          </div>

          {projectsLoading ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <LoaderCircle className="w-8 h-8 animate-spin text-primary" />
              <p>Fetching database state...</p>
            </div>
          ) : dynamicProjects && dynamicProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dynamicProjects.map((project: any) => (
                <Card key={project.id} className="flex flex-col group border-primary/10 hover:border-primary/30 transition-all shadow-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg line-clamp-1">{project.title}</CardTitle>
                      <Badge variant="outline" className="text-[10px]">{project.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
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
                      disabled={!isAuthorized}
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
              <h3 className="text-xl font-semibold mb-2">Cloud Storage Empty</h3>
              <p className="text-muted-foreground text-sm">No projects found in Firestore. Use the sync section below to populate.</p>
            </div>
          )}
        </section>

        {unsyncedHardcoded.length > 0 && (
          <section className="pt-8 border-t">
             <div className="mb-8">
              <h2 className="text-2xl font-bold font-headline">Sync Code to Cloud</h2>
              <p className="text-muted-foreground text-sm">Hardcoded projects not yet present in your database.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {unsyncedHardcoded.map((project) => (
                  <Card key={project.id} className="bg-muted/20 border-dashed border-2">
                    <CardHeader>
                      <CardTitle className="text-base">{project.title}</CardTitle>
                      <CardDescription className="text-xs">{project.category}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button 
                        onClick={() => syncProjectToDb(project)} 
                        className="w-full" 
                        variant="secondary"
                        disabled={isSyncing === project.id || !isAuthorized}
                      >
                        {isSyncing === project.id ? (
                          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        ) : (
                          <Save className="mr-2 h-4 w-4" />
                        )}
                        {isSyncing === project.id ? 'Syncing...' : 'Sync to Cloud'}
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
