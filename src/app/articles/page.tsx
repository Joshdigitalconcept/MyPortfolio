'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, LoaderCircle, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCollection, useFirestore } from '@/firebase';
import { collection, query, where, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';

export default function ArticlesPage() {
  const firestore = useFirestore();

  const articlesQuery = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, 'articles'),
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc')
    );
  }, [firestore]);

  const { data: articles, loading } = useCollection<any>(articlesQuery);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-12">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/#blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back Home
          </Link>
        </Button>

        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-headline tracking-tight">
            Insights & Technical Articles
          </h1>
          <p className="text-lg text-muted-foreground">
            A space where I share my experiences, deep dives into Flutter architecture, 
            Kotlin native development, and thoughts on the evolving AI landscape.
          </p>
        </div>

        {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
                <LoaderCircle className="w-10 h-10 animate-spin text-primary" />
                <p className="text-muted-foreground">Fetching articles...</p>
            </div>
        ) : articles && articles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((post: any) => (
                    <Link href={`/articles/${post.slug}`} key={post.id} className="group">
                        <Card className="flex flex-col h-full hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                            {post.imageUrl && (
                                <div className="relative h-56 w-full overflow-hidden rounded-t-lg bg-muted">
                                    <img 
                                        src={post.imageUrl} 
                                        alt={post.title} 
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            )}
                            <CardHeader>
                                <div className="flex items-center gap-2 mb-3">
                                    <Badge variant="secondary" className="gap-1">
                                        <Tag className="w-3 h-3" /> {post.category}
                                    </Badge>
                                </div>
                                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                                    {post.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow pt-0">
                                <CardDescription className="line-clamp-3 text-base leading-relaxed">
                                    {post.excerpt}
                                </CardDescription>
                            </CardContent>
                            <CardFooter className="border-t pt-4 text-xs text-muted-foreground flex justify-between items-center">
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    {post.createdAt?.toDate ? format(post.createdAt.toDate(), 'MMM d, yyyy') : 'Recently Published'}
                                </div>
                                <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform">Read More →</span>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>
        ) : (
            <div className="text-center py-32 border-2 border-dashed rounded-2xl bg-muted/5">
                <BookOpen className="mx-auto h-16 w-16 text-muted-foreground/20 mb-6" />
                <h3 className="text-xl font-semibold mb-2">The Ink is Still Drying</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                    I'm currently drafting some deep dives and industry insights. Check back very soon!
                </p>
            </div>
        )}
      </div>
    </div>
  );
}
