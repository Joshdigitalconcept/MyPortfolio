
'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  Mail,
  Phone,
  Linkedin,
  Github,
  Globe,
  MapPin,
  Download,
  Briefcase,
  GraduationCap,
  Sparkles,
  Lightbulb,
  CheckCircle,
  FileText,
  Award,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { personalData } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { isBirthday } from '@/lib/birthday';
import { cn } from '@/lib/utils';

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string }> = ({ title, icon, children, className }) => (
  <section className={`py-6 print:py-4 ${className}`}>
    <div className="flex items-center mb-4">
      {icon}
      <h2 className="text-2xl font-bold ml-3 text-primary print:text-lg">{title}</h2>
    </div>
    <div className="pl-0 md:pl-10">{children}</div>
  </section>
);

const SkillsSection: React.FC<{ title: string; skills: string[] }> = ({ title, skills }) => (
  <div className="mb-4">
    <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wider">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {skills.map(skill => <Badge key={skill} variant="secondary" className="px-2 py-0.5 text-[11px]">{skill}</Badge>)}
    </div>
  </div>
);

export default function ResumePage() {
  const showBirthdayFeatures = isBirthday();
  const cvLink = process.env.NEXT_PUBLIC_CV_LINK || "#";

  return (
    <div className="min-h-screen bg-background text-foreground print:bg-white">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="flex justify-between items-center mb-8 print:hidden">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
          <Button onClick={() => window.print()} className="gap-2">
            <Download className="h-4 w-4" />
            Save as PDF
          </Button>
        </div>

        {/* Resume Content */}
        <div className="bg-card p-6 md:p-12 rounded-xl shadow-xl border border-border/50 print:shadow-none print:border-none print:p-0">

          {/* Header */}
          <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                  <h1 className={cn(
                    "text-4xl md:text-6xl font-black text-primary font-headline tracking-tighter uppercase",
                    showBirthdayFeatures && "birthday-glow"
                  )}>{personalData.name}</h1>
                  {showBirthdayFeatures && <Badge className="animated-gradient text-primary-foreground">🎉 Birthday Update</Badge>}
              </div>
              <p className="text-xl md:text-2xl font-medium text-muted-foreground mt-2">Mobile App, Web & Chatbot Developer</p>
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary" /> {personalData.location}</span>
                <span className="flex items-center gap-1.5"><Globe size={14} className="text-primary" /> <a href={personalData.socials.portfolio} target="_blank" rel="noopener noreferrer" className="hover:text-primary">gentlesoul.dev</a></span>
              </div>
            </div>
             <div className="w-full md:w-auto">
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                    <li className="flex items-center justify-start md:justify-end gap-2.5">
                      <Mail size={16} className="text-primary" />
                      <a href={`mailto:${personalData.socials.email}`} className="hover:text-primary font-medium">{personalData.socials.email}</a>
                    </li>
                    <li className="flex items-center justify-start md:justify-end gap-2.5">
                      <Phone size={16} className="text-primary" />
                      <a href={`tel:${personalData.socials.whatsapp}`} className="hover:text-primary font-medium">{personalData.socials.whatsapp}</a>
                    </li>
                    <li className="flex items-center justify-start md:justify-end gap-2.5">
                      <Linkedin size={16} className="text-primary" />
                      <a href={personalData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary font-medium">/in/fasinujoshua</a>
                    </li>
                    <li className="flex items-center justify-start md:justify-end gap-2.5">
                      <Github size={16} className="text-primary" />
                      <a href={personalData.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary font-medium">/Joshdigitalconcept</a>
                    </li>
                </ul>
            </div>
          </header>

          <Separator className="my-10" />
          
          {/* Main Content */}
          <main className="space-y-4">
            {/* Professional Summary */}
            <Section title="Professional Summary" icon={<FileText className="text-primary" />}>
               <p className="text-muted-foreground leading-relaxed text-lg">
                Mobile App Developer, Web Developer, and Chatbot Developer with over three years of experience building scalable digital products using Flutter, Dart, Firebase, TypeScript, and modern web technologies. Experienced in designing cross-platform mobile applications, secure web platforms, AI-powered chatbot solutions, and cloud-based systems. Passionate about creating intuitive user experiences, solving real-world problems with technology, and delivering reliable software from concept to deployment.
              </p>
            </Section>

            {/* Professional Experience */}
            <Section title="Professional Experience" icon={<Briefcase className="text-primary" />}>
                <div className="space-y-8">
                  <div className="relative pl-6 border-l-2 border-primary/20">
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary" />
                      <div className="flex justify-between items-baseline mb-2">
                          <h3 className="text-xl font-bold text-foreground">Chatbot Developer</h3>
                          <span className="text-sm font-semibold text-primary bg-primary/5 px-2 py-1 rounded">Strategic Business Techspace</span>
                      </div>
                      <ul className="list-disc list-outside ml-4 space-y-2 text-muted-foreground">
                          <li>Designed and developed intelligent chatbot solutions for multiple clients.</li>
                          <li>Built customer service, registration, enquiry, and interactive chatbot systems.</li>
                          <li>Customized chatbot conversation flows based on business requirements.</li>
                          <li>Trained and mentored students on chatbot development concepts and implementation.</li>
                          <li>Worked closely with clients to improve customer engagement through automation.</li>
                      </ul>
                  </div>

                  <div className="relative pl-6 border-l-2 border-primary/20">
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary/50" />
                      <div className="flex justify-between items-baseline mb-2">
                          <h3 className="text-xl font-bold text-foreground">IT Specialist</h3>
                          <span className="text-sm font-semibold text-primary bg-primary/5 px-2 py-1 rounded">Snazzy Digital Techspace</span>
                      </div>
                      <ul className="list-disc list-outside ml-4 space-y-2 text-muted-foreground">
                          <li>Designed and implemented internal digital infrastructure to improve organizational workflow.</li>
                          <li>Developed a community portal to streamline communication and collaboration.</li>
                          <li>Provided technical support and IT solutions across departments.</li>
                          <li>Represented the organization at technology events and community engagements.</li>
                          <li>Collaborated with team members on digital transformation initiatives.</li>
                      </ul>
                  </div>
                </div>
            </Section>

            {/* Featured Projects */}
            <Section title="Featured Projects" icon={<Sparkles className="text-primary" />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-muted/30 border-none">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Amanda Food Bank</CardTitle>
                            <p className="text-xs font-bold text-primary uppercase">Flutter Mobile Developer</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">A multi-role food ordering platform connecting buyers, sellers, and riders for seamless delivery coordination.</p>
                            <div className="flex flex-wrap gap-1">
                                {["Flutter", "Dart", "Firebase", "Provider", "Google Maps"].map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-muted/30 border-none">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">StayNest</CardTitle>
                            <p className="text-xs font-bold text-primary uppercase">Full Stack Web Developer</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">Airbnb-inspired accommodation marketplace for guests to discover and hosts to manage unique properties.</p>
                            <div className="flex flex-wrap gap-1">
                                {["TypeScript", "Firebase", "ImgBB API"].map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-muted/30 border-none">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Snazzy Community Portal</CardTitle>
                            <p className="text-xs font-bold text-primary uppercase">Full Stack Web Developer</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">Centralized platform for learning, performance tracking, collaboration, and structured community engagement.</p>
                            <div className="flex flex-wrap gap-1">
                                {["React", "Firebase", "Cloudinary", "Resend"].map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-muted/30 border-none">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Secure Authenticator</CardTitle>
                            <p className="text-xs font-bold text-primary uppercase">Web Application Developer</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-3">Modern security-focused TOTP generator for 2FA with encrypted storage and backup capabilities.</p>
                            <div className="flex flex-wrap gap-1">
                                {["TypeScript", "Firebase", "Crypto"].map(t => <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>)}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </Section>

            {/* Other Projects */}
            <Section title="Other Selected Works" icon={<Layers className="text-primary" />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> AI & Rule-based Chatbot Solutions</li>
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> VendorMart Landing Page</li>
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> Quiz Web Application</li>
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> Ticket Flow System (Vue, Twig)</li>
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> Health Bridge Mobile (In Progress)</li>
                <li className="flex items-center gap-2"><CheckCircle size={12} className="text-primary" /> Code Academy App (In Progress)</li>
              </div>
            </Section>

            {/* Technical Skills */}
            <Section title="Technical Skills" icon={<Lightbulb className="text-primary" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                <SkillsSection title="Mobile & UI" skills={["Flutter", "Dart", "Material Design", "Flutter Animations", "Provider", "Responsive UI"]} />
                <SkillsSection title="Web Development" skills={["TypeScript", "JavaScript", "React", "Vue.js", "Twig", "HTML5", "CSS3"]} />
                <SkillsSection title="Cloud & Backend" skills={["Firebase Auth", "Cloud Firestore", "Firebase Storage", "Real-time DB", "API Integration"]} />
                <SkillsSection title="AI & Automation" skills={["Chatbot Development", "Conversational flows", "AI Prompting", "CRM Systems"]} />
                <SkillsSection title="Tools & Workflow" skills={["Git & GitHub", "Performance Tuning", "Agile", "Android Studio", "VS Code"]} />
                <SkillsSection title="Creative" skills={["UI Implementation", "Graphics Design", "Brand Identity", "Figma"]} />
              </div>
            </Section>

            {/* Education */}
            <Section title="Education" icon={<GraduationCap className="text-primary" />}>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between items-baseline">
                            <h4 className="font-bold text-lg">Bachelor of Science, Computer Science</h4>
                            <span className="text-sm font-semibold text-primary">2025 – Present</span>
                        </div>
                        <p className="text-muted-foreground">University of Ibadan</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-3 bg-muted/20 rounded-lg">
                            <p className="font-bold text-sm">WAEC & NABTEB</p>
                            <p className="text-xs text-muted-foreground">Federal Science and Technical College (2021-2024)</p>
                        </div>
                        <div className="p-3 bg-muted/20 rounded-lg">
                            <p className="font-bold text-sm">BECE</p>
                            <p className="text-xs text-muted-foreground">Livingspring Higrade College (2018-2021)</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Achievements */}
            <Section title="Achievements" icon={<Award className="text-primary" />}>
                <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Award size={20} />
                    </div>
                    <div>
                        <p className="font-bold">First Runner-up — Hackathon Competition</p>
                        <p className="text-xs text-muted-foreground">Recognized for innovative problem-solving and rapid prototyping.</p>
                    </div>
                </div>
            </Section>
          </main>
        </div>

        {/* Footer Button */}
        <footer className="text-center mt-12 print:hidden">
            <Button asChild size="lg" className="animated-gradient text-primary-foreground px-12 py-6 text-lg font-bold shadow-xl hover:scale-105 transition-transform">
                <a href={cvLink} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download Official CV
                </a>
            </Button>
        </footer>
      </div>
    </div>
  );
}
