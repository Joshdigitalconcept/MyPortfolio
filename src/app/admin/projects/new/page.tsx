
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
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Save, Plus, X, LoaderCircle } from 'lucide-react';
import Link from 'next/link';

export default function NewProjectPage() {
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Mobile App',
    description: '',
    github: '',
    live: '',
  });
  
  const [techInput, setTechInput] = useState('');
  const [techStack, setTechStack] = useState<string[]>([]);
  const [featureInput, setFeatureInput] = useState('');
  const [features, setFeatures] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.push('/admin/login');
  }, [user, authLoading, router]);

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
    if (!firestore) return;

    setIsSaving(true);
    try {
      await addDoc(collection(firestore, 'projects'), {
        ...formData,
        techStack,
        features,
        createdAt: serverTimestamp(),
      });
      toast({ title: 'Project Created', description: 'It is now live on your portfolio!' });
      router.push('/admin/dashboard');
    } catch (error) {
      toast({ title: 'Save Failed', description: 'Could not add project.', variant: 'destructive' });
      setIsSaving(false);
    }
  };

  if (authLoading || !user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/admin/dashboard"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Link>
        </Button>

        <Card className="glassmorphism border-primary/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold font-headline">New Portfolio Project</CardTitle>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g. Finance Tracker"
                    value={formData.title} 
                    onChange={(e) => setFormData({...formData, title: e.target.value})} 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input 
                    id="category" 
                    placeholder="e.g. Mobile App, Website"
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Full Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Tell the story of the project..."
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
                  <Label htmlFor="github">Source Code Link (Optional)</Label>
                  <Input 
                    id="github" 
                    placeholder="https://github.com/..."
                    value={formData.github} 
                    onChange={(e) => setFormData({...formData, github: e.target.value})} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="live">Live Demo Link (Optional)</Label>
                  <Input 
                    id="live" 
                    placeholder="https://app.joshdigital.com"
                    value={formData.live} 
                    onChange={(e) => setFormData({...formData, live: e.target.value})} 
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full md:w-auto" disabled={isSaving}>
                {isSaving ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Publish Project
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
