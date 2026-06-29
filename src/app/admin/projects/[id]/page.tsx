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
import { ArrowLeft, Save, Plus, X, LoaderCircle, Upload, Image as ImageIcon } from 'lucide-react';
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
  const { id } = useParams();
  const { toast } = useToast();

  const projectRef = useMemo(() => {
    if (!firestore || !id) return null;
    return doc(firestore, 'projects', id as string);
  }, [firestore, id]);

  const { data: project, loading: projectLoading } = useDoc<any>(projectRef as any);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    github: '',
    live: '',
    imageUrl: '',
  });
  
  const [techInput, setTechInput] = useState('');
  const [techStack, setTechStack] = useState<string[]>([]);
  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/admin/login');
  }, [user, authLoading, router]);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        category: project.category || '',
        description: project.description || '',
        github: project.links?.github || project.github || '',
        live: project.links?.live || project.live || '',
        imageUrl: project.imageUrl || '',
      });
      setTechStack(project.techStack || []);
      setFeatures(project.features || []);
    }
  }, [project]);

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

    if (!file || !apiKey) {
      if (!apiKey) toast({ title: 'Error', description: 'ImgBB API key is missing.', variant: 'destructive' });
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
        setFormData({ ...formData, imageUrl: result.data.url });
        toast({ title: 'Image Uploaded', description: 'The cover image has been updated.' });
      } else {
        throw new Error(result.error?.message || 'Upload failed');
      }
    } catch (error) {
      console.error(error);
      toast({ title: 'Upload Failed', description: 'Could not upload image to ImgBB.', variant: 'destructive' });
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firestore || !id) return;

    setIsSaving(true);
    try {
      await updateDoc(doc(firestore, 'projects', id as string), {
        ...formData,
        techStack,
        features,
        updatedAt: serverTimestamp(),
      });
      toast({ title: 'Changes Saved', description: 'Project details updated.' });
      router.push('/admin/dashboard');
    } catch (error) {
      toast({ title: 'Update Failed', description: 'Could not update project.', variant: 'destructive' });
      setIsSaving(false);
    }
  };

  if (authLoading || projectLoading) return <div className="min-h-screen flex items-center justify-center">Syncing...</div>;
  if (!user || !project) return <div className="min-h-screen flex items-center justify-center">Project not found.</div>;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
        </Button>

        <Card className="glassmorphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">Edit Dynamic Project</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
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
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-4">
                <Label>Cover Image</Label>
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                  <div className="relative w-full md:w-48 h-32 rounded-lg border-2 border-dashed border-primary/20 flex items-center justify-center bg-muted/30 overflow-hidden">
                    {formData.imageUrl ? (
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    )}
                    {isUploading && (
                      <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                        <LoaderCircle className="w-6 h-6 animate-spin text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <Input 
                      type="file" 
                      accept="image/*" 
                      onChange={uploadImage} 
                      className="cursor-pointer"
                      disabled={isUploading}
                    />
                    <p className="text-xs text-muted-foreground">Update via ImgBB. Max file size: 32MB.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Full Description</Label>
                <Textarea 
                  id="description" 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  className="min-h-[120px]"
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
                      placeholder="e.g. Flutter" 
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
                    />
                    <Button type="button" size="icon" onClick={addTech}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {techStack.map(t => (
                      <Badge key={t} variant="secondary" className="flex items-center gap-1">
                        {t} 
                        <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => removeTech(t)} />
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
                      placeholder="e.g. Cloud Sync" 
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
                    />
                    <Button type="button" size="icon" onClick={addFeature}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {features.map(f => (
                      <Badge key={f} variant="outline" className="flex items-center gap-1">
                        {f} 
                        <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => removeFeature(f)} />
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="github">Source Code Link</Label>
                  <Input 
                    id="github" 
                    value={formData.github} 
                    onChange={(e) => setFormData({...formData, github: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="live">Live Demo Link</Label>
                  <Input 
                    id="live" 
                    value={formData.live} 
                    onChange={(e) => setFormData({...formData, live: e.target.value})} 
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full md:w-auto" disabled={isSaving || isUploading}>
                {isSaving ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save Changes
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
