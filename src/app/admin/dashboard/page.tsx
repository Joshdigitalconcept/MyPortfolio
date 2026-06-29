
'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, LogOut, LayoutDashboard, Trash2, Edit, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { signOut } from 'firebase/auth';
import Link from 'next/link';

export default function AdminDashboard() {
  const { user, loading: authLoading, auth } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const projectsQuery = useMemo(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'projects'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: dynamicProjects, loading: projectsLoading } = useCollection(projectsQuery);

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

  const handleDelete = async (id: string) => {
    if (!firestore || !confirm('Are you sure you want to delete this project?')) return;
    
    deleteDoc(doc(firestore, 'projects', id))
      .then(() => {
        toast({ title: 'Deleted', description: 'Project removed from dynamic list.' });
      })
      .catch((err) => {
        toast({ title: 'Error', description: 'Could not delete project.', variant: 'destructive' });
      });
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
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

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline">Manage Projects</h1>
            <p className="text-muted-foreground">Add new dynamic projects that will appear on your portfolio.</p>
          </div>
          <Button asChild>
            <Link href="/admin/projects/new">
              <Plus className="mr-2 h-4 w-4" /> Add Dynamic Project
            </Link>
          </Button>
        </div>

        {projectsLoading ? (
          <div className="text-center py-20">Fetching your dynamic projects...</div>
        ) : dynamicProjects && dynamicProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dynamicProjects.map((project: any) => (
              <Card key={project.id} className="flex flex-col group border-primary/10 hover:border-primary/30 transition-all">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl line-clamp-1">{project.title}</CardTitle>
                    <Badge variant="outline">{project.category}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.techStack?.slice(0, 3).map((tech: string) => (
                      <Badge key={tech} variant="secondary" className="text-[10px] px-1.5">{tech}</Badge>
                    ))}
                    {project.techStack?.length > 3 && <span className="text-[10px] text-muted-foreground">+{project.techStack.length - 3}</span>}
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
            <Globe className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No dynamic projects found</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Your hardcoded projects are still there, but you haven't added any from the dashboard yet.
            </p>
            <Button asChild>
              <Link href="/admin/projects/new">
                <Plus className="mr-2 h-4 w-4" /> Add Your First One
              </Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
