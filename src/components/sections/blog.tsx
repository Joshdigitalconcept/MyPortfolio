import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';

const blogPosts = [
  {
    title: '5 Firebase Tips for Scalable Mobile Apps',
    description: 'Discover essential Firebase techniques to ensure your app can handle growth without breaking a sweat.',
    category: 'Firebase'
  },
  {
    title: 'State Management in Flutter: A 2024 Guide',
    description: 'A deep dive into the most popular state management solutions for Flutter and how to choose the right one.',
    category: 'Flutter'
  },
  {
    title: 'Building a Kotlin Chatbot with Dialogflow',
    description: 'Step-by-step tutorial on integrating a powerful AI chatbot into your native Android application.',
    category: 'Kotlin'
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 font-headline">
          Insights & Articles
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.title} className="relative group">
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-card/70 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Lock className="h-10 w-10 text-primary mb-4" />
                <p className="text-lg font-bold text-foreground">Coming Soon</p>
              </div>
              <Card className="flex flex-col h-full pointer-events-none blur-sm group-hover:blur-none transition-all duration-300">
                <CardHeader>
                  <CardTitle>{post.title}</CardTitle>
                  <CardDescription>{post.description}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                   <p className="text-sm font-medium text-primary">{post.category}</p>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button variant="outline" size="lg" disabled>View All Posts (Coming Soon)</Button>
        </div>
      </div>
    </section>
  );
}
