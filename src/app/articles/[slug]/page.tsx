
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Tag, User, Share2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { initializeFirebase } from '@/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { format } from 'date-fns';

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

async function getArticle(slug: string) {
  const { firestore } = initializeFirebase();
  if (!firestore) return null;

  const q = query(
    collection(firestore, 'articles'),
    where('slug', '==', slug),
    where('isPublished', '==', true),
    limit(1)
  );

  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;

  const doc = querySnapshot.docs[0];
  return { id: doc.id, ...doc.data() } as any;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  const images = article.imageUrl ? [article.imageUrl] : [];

  return {
    title: `${article.title} | Josh Digital Concept`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: images,
      type: 'article',
      publishedTime: article.createdAt?.toDate ? article.createdAt.toDate().toISOString() : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: images,
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const readingTime = Math.ceil((article.content?.split(/\s+/).length || 0) / 200);

  return (
    <div className="min-h-screen bg-background">
      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Button asChild variant="ghost" className="mb-8 hover:bg-primary/5">
          <Link href="/articles">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Articles
          </Link>
        </Button>

        <header className="space-y-6 mb-12">
            <div className="flex flex-wrap items-center gap-4">
                <Badge variant="default" className="bg-primary hover:bg-primary">
                    <Tag className="w-3 h-3 mr-1" /> {article.category}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground gap-1">
                    <Clock className="w-4 h-4" /> {readingTime} min read
                </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline text-foreground leading-[1.1]">
                {article.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 py-6 border-y border-border/50">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <User className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-bold text-foreground">Fasinu Joshua</p>
                        <p className="text-sm text-muted-foreground">Digital Product Specialist</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {article.createdAt?.toDate ? format(article.createdAt.toDate(), 'MMMM d, yyyy') : 'Published recently'}
                </div>
            </div>
        </header>

        {article.imageUrl && (
            <div className="relative aspect-video w-full mb-12 rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                <img 
                    src={article.imageUrl} 
                    alt={article.title} 
                    className="object-cover w-full h-full"
                />
            </div>
        )}

        <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-headline prose-headings:font-bold prose-p:text-muted-foreground prose-p:leading-relaxed prose-pre:bg-card prose-pre:border prose-pre:border-border prose-img:rounded-xl">
             <div className="whitespace-pre-wrap">{article.content}</div>
        </div>

        <Separator className="my-16" />

        <footer className="bg-secondary/30 p-8 rounded-2xl border border-border/50 text-center">
            <h3 className="text-2xl font-bold mb-4 font-headline">Enjoyed this article?</h3>
            <p className="text-muted-foreground mb-8">
                I regularly share technical deep dives and career insights. Stay connected or let's discuss this topic further.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                    <Link href="/#contact">Contact Me</Link>
                </Button>
                <Button variant="outline" size="lg" className="gap-2">
                    <Share2 className="h-4 w-4" /> Share Insight
                </Button>
            </div>
        </footer>
      </article>
    </div>
  );
}
