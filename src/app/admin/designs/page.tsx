'use client';

import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, addDoc, deleteDoc, doc, serverTimestamp, query, orderBy, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Trash2, LoaderCircle, Image as ImageIcon, Plus, Save, RefreshCcw } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { designImages as hardcodedDesigns } from '@/lib/data';
import Link from 'next/link';

const ADMIN_EMAIL = "fasinujoshua0@gmail.com";

export default function DesignManagementPage() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [imageUrl, setImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const isAuthorized = user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const designsQuery = useMemo(() => {
    if (!firestore || !isAuthorized) return null;
    return query(collection(firestore, 'designs'), orderBy('createdAt', 'desc'));
  }, [firestore, isAuthorized]);

  const { data: cloudDesigns, loading: designsLoading } = useCollection<any>(designsQuery);

  useEffect(() => {
    if (!authLoading && (!user || user.email?.toLowerCase() !== ADMIN_EMAIL.toLowerCase())) {
      router.push('/admin/login');
    }
  }, [user, authLoading, router]);

  // Logic to find hardcoded designs not yet in the cloud
  const unsyncedHardcoded = useMemo(() => {
    if (!cloudDesigns) return hardcodedDesigns;
    const cloudUrls = new Set(cloudDesigns.map((d: any) => d.imageUrl));
    return hardcodedDesigns.filter(url => !cloudUrls.has(url));
  }, [cloudDesigns]);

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
        setImageUrl(result.data.url);
        toast({ title: 'Image Uploaded' });
      }
    } catch (error) {
      toast({ title: 'Upload Failed', variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddDesign = async () => {
    if (!firestore || !imageUrl || !isAuthorized) return;

    setIsAdding(true);
    const designsRef = collection(firestore, 'designs');
    const designData = {
      imageUrl,
      createdAt: serverTimestamp(),
    };

    addDoc(designsRef, designData)
      .then(() => {
        toast({ title: 'Design Added' });
        setImageUrl('');
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: designsRef.path,
          operation: 'create',
          requestResourceData: designData
        }));
      })
      .finally(() => setIsAdding(false));
  };

  const syncToCloud = async (url: string) => {
    if (!firestore || !isAuthorized) return;
    
    setIsSyncing(url);
    const designsRef = collection(firestore, 'designs');
    const designData = {
      imageUrl: url,
      createdAt: serverTimestamp(),
      isSyncedFromStatic: true
    };

    addDoc(designsRef, designData)
      .then(() => {
        toast({ title: 'Migrated to Cloud' });
      })
      .catch(async (err) => {
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: designsRef.path,
          operation: 'create',
          requestResourceData: designData
        }));
      })
      .finally(() => setIsSyncing(null));
  };

  const handleDelete = async (id: string) => {
    if (!firestore || !isAuthorized) return;
    if (!confirm('Permanently delete this design from cloud?')) return;

    const docRef = doc(firestore, 'designs', id);
    deleteDoc(docRef).catch(async (err) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete'
      }));
    });
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center font-headline text-primary">Verifying Admin...</div>;
  if (!user || !isAuthorized) return null;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex items-center justify-between">
            <Button asChild variant="ghost">
                <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Dashboard</Link>
            </Button>
            <h1 className="text-2xl font-bold font-headline">Graphic Design Management</h1>
        </div>

        {/* Add Section */}
        <Card className="glassmorphism border-primary/20 max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="text-lg">Upload New Artwork</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-4">
                    <Label>Select Design Image</Label>
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <div className="relative w-48 h-32 rounded-lg border-2 border-dashed flex items-center justify-center bg-muted/30 overflow-hidden">
                            {imageUrl ? (
                                <img src={imageUrl} alt="Preview" className="w-full h-full object-contain" />
                            ) : (
                                <ImageIcon className="w-8 h-8 text-muted-foreground/30" />
                            )}
                            {isUploading && (
                                <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                                    <LoaderCircle className="w-6 h-6 animate-spin text-primary" />
                                </div>
                            )}
                        </div>
                        <div className="flex-1 space-y-2">
                            <input 
                              type="file" 
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                              accept="image/*" 
                              onChange={uploadImage} 
                              disabled={isUploading || isAdding} 
                            />
                        </div>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button 
                    onClick={handleAddDesign} 
                    disabled={!imageUrl || isAdding || isUploading} 
                    className="w-full"
                >
                    {isAdding ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
                    Add to Cloud
                </Button>
            </CardFooter>
        </Card>

        {/* Cloud Inventory */}
        <section className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold font-headline">Cloud Inventory</h2>
                    <Badge variant="secondary">{cloudDesigns?.length || 0}</Badge>
                </div>
                <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                    <RefreshCcw className="h-4 w-4" />
                </Button>
            </div>

            {designsLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                    <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Syncing gallery...</p>
                </div>
            ) : cloudDesigns && cloudDesigns.length > 0 ? (
                <div className="columns-2 md:columns-4 lg:columns-5 gap-4 space-y-4">
                    {cloudDesigns.map((design: any) => (
                        <Card key={design.id} className="relative group overflow-hidden break-inside-avoid border-none bg-muted/20">
                            <img src={design.imageUrl} alt="Design work" className="w-full h-auto object-contain rounded-md" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Button 
                                    variant="destructive" 
                                    size="icon" 
                                    onClick={() => handleDelete(design.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/5">
                    <ImageIcon className="mx-auto h-12 w-12 text-muted-foreground/10 mb-4" />
                    <p className="text-muted-foreground">No designs in your cloud database.</p>
                </div>
            )}
        </section>

        {/* Migration Section */}
        {unsyncedHardcoded.length > 0 && (
          <section className="pt-12 border-t space-y-6">
             <div>
              <h2 className="text-xl font-bold font-headline">Migrate Static Designs</h2>
              <p className="text-muted-foreground text-sm">Found {unsyncedHardcoded.length} local images to sync.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {unsyncedHardcoded.map((url, idx) => (
                  <Card key={idx} className="overflow-hidden bg-muted/10 border-dashed">
                    <div className="relative aspect-square">
                        <img src={url} alt="Static design" className="w-full h-full object-cover grayscale opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <Button 
                                onClick={() => syncToCloud(url)} 
                                size="sm" 
                                variant="secondary"
                                disabled={isSyncing === url}
                                className="shadow-lg"
                            >
                                {isSyncing === url ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                                Sync
                            </Button>
                        </div>
                    </div>
                  </Card>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
