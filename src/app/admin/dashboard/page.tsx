
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, deleteDoc, doc, updateDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { 
  Plus, 
  LogOut, 
  LayoutDashboard, 
  Trash2, 
  Edit, 
  Save, 
  LoaderCircle, 
  AlertTriangle, 
  Database, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  RefreshCcw,
  Search,
  Star,
  StarOff,
  Brush
} from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState('');

  const isAuthorized = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!authLoading && (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase())) {
      if (user && auth) signOut(auth);
      router.push('/admin/login');
    }
  }, [user, authLoading, router, auth]);

  const projectsQuery = useMemo(() => {
    if (!firestore || !isAuthorized) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'));
  }, [firestore, isAuthorized]);

  const { data: dynamicProjects, loading: projectsLoading, error: projectsError } = useCollection(projectsQuery);

  const isFirebaseConnected = !!firestore;

  const filteredProjects = useMemo(() => {
    if (!dynamicProjects) return [];
    return dynamicProjects.filter((p: any) => 
      p.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [dynamicProjects, searchQuery]);

  const groupedProjects = useMemo(() => {
    const groups: Record<string, any[]> = {};
    filteredProjects.forEach(p => {
      const cat = p.category || 'Uncategorized';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(p);
    });
    return groups;
  }, [filteredProjects]);

  const featuredCount = useMemo(() => {
    return dynamicProjects?.filter((p: any) => p.isFeatured).length || 0;
  }, [dynamicProjects]);

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/admin/login');
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !isAuthorized) return;
    if (!confirm('Permanently delete this project from the cloud?')) return;
    
    const docRef = doc(firestore, 'projects', id);
    deleteDoc(docRef)
      .then(() => toast({ title: 'Deleted', description: 'Project removed from cloud inventory.' }))
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete'
        }));
      });
  };

  const toggleFeatured = async (id: string, currentStatus: boolean) => {
    if (!firestore || !isAuthorized) return;
    
    if (!currentStatus && featuredCount >= 6) {
      toast({ 
        title: 'Limit Reached', 
        description: 'You can only feature up to 6 projects on the homepage.', 
        variant: 'destructive' 
      });
      return;
    }

    const docRef = doc(firestore, 'projects', id);
    updateDoc(docRef, { isFeatured: !currentStatus }).catch(async (err) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: docRef.path,
        operation: 'update'
      }));
    });
  };

  const syncProjectToDb = (project: any) => {
    if (!firestore || !isAuthorized) return;
    
    setIsSyncing(project.id);
    const placeholder = PlaceHolderImages.find(p => p.id === project.id);
    const docRef = doc(firestore, 'projects', project.id);
    
    const projectData = {
      title: project.title || '',
      category: project.category || 'Other',
      description: project.description || '',
      techStack: project.techStack || [],
      features: project.features || [],
      github: project.links?.github || project.github || '',
      live: project.links?.live || project.live || '',
      imageUrl: project.imageUrl || placeholder?.imageUrl || '',
      isFeatured: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    setDoc(docRef, projectData, { merge: true })
      .then(() => {
        toast({ title: 'Synced!', description: `"${project.title}" added to cloud.` });
        setIsSyncing(null);
      })
      .catch(async (err) => {
        setIsSyncing(null);
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'write',
          requestResourceData: projectData
        }));
      });
  };

  const unsyncedHardcoded = useMemo(() => {
    if (!dynamicProjects) return hardcodedProjects;
    return hardcodedProjects.filter(hp => !dynamicProjects.some((dp: any) => dp.id === hp.id));
  }, [dynamicProjects]);

  if (authLoading) return <div className="min-h-screen flex items-center justify-center font-headline">Checking Authorization...</div>;
  if (!user || !isAuthorized) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-primary font-headline">
            <LayoutDashboard className="w-6 h-6" />
            <span>Cloud Inventory</span>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="sm">
              <Link href="/admin/designs" className="gap-2">
                <Brush className="h-4 w-4" /> Manage Designs
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/">Public View</Link>
            </Button>
            <Button onClick={handleLogout} variant="ghost" size="sm" className="text-destructive">
              <LogOut className="mr-2 h-4 w-4" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <Database className="text-primary" size={20} />
                    <div>
                        <CardTitle className="text-xs font-bold uppercase">Inventory</CardTitle>
                        <CardDescription className="text-[10px]">{dynamicProjects?.length || 0} Projects</CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className={featuredCount >= 6 ? "border-amber-500/20 bg-amber-500/5" : "border-primary/20 bg-primary/5"}>
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <Star className={featuredCount >= 6 ? "text-amber-500" : "text-primary"} size={20} />
                    <div>
                        <CardTitle className="text-xs font-bold uppercase">Featured</CardTitle>
                        <CardDescription className="text-[10px]">{featuredCount} / 6 Selected</CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    <ShieldCheck className="text-green-500" size={20} />
                    <div className="overflow-hidden">
                        <CardTitle className="text-xs font-bold uppercase">Admin</CardTitle>
                        <CardDescription className="text-[10px] truncate">{user.email}</CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="p-4 flex flex-row items-center gap-3 space-y-0">
                    {isFirebaseConnected ? <CheckCircle2 className="text-green-500" size={20} /> : <XCircle className="text-red-500" size={20} />}
                    <div>
                        <CardTitle className="text-xs font-bold uppercase">DB Status</CardTitle>
                        <CardDescription className="text-[10px]">{isFirebaseConnected ? "Connected" : "Disconnected"}</CardDescription>
                    </div>
                </CardHeader>
            </Card>
        </section>

        {projectsError && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Cloud Sync Error</AlertTitle>
                <AlertDescription>{projectsError.message}</AlertDescription>
            </Alert>
        )}

        {/* Inventory Management */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-2xl font-bold font-headline">Technical Projects</h1>
            <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search inventory..." 
                    className="pl-9 w-full sm:w-64"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button onClick={() => window.location.reload()} variant="outline" size="icon">
                    <RefreshCcw className="h-4 w-4" />
                </Button>
                <Button asChild>
                    <Link href="/admin/projects/new"><Plus className="mr-2 h-4 w-4" /> New Project</Link>
                </Button>
            </div>
          </div>

          {projectsLoading ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
              <LoaderCircle className="w-8 h-8 animate-spin text-primary" />
              <p className="text-muted-foreground">Syncing inventory...</p>
            </div>
          ) : Object.keys(groupedProjects).length > 0 ? (
            <div className="space-y-10">
              {Object.entries(groupedProjects).map(([category, items]) => (
                <div key={category} className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge className="text-sm px-3 py-1">{category}</Badge>
                    <div className="h-px bg-border flex-1" />
                  </div>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((project: any) => (
                      <Card key={project.id} className="group hover:border-primary/30 transition-all flex flex-col">
                        <CardHeader>
                          <div className="flex justify-between items-start gap-2">
                            <CardTitle className="text-lg line-clamp-1">{project.title}</CardTitle>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className={project.isFeatured ? "text-amber-500" : "text-muted-foreground/30"}
                              onClick={() => toggleFeatured(project.id, !!project.isFeatured)}
                            >
                              {project.isFeatured ? <Star className="h-5 w-5 fill-current" /> : <StarOff className="h-5 w-5" />}
                            </Button>
                          </div>
                          {project.isFeatured && <Badge variant="secondary" className="bg-amber-500/10 text-amber-600 border-amber-500/20 w-fit">Featured on Home</Badge>}
                        </CardHeader>
                        <CardFooter className="mt-auto gap-2">
                          <Button asChild variant="outline" size="sm" className="flex-1">
                            <Link href={`/admin/projects/${project.id}`}><Edit className="mr-2 h-4 w-4" /> Edit</Link>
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
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-lg">
              <Database className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">{searchQuery ? 'No matching projects found.' : 'Your cloud database is empty.'}</p>
            </div>
          )}
        </section>

        {/* Local Sync Section */}
        {unsyncedHardcoded.length > 0 && (
          <section className="pt-8 border-t">
             <div className="mb-6">
              <h2 className="text-xl font-bold font-headline">Migrate Static Projects</h2>
              <p className="text-muted-foreground text-sm">Found {unsyncedHardcoded.length} local projects to move to cloud.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {unsyncedHardcoded.map((project) => (
                  <Card key={project.id} className="bg-muted/30 border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base line-clamp-1">{project.title}</CardTitle>
                      <CardDescription>{project.category}</CardDescription>
                    </CardHeader>
                    <CardFooter>
                      <Button 
                        onClick={() => syncProjectToDb(project)} 
                        className="w-full" 
                        variant="secondary"
                        disabled={isSyncing === project.id}
                      >
                        {isSyncing === project.id ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        {isSyncing === project.id ? 'Syncing...' : 'Migrate to Cloud'}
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
