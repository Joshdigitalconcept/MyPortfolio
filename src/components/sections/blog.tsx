import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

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
            <Card key={post.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button variant="link" className="px-0">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button variant="outline" size="lg" disabled>View All Posts (Coming Soon)</Button>
        </div>
      </div>
    </section>
  );
}
