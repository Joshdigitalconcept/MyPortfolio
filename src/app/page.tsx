
import Header from '@/components/header';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import Projects from '@/components/sections/projects';
import Experience from '@/components/sections/experience';
import Testimonials from '@/components/sections/testimonials';
import Blog from '@/components/sections/blog';
import Contact from '@/components/sections/contact';
import Footer from '@/components/footer';

export default async function Page({ 
  searchParams 
}: { 
  searchParams: Promise<{ service?: string }> 
}) {
  // Correctly awaiting searchParams for Next.js 15
  const params = await searchParams;
  const serviceInquiry = params.service;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Testimonials />
        <Blog />
        <Contact serviceInquiry={serviceInquiry} />
      </main>
      <Footer />
    </div>
  );
}
