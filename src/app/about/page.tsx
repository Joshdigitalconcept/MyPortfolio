import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BotMessageSquare, Brush, Code, GitBranch, Smartphone, Sparkles, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About Me | Josh Digital Concept',
  description: 'Learn more about Fasinu Joshua, a multi-skilled digital product specialist who builds complete solutions from idea to deployment.',
};

const CodeSnippet = () => (
  <div className="bg-[#0D1117] rounded-lg shadow-lg overflow-x-auto h-full">
    <div className="flex items-center justify-between px-4 py-2 bg-[#161B22] border-b border-gray-700">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-red-500"></span>
        <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
        <span className="h-3 w-3 rounded-full bg-green-500"></span>
      </div>
      <p className="text-sm text-gray-400 font-code">profile_card.dart</p>
      <div></div>
    </div>
    <div className="p-4 font-code text-sm text-gray-300">
      <pre className="whitespace-pre-wrap"><code>
<span className="text-purple-400">import</span> <span className="text-green-300">'package:flutter/material.dart'</span>;

<span className="text-purple-400">class</span> <span className="text-yellow-300">ProfileCard</span> <span className="text-purple-400">extends</span> <span className="text-yellow-300">StatelessWidget</span> {'{'}
  <span className="text-blue-400">@override</span>
  Widget build(BuildContext context) {'{'}
    <span className="text-purple-400">return</span> Card(
      elevation: <span className="text-orange-400">8.0</span>,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(<span className="text-orange-400">15.0</span>),
      ),
      child: Container(
        child: Text(<span className="text-green-300">'Hello, I am Josh!'</span>),
      ),
    );
  {'}'}
{'}'}
      </code></pre>
    </div>
  </div>
);

const SkillCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <Card className="bg-card/50 hover:bg-card/70 transition-colors">
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">{icon}</div>
            <CardTitle className="text-xl font-bold">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
)

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Link>
        </Button>

        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-4 md:mb-6">
            <div className="order-2 md:order-1">
                <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-headline">
                    About Me
                </h1>
                <p className="text-lg text-muted-foreground">My name is Fasinu Joshua, and I’m a mobile app developer with a strong passion for building functional, scalable, and user-focused applications. While I’ve explored several areas of tech over the years, mobile development is where my focus and long-term direction truly lie.</p>
                <p className="mt-4 text-muted-foreground">My journey into technology started early, sparked by the magic of seeing code turn into visual output.</p>
            </div>
            <div className="order-1 md:order-2 h-80 md:h-96">
                <CodeSnippet />
            </div>
        </section>

        {/* The Journey Section */}
        <section className="max-w-4xl mx-auto mb-4 md:mb-6 py-0">
             <h2 className="text-3xl font-bold text-center mb-8 font-headline">Exploring, Learning, and Finding Direction</h2>
             <div className="space-y-6 text-lg text-muted-foreground text-center">
                <p>My path wasn’t linear — and that’s something I value today. I started with graphics design, moved through web development, chatbot development, and eventually found my true passion in mobile app development.</p>
                <p>This "jack of all trades" journey gave me a broad understanding of how digital products come together. Over time, clarity came: I discovered that what I enjoy the most — and where I perform best — is mobile app development, especially using <span className="font-semibold text-foreground">Flutter</span> and native <span className="font-semibold text-foreground">Android with Kotlin</span>.</p>
             </div>
        </section>

        {/* Problem Solver Highlight */}
        <section className="my-4 md:my-6 py-0">
            <div className="bg-secondary rounded-lg p-8 md:p-12 text-center">
                <blockquote className="text-2xl md:text-3xl font-semibold italic text-secondary-foreground max-w-3xl mx-auto">
                    “I never really considered turning back — I understood early on that growth in tech comes with difficulty, and I embraced that reality.”
                </blockquote>
            </div>
        </section>

        {/* How I Build Products */}
        <section className="max-w-4xl mx-auto mb-4 md:mb-6 py-0">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">How I Build Products</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <Card className="glassmorphism">
                    <CardHeader>
                        <CardTitle>Beyond the Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">When building products, I think beyond just writing code. My background in design, chatbots, and web development allows me to approach mobile apps with a product mindset, not just a developer’s mindset.</p>
                    </CardContent>
                </Card>
                 <Card className="glassmorphism">
                    <CardHeader>
                        <CardTitle>My Focus</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2"><Sparkles className="h-5 w-5 mt-1 text-primary"/><span>User experience and visual balance</span></li>
                            <li className="flex items-start gap-2"><GitBranch className="h-5 w-5 mt-1 text-primary"/><span>Clarity, structure, and scalability</span></li>
                            <li className="flex items-start gap-2"><Terminal className="h-5 w-5 mt-1 text-primary"/><span>Clean flows and maintainable code</span></li>
                         </ul>
                    </CardContent>
                </Card>
            </div>
        </section>

        {/* What Makes Me Different */}
        <section className="mb-4 md:mb-6 py-0">
            <h2 className="text-3xl font-bold text-center mb-8 font-headline">What Makes Me Different</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SkillCard icon={<Smartphone size={24}/>} title="Mobile Focus" description="My primary focus is crafting high-quality mobile apps with Flutter & Kotlin." />
                <SkillCard icon={<Brush size={24}/>} title="Design Sense" description="I understand branding and UI, ensuring apps are not just functional but also beautiful." />
                <SkillCard icon={<BotMessageSquare size={24}/>} title="AI & Chatbots" description="I build intelligent systems and can integrate AI features into your mobile applications." />
                <SkillCard icon={<Code size={24}/>} title="Web & Structure" description="My web background helps me build well-structured and logical cross-platform solutions." />
            </div>
            <p className="text-center mt-8 text-lg text-muted-foreground">My range is my superpower. I deliver end-to-end solutions where design, backend logic, and user experience work together seamlessly.</p>
        </section>

        {/* Current Focus */}
        <footer className="text-center max-w-3xl mx-auto py-0">
            <h2 className="text-3xl font-bold text-center mb-6 font-headline">Current Focus & Future Direction</h2>
            <p className="text-lg text-muted-foreground mb-4">Right now, I’m deeply focused on advanced Flutter and native Android development with Kotlin, constantly improving architecture, performance, and scalability.</p>
            <p className="text-xl font-semibold text-foreground">My goal is clear: to grow as a highly skilled mobile app developer, building impactful applications that solve real problems and deliver real value.</p>
             <p className="text-lg text-muted-foreground mt-8">I’m naturally curious, faith-driven, purpose-focused, and a consistent learner. These values shape how I work, how I grow, and how I approach every project I build.</p>
        </footer>
      </div>
    </div>
  );
}
