
'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, BookOpen, LoaderCircle } from 'lucide-react';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where, orderBy, limit } from 'firebase/firestore';

export default function Blog() {
  const firestore = useFirestore();

  const articlesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'articles'),
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'),
      limit(3)
    );
  }, [firestore]);

  const { data: articles, loading } = useCollection<any>(articlesQuery);

  return (
    <section id="blog" className="bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">Insights & Articles</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                Sharing my thoughts on mobile development, system architecture, and AI trends.
            </p>
        </div>

        {loading ? (
            <div className="flex justify-center py-20">
                <LoaderCircle className="w-10 h-10 animate-spin text-primary" />
            </div>
        ) : articles && articles.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-8">
              {articles.map((post: any) => (
                <Link href={`/articles/${post.slug}`} key={post.id} className="group">
                    <Card className="flex flex-col h-full hover:border-primary/50 transition-all duration-300">
                        {post.imageUrl && (
                            <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                                <img 
                                    src={post.imageUrl} 
                                    alt={post.title} 
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                                />
                                <Badge className="absolute top-2 left-2 bg-primary/80 backdrop-blur-sm">{post.category}</Badge>
                            </div>
                        )}
                        <CardHeader className={post.imageUrl ? 'pt-6' : ''}>
                          <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">{post.title}</CardTitle>
                          <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                        </CardHeader>
                        <CardFooter className="mt-auto border-t pt-4">
                           <div className="flex items-center text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                               Read Article <ArrowRight className="ml-2 h-4 w-4" />
                           </div>
                        </CardFooter>
                    </Card>
                </Link>
              ))}
            </div>
        ) : (
            <div className="text-center py-20 border-2 border-dashed rounded-xl bg-muted/5">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground/20 mb-4" />
                <p className="text-muted-foreground">New articles are being written. Check back soon!</p>
            </div>
        )}

        <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="rounded-full px-8">
                <Link href="/articles">View All Insights</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
