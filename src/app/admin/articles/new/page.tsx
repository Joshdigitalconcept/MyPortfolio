
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save, LoaderCircle, Image as ImageIcon } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { kebabCase } from 'lodash';
import Link from 'next/link';

export default function NewArticlePage() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Technical',
    excerpt: '',
    content: '',
    imageUrl: '',
    isPublished: false,
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/admin/login');
  }, [user, authLoading, router]);

  // Auto-generate slug from title
  useEffect(() => {
    setFormData(prev => ({ ...prev, slug: kebabCase(formData.title) }));
  }, [formData.title]);

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!file) return;
    if (!apiKey) {
      toast({ title: 'ImgBB API key missing', variant: 'destructive' });
      return;
    }

    setIsUploading(true);
    const data = new FormData();
    data.append('image', file);

    try {
      const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: 'POST',
        body: data,
      });
      const result = await response.json();
      if (result.success) {
        setFormData(prev => ({ ...prev, imageUrl: result.data.url }));
        toast({ title: 'Image Uploaded' });
      }
    } catch (error) {
      toast({ title: 'Upload Failed', variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore) return;

    setIsSaving(true);
    const colRef = collection(firestore, 'articles');
    const articleData = {
      ...formData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    addDoc(colRef, articleData)
      .then(() => {
        toast({ title: 'Article Published!' });
        router.push('/admin/articles');
      })
      .catch(async (err) => {
        setIsSaving(false);
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: articleData
        }));
      });
  };

  if (authLoading || !user) return null;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/admin/articles"><ArrowLeft className="mr-2 h-4 w-4" /> Cancel</Link>
        </Button>

        <Card className="glassmorphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">New Technical Insight</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/10">
                <div className="space-y-0.5">
                  <Label htmlFor="publish-toggle">Publish Article</Label>
                  <p className="text-xs text-muted-foreground">Make this article visible in the public Insights & Articles section.</p>
                </div>
                <Switch 
                  id="publish-toggle" 
                  checked={formData.isPublished} 
                  onCheckedChange={(val) => setFormData({...formData, isPublished: val})}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    value={formData.title} 
                    onChange={(e) => setFormData({...formData, title: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (URL Path)</Label>
                  <Input 
                    id="slug" 
                    value={formData.slug} 
                    onChange={(e) => setFormData({...formData, slug: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input 
                      id="category" 
                      value={formData.category} 
                      onChange={(e) => setFormData({...formData, category: e.target.value})} 
                      placeholder="e.g. Flutter, AI, Career"
                      required 
                    />
                  </div>
                  <div className="space-y-4">
                    <Label>Cover Image</Label>
                    <div className="flex gap-4 items-center">
                      <div className="relative w-24 h-16 rounded border bg-muted flex items-center justify-center overflow-hidden">
                        {formData.imageUrl ? (
                          <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-muted-foreground" />
                        )}
                        {isUploading && <div className="absolute inset-0 bg-background/50 flex items-center justify-center"><LoaderCircle className="w-4 h-4 animate-spin" /></div>}
                      </div>
                      <Input type="file" accept="image/*" onChange={uploadImage} disabled={isUploading} className="flex-1" />
                    </div>
                  </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt (SEO Summary)</Label>
                <Textarea 
                  id="excerpt" 
                  value={formData.excerpt} 
                  onChange={(e) => setFormData({...formData, excerpt: e.target.value})} 
                  placeholder="A short summary for search results and previews..."
                  required 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content (Rich Text)</Label>
                <Textarea 
                  id="content" 
                  value={formData.content} 
                  onChange={(e) => setFormData({...formData, content: e.target.value})} 
                  className="min-h-[400px] font-body"
                  placeholder="Write your article content here..."
                  required 
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSaving || isUploading} className="w-full">
                {isSaving ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                {isSaving ? 'Saving Article...' : 'Publish Insight'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
