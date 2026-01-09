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
          
          <p>My name is Fasinu Joshua, and I’m a mobile app developer with a strong passion for building functional, scalable, and user-focused applications. While I’ve explored several areas of tech over the years, mobile development is where my focus and long-term direction truly lie.</p>

          <p>My journey into technology started early, back in junior secondary school, when tutors were brought in to introduce us to coding. At the time, we were taught HTML and CSS, and although it felt challenging, something about seeing code turn into visual output sparked my curiosity.</p>

          <p>That curiosity stayed with me.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">How It Started</h2>
          <p>As a young student, I once saw someone write a few lines of HTML and CSS and instantly produce something visible on a screen. I didn’t fully understand it then, but I was genuinely amazed. That moment planted a seed.</p>
          <p>Later on, I continued learning HTML and CSS through YouTube, building projects by following along. Looking back, I realize I was focused more on building than understanding the concepts. I created things, but I didn’t always know why they worked — and that became an important lesson in my growth.</p>
          <p>Around that time, conversations with people already in the tech space, including a close family member, further exposed me to the possibilities in technology. I stopped and restarted my learning journey a few times, not because of lack of interest, but because I was still discovering where I truly fit in tech.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Exploring, Learning, and Finding Direction</h2>
          <p>My path wasn’t linear — and that’s something I value today.</p>
          <p>I started with graphics design and basic office tools, which helped me understand visual communication and structure. I then moved through web development, chatbot development, data-related learning with Python and Kaggle, and eventually into mobile app development.</p>
          <p>At one point, I was exploring many areas at once — learning, building, experimenting. While this made me feel like a “jack of all trades,” it also gave me something many developers lack: a broad understanding of how digital products actually come together.</p>
          <p>Over time, clarity came.</p>
          <p>I discovered that what I enjoy the most — and where I perform best — is mobile app development, especially using Flutter and native Android with Kotlin. That’s where I now focus my energy, while my other skills support and strengthen my work.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">How I Build Products</h2>
          <p>When building products, I think beyond just writing code. I focus on:</p>
          <ul>
            <li>User experience — how real people interact with the product</li>
            <li>Clarity and structure — clean flows, clear logic, and maintainable code</li>
            <li>Scalability — building systems that won’t break as they grow</li>
            <li>Visual balance — ensuring the product looks professional and trustworthy</li>
          </ul>
          <p>My background in design, chatbots, AI prompting, and web development allows me to approach mobile apps with a product mindset, not just a developer’s mindset.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Experience & Growth</h2>
          <p>I have 4+ years of experience in the coding world, combined with continuous experimentation, learning, and real-world practice across different areas of technology. I’ve worked with a wide range of clients and project types, adapting to different needs and problem spaces.</p>
          <p>Some of my biggest growth came from:</p>
          <ul>
            <li>Debugging difficult issues that took days or weeks to solve</li>
            <li>Working with limited resources at times</li>
            <li>Staying consistent even when things became challenging</li>
          </ul>
          <p>I never really considered turning back — I understood early on that growth in tech comes with difficulty, and I embraced that reality.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">What Makes Me Different</h2>
          <p>What sets me apart is my range combined with focus.</p>
          <p>I don’t just build mobile apps — I understand:</p>
          <ul>
            <li>Design and branding</li>
            <li>AI and chatbot systems</li>
            <li>Prompt engineering</li>
            <li>Web structure and logic</li>
          </ul>
          <p>This allows me to deliver end-to-end solutions, especially in mobile app projects, where design, backend logic, automation, and user experience must work together seamlessly.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Current Focus & Future Direction</h2>
          <p>Right now, I’m deeply focused on:</p>
          <ul>
            <li>Advanced Flutter development</li>
            <li>Native Android development with Kotlin</li>
            <li>Improving architecture, performance, and scalability</li>
          </ul>
          <p>Professionally, my goal is clear: to grow as a highly skilled mobile app developer, building impactful applications that solve real problems and deliver real value.</p>
          
          <h2 className="text-2xl font-bold mt-8 mb-4">Beyond the Code</h2>
          <p>I’m naturally curious, faith-driven, purpose-focused, and a consistent learner. These values shape how I work, how I grow, and how I approach every project I build.</p>
        </article>
      </div>
    </div>
  );
}
