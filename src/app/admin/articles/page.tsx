
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useCollection, useFirestore } from '@/firebase';
import { collection, query, orderBy, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, 
  ArrowLeft, 
  Trash2, 
  Edit, 
  LoaderCircle, 
  BookOpen, 
  Search,
  Eye,
  EyeOff
} from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const ADMIN_EMAIL = "fasinujoshua0@gmail.com";

export default function ArticleManagementPage() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');

  const isAuthorized = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!authLoading && (!user || !isAuthorized)) {
      router.push('/admin/login');
    }
  }, [user, authLoading, isAuthorized, router]);

  const articlesQuery = useMemo(() => {
    if (!firestore || !isAuthorized) return null;
    return query(collection(firestore, 'articles'), orderBy('createdAt', 'desc'));
  }, [firestore, isAuthorized]);

  const { data: articles, loading: articlesLoading } = useCollection<any>(articlesQuery);

  const filteredArticles = useMemo(() => {
    if (!articles) return [];
    return articles.filter((a: any) => 
      a.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [articles, searchQuery]);

  const handleDelete = async (id: string) => {
    if (!firestore || !isAuthorized) return;
    if (!confirm('Delete this article?')) return;
    
    const docRef = doc(firestore, 'articles', id);
    deleteDoc(docRef)
      .then(() => toast({ title: 'Deleted' }))
      .catch(async () => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete'
        }));
      });
  };

  const togglePublish = async (id: string, currentStatus: boolean) => {
    if (!firestore || !isAuthorized) return;
    const docRef = doc(firestore, 'articles', id);
    updateDoc(docRef, { isPublished: !currentStatus }).catch(async () => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: docRef.path,
        operation: 'update'
      }));
    });
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center font-headline">Syncing Articles...</div>;
  if (!user || !isAuthorized) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Button asChild variant="ghost" size="sm">
                <Link href="/admin/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Dashboard</Link>
             </Button>
             <h1 className="text-xl font-bold font-headline flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" /> Manage Articles
             </h1>
          </div>
          <Button asChild size="sm">
            <Link href="/admin/articles/new"><Plus className="mr-2 h-4 w-4" /> New Article</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search articles..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>

        {articlesLoading ? (
            <div className="text-center py-20">
                <LoaderCircle className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
                <p className="text-muted-foreground">Fetching articles from cloud...</p>
            </div>
        ) : filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article: any) => (
                    <Card key={article.id} className="flex flex-col group">
                        <CardHeader>
                            <div className="flex justify-between items-start gap-2">
                                <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                                <Badge variant={article.isPublished ? "default" : "secondary"}>
                                    {article.isPublished ? "Published" : "Draft"}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                            <Badge variant="outline" className="mt-4">{article.category}</Badge>
                        </CardContent>
                        <CardFooter className="gap-2 border-t pt-4">
                            <Button asChild variant="outline" size="sm" className="flex-1">
                                <Link href={`/admin/articles/${article.id}`}><Edit className="mr-2 h-4 w-4" /> Edit</Link>
                            </Button>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className={article.isPublished ? "text-amber-500" : "text-green-500"}
                                onClick={() => togglePublish(article.id, !!article.isPublished)}
                            >
                                {article.isPublished ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className="text-destructive hover:bg-destructive/10" 
                                onClick={() => handleDelete(article.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        ) : (
            <div className="text-center py-32 border-2 border-dashed rounded-xl">
                <BookOpen className="w-12 h-12 text-muted-foreground/20 mx-auto mb-4" />
                <p className="text-muted-foreground">No articles found.</p>
            </div>
        )}
      </main>
    </div>
  );
}
