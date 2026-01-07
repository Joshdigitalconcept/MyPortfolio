import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About Me | Josh Digital Concept',
  description: 'Learn more about Fasinu Joshua, a multi-skilled digital product specialist who builds complete solutions from idea to deployment.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </Button>
        <article className="prose prose-blue dark:prose-invert max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 font-headline">
            About Me
          </h1>
          
          <p>I’m Fasinu Joshua, a multi-skilled digital product builder and the creative mind behind Josh Digital Concept. I specialize in turning ideas into fully functional, visually appealing, and scalable digital products.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">I don’t just write code — I think in products, users, and results.</h2>
          
          <p>With over 4+ years of hands-on experience, I’ve worked across mobile development, web development, chatbot solutions, graphics design, and AI prompt engineering, helping individuals, startups, and organizations bring their ideas to life from scratch.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">What Sets Me Apart</h3>
          <p>What makes me different is my ability to handle the entire product lifecycle.</p>
          <p>From:</p>
          <ul>
              <li>Designing the visual identity (logos, flyers, UI concepts),</li>
              <li>To engineering smart AI-powered chatbots,</li>
              <li>To building mobile and web applications,</li>
              <li>To deploying and maintaining scalable systems using Firebase,</li>
          </ul>
          <p>I bring everything together into one cohesive solution.</p>
          <p>This means fewer handoffs, clearer vision, faster delivery, and better results.</p>

          <h3 className="text-xl font-bold mt-8 mb-4">My Technical Focus</h3>
          <p>On the technical side, I work extensively with:</p>
          <ul>
              <li><strong>Flutter</strong> for cross-platform mobile applications</li>
              <li><strong>Android (Kotlin)</strong> for native Android development</li>
              <li><strong>Firebase</strong> for authentication, databases, cloud functions, and real-time features</li>
              <li><strong>Modern web technologies</strong> for responsive, high-performing websites</li>
              <li><strong>AI & chatbot systems</strong> for automation, customer support, and engagement</li>
              <li><strong>Prompt engineering</strong> to get high-quality, consistent results from AI tools</li>
          </ul>
          <p>I combine clean architecture, performance-focused code, and modern UI principles to deliver products that are not just functional, but enjoyable to use.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">Design Meets Engineering</h3>
          <p>My background in graphics and UI-focused design allows me to bridge the gap between aesthetics and functionality.</p>
          <p>I pay close attention to:</p>
          <ul>
              <li>Layout structure</li>
              <li>Color harmony</li>
              <li>Typography</li>
              <li>User experience</li>
              <li>Micro-interactions</li>
          </ul>
          <p>The goal is always the same: build products that look professional, feel intuitive, and earn trust instantly.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">How I Work</h3>
          <p>I approach every project with a problem-solving mindset:</p>
          <ul>
              <li>I ask the right questions</li>
              <li>I think long-term, not just “what works now”</li>
              <li>I prioritize clarity, scalability, and user experience</li>
              <li>I communicate clearly and deliver responsibly</li>
          </ul>
          <p>Whether it’s a startup idea, a business tool, or a personal brand, I treat every project like something with real impact.</p>

          <h3 className="text-xl font-bold mt-8 mb-4">Beyond the Code</h3>
          <p>I’m constantly learning, improving, and refining my craft — currently deepening my expertise in Android development with Kotlin while continuing to build real-world products.</p>
          <p>I enjoy working on meaningful projects, collaborating with ambitious teams, and creating solutions that actually get used.</p>
          
          <h3 className="text-xl font-bold mt-8 mb-4">In Short</h3>
          <p>I help transform ideas into complete digital solutions by combining:</p>
          <ul>
              <li>Development</li>
              <li>Design</li>
              <li>AI</li>
              <li>Strategy</li>
          </ul>
          <p>If you’re looking for someone who can design it, build it, and make it work, you’re in the right place.</p>

        </article>
      </div>
    </div>
  );
}
