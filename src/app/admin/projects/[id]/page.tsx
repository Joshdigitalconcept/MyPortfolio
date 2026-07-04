
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useUser, useFirestore, useDoc } from '@/firebase';
import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft, Save, Plus, X, LoaderCircle, Image as ImageIcon } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from 'next/link';

const CATEGORIES = [
  'Mobile App',
  'Website',
  'AI/Chatbot',
  'Design',
  'Prompt Engineering',
  'Other'
];

export default function EditProjectPage() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const { toast } = useToast();

  const projectRef = useMemo(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'projects', id);
  }, [firestore, id]);

  const { data: project, loading: projectLoading, error: projectError } = useDoc<any>(projectRef);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Other',
    description: '',
    github: '',
    live: '',
    imageUrl: '',
    isFeatured: false,
  });
  
  const [techStack, setTechStack] = useState<string[]>([]);
  const [features, setFeatures] = useState<string[]>([]);
  const [techInput, setTechInput] = useState('');
  const [featureInput, setFeatureInput] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isReady, setIsReady] = useState(false);

  // Robust data mapping from Firestore to Form State
  useEffect(() => {
    if (project && !isReady) {
      setFormData({
        title: project.title || '',
        category: CATEGORIES.includes(project.category) ? project.category : 'Other',
        description: project.description || '',
        github: project.github || project.links?.github || '',
        live: project.live || project.links?.live || '',
        imageUrl: project.imageUrl || '',
        isFeatured: !!project.isFeatured,
      });
      
      setTechStack(Array.isArray(project.techStack) ? [...project.techStack] : []);
      setFeatures(Array.isArray(project.features) ? [...project.features] : []);
      setIsReady(true);
    }
  }, [project, isReady]);

  useEffect(() => {
    if (!authLoading && !user) router.push('/admin/login');
  }, [user, authLoading, router]);

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!file) return;
    if (!apiKey || apiKey === '' || apiKey === 'undefined') {
      toast({ title: 'ImgBB API key missing', description: 'Please check your .env variables.', variant: 'destructive' });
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
      } else {
        throw new Error(result.error?.message || 'Upload failed');
      }
    } catch (error: any) {
      toast({ title: 'Upload Failed', description: error.message, variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };

  const addTech = () => {
    if (techInput.trim() && !techStack.includes(techInput.trim())) {
      setTechStack([...techStack, techInput.trim()]);
      setTechInput('');
    }
  };

  const addFeature = () => {
    if (featureInput.trim() && !features.includes(featureInput.trim())) {
      setFeatures([...features, featureInput.trim()]);
      setFeatureInput('');
    }
  };

  const removeTech = (tech: string) => {
    setTechStack(techStack.filter(t => t !== tech));
  };

  const removeFeature = (feature: string) => {
    setFeatures(features.filter(f => f !== feature));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !id) return;

    setIsSaving(true);
    const docRef = doc(firestore, 'projects', id);
    
    const updateData = {
      ...formData,
      techStack,
      features,
      updatedAt: serverTimestamp(),
    };

    updateDoc(docRef, updateData)
      .then(() => {
        toast({ title: 'Success', description: 'Project updated.' });
        router.push('/admin/dashboard');
      })
      .catch(async (err) => {
        setIsSaving(false);
        errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: updateData
        }));
      });
  };

  if (authLoading || projectLoading || (project && !isReady)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <LoaderCircle className="w-10 h-10 animate-spin text-primary" />
        <p className="text-muted-foreground font-headline">Syncing with Cloud...</p>
      </div>
    );
  }

  if (projectError || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 text-center">
        <Card className="max-w-md w-full border-destructive">
          <CardHeader><CardTitle className="text-destructive">Project Not Found</CardTitle></CardHeader>
          <CardFooter>
            <Button asChild variant="outline" className="w-full">
              <Link href="/admin/dashboard">Back to Dashboard</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Button asChild variant="ghost">
            <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Cancel</Link>
          </Button>
        </div>

        <Card className="glassmorphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">Edit Project</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              {/* Featured Toggle */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/10">
                <div className="space-y-0.5">
                  <Label htmlFor="featured-toggle">Feature on Homepage</Label>
                  <p className="text-xs text-muted-foreground">Appears in the "Featured Projects" section on your landing page.</p>
                </div>
                <Switch 
                  id="featured-toggle" 
                  checked={formData.isFeatured} 
                  onCheckedChange={(val) => setFormData({...formData, isFeatured: val})}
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
                  <Label htmlFor="category">Category</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(value) => setFormData({...formData, category: value})}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                <Label>Project Image</Label>
                <div className="flex flex-col md:flex-row gap-4 items-center">
                  <div className="relative w-48 h-32 rounded-lg border bg-muted flex items-center justify-center overflow-hidden">
                    {formData.imageUrl ? (
                      <img src={formData.imageUrl} alt="Preview" className="object-cover h-full w-full" />
                    ) : (
                      <ImageIcon className="text-muted-foreground/30 w-8 h-8" />
                    )}
                    {isUploading && (
                      <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                        <LoaderCircle className="w-6 h-6 animate-spin text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <Input type="file" accept="image/*" onChange={uploadImage} disabled={isUploading} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  className="min-h-[150px]" 
                  required 
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Tech Stack</Label>
                  <div className="flex gap-2">
                    <Input 
                      value={techInput} 
                      onChange={(e) => setTechInput(e.target.value)} 
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                      placeholder="e.g. Flutter"
                    />
                    <Button type="button" size="icon" onClick={addTech}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map(t => (
                      <Badge key={t} variant="secondary" className="gap-1">
                        {t} 
                        <X className="h-3 w-3 cursor-pointer" onClick={() => removeTech(t)} />
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Key Features</Label>
                  <div className="flex gap-2">
                    <Input 
                      value={featureInput} 
                      onChange={(e) => setFeatureInput(e.target.value)} 
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                      placeholder="e.g. Real-time chat"
                    />
                    <Button type="button" size="icon" onClick={addFeature}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {features.map(f => (
                      <Badge key={f} variant="outline" className="gap-1">
                        {f} 
                        <X className="h-3 w-3 cursor-pointer" onClick={() => removeFeature(f)} />
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="github">GitHub URL</Label>
                  <Input id="github" value={formData.github} onChange={(e) => setFormData({...formData, github: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="live">Live URL</Label>
                  <Input id="live" value={formData.live} onChange={(e) => setFormData({...formData, live: e.target.value})} />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSaving || isUploading} className="w-full h-12">
                {isSaving ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                {isSaving ? 'Updating...' : 'Save Changes'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
