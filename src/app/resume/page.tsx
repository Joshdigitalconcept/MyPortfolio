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
  FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
    <div className="pl-10">{children}</div>
  </section>
);

const SkillsSection: React.FC<{ title: string; skills: string[] }> = ({ title, skills }) => (
  <div>
    <h4 className="font-semibold text-foreground mb-2">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
    </div>
  </div>
);

export default function ResumePage() {
  const showBirthdayFeatures = isBirthday();

  const cvLink = "https://docs.google.com/document/d/e/2PACX-1vTtKmtIDzksePJUVDEPDT0KkQTZxftrMv-OCMTQ3LVkzc7Trz7quIULoS-eMOwaOPGL5litOz_LwGxV/pub";

  return (
    <div className="min-h-screen bg-background text-foreground print:bg-white">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
        <div className="flex justify-between items-start mb-8 print:hidden">
          <Button asChild variant="ghost">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Portfolio
            </Link>
          </Button>
          <Button onClick={() => window.print()}>
            <Download className="mr-2 h-4 w-4" />
            Save as PDF
          </Button>
        </div>

        {/* Resume Content */}
        <div className="bg-card p-6 md:p-10 rounded-lg shadow-md print:shadow-none print:p-0">

          {/* Header */}
          <header className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="text-center md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                  <h1 className={cn(
                    "text-4xl md:text-5xl font-extrabold text-primary font-headline tracking-tight",
                    showBirthdayFeatures && "birthday-glow"
                  )}>FASINU JOSHUA</h1>
                  {showBirthdayFeatures && <Badge className="animated-gradient text-primary-foreground">🎉 Updated on my birthday</Badge>}
              </div>
              <p className="text-xl text-muted-foreground mt-1">Mid Flutter Developer</p>
            </div>
             <div className="w-full md:w-auto mt-6 md:mt-0">
                <ul className="space-y-2 text-sm text-muted-foreground text-center md:text-right">
                    <li className="flex items-center justify-center md:justify-end gap-2"><Mail size={14} /><a href={`mailto:${personalData.socials.email}`} className="hover:text-primary">{personalData.socials.email}</a></li>
                    <li className="flex items-center justify-center md:justify-end gap-2"><Phone size={14} /><a href={`tel:${personalData.socials.whatsapp}`} className="hover:text-primary">{personalData.socials.whatsapp}</a></li>
                    <li className="flex items-center justify-center md:justify-end gap-2"><Linkedin size={14} /><a href={personalData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">/in/fasinujoshua</a></li>
                    <li className="flex items-center justify-center md:justify-end gap-2"><Github size={14} /><a href={personalData.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary">/Joshdigitalconcept</a></li>
                    <li className="flex items-center justify-center md:justify-end gap-2"><MapPin size={14} />Nigeria (Open to Remote – Egypt / KSA time zones)</li>
                </ul>
            </div>
          </header>

          <Separator className="my-8" />
          
          {/* Main Content */}
          <main>
            {/* Professional Summary */}
            <Section title="Professional Summary" icon={<FileText className="text-primary" />}>
               <p className="text-muted-foreground leading-relaxed">
                Mid-level Flutter Developer with 2 years of hands-on experience building scalable, user-focused mobile applications using Flutter, Dart, and Firebase. Strong background in responsive UI, state management (Provider), and real-time app features. Experienced in collaborating remotely, implementing designs from Figma, and delivering clean, maintainable code in fast-paced startup environments.
              </p>
            </Section>

            {/* Technical Skills */}
            <Section title="Technical Skills" icon={<Lightbulb className="text-primary" />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SkillsSection title="Mobile Development" skills={["Flutter (Material UI)", "Dart", "Responsive & adaptive UI", "Flutter animations", "State Management: Provider"]} />
                <SkillsSection title="Backend & Services" skills={["Firebase Authentication", "Cloud Firestore", "Firebase Storage", "REST API integration", "Real-time data handling"]} />
                <SkillsSection title="Design & Frontend" skills={["UI implementation from Figma", "Graphics Design (UI assets, visual consistency)", "Website Design (HTML, CSS, basic frontend workflows)"]} />
                <SkillsSection title="Automation & AI" skills={["Chatbot Development (rule-based & AI-powered bots)", "Conversational flow design", "API-based chatbot integrations"]} />
                <SkillsSection title="Tools & Workflow" skills={["Git & GitHub", "Version control & collaboration", "Debugging & performance optimization", "Remote collaboration (Agile)"]} />
              </div>
            </Section>

             {/* Professional Experience */}
            <Section title="Professional Experience" icon={<Briefcase className="text-primary" />}>
                <Card className="border-l-4 border-primary">
                    <CardHeader>
                        <div className="flex justify-between items-baseline">
                            <CardTitle className="text-xl print:text-base">Flutter Developer</CardTitle>
                            <span className="text-sm text-muted-foreground">2023 – Present</span>
                        </div>
                        <p className="text-muted-foreground text-sm">Freelance / Project-Based</p>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            <li>Designed and developed cross-platform mobile applications using Flutter and Dart.</li>
                            <li>Built clean, reusable UI components with responsive layouts.</li>
                            <li>Integrated Firebase services (Auth, Firestore, Storage) for backend functionality.</li>
                            <li>Implemented state management using Provider to ensure predictable app behavior.</li>
                            <li>Collaborated remotely with designers and stakeholders using Figma designs.</li>
                            <li>Maintained clean architecture and optimized performance for a smooth user experience.</li>
                        </ul>
                    </CardContent>
                </Card>
            </Section>
            
            {/* Key Project */}
            <Section title="Key Project Highlight" icon={<Sparkles className="text-primary" />}>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl print:text-base">Amanda Food Bank App</CardTitle>
                        <p className="text-sm font-semibold text-primary">Role: Flutter Developer</p>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground mb-4">A multi-role food ordering platform connecting buyers, sellers, and riders.</p>
                        <h4 className="font-semibold text-foreground mb-2">Key Contributions:</h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-4">
                            <li>Developed buyer and seller application flows.</li>
                            <li>Implemented cart logic and order processing.</li>
                            <li>Built dynamic UI components based on real-time data.</li>
                            <li>Integrated authentication and user profiles using Firebase.</li>
                            <li>Ensured a scalable and maintainable app structure.</li>
                        </ul>
                        <h4 className="font-semibold text-foreground mb-2">Tech Stack:</h4>
                        <div className="flex flex-wrap gap-2">
                           <Badge>Flutter</Badge>
                           <Badge>Dart</Badge>
                           <Badge>Firebase</Badge>
                           <Badge>Provider</Badge>
                        </div>
                    </CardContent>
                </Card>
            </Section>

            {/* Education */}
            <div className="grid md:grid-cols-2 gap-8">
                 <Section title="Education" icon={<GraduationCap className="text-primary" />}>
                    <p className="font-semibold">B.Sc. Computer Science</p>
                    <p className="text-muted-foreground">University of Ibadan</p>
                </Section>
                
                {/* Additional Skills */}
                <Section title="Core Competencies" icon={<Sparkles className="text-primary" />}>
                     <ul className="space-y-2 text-muted-foreground">
                        <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-primary" />Problem-solving & debugging</li>
                        <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-primary" />Remote teamwork & communication</li>
                        <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-primary" />Code documentation</li>
                        <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-primary" />Continuous learning & adaptability</li>
                    </ul>
                </Section>
            </div>

            <Separator className="my-8" />
            
             {/* Availability */}
            <Section title="Availability" icon={<CheckCircle className="text-primary" />}>
                 <div className="grid md:grid-cols-3 gap-4 text-center">
                    <Card className="p-4 bg-secondary/50">
                        <p className="font-semibold text-secondary-foreground">Open to full-time remote roles</p>
                    </Card>
                    <Card className="p-4 bg-secondary/50">
                        <p className="font-semibold text-secondary-foreground">Comfortable with Middle East time zones</p>
                    </Card>
                    <Card className="p-4 bg-secondary/50">
                        <p className="font-semibold text-secondary-foreground">Immediate availability</p>
                    </Card>
                 </div>
            </Section>
          </main>
        </div>

        {/* Footer Button */}
        <footer className="text-center mt-12 print:hidden">
            <Button asChild size="lg" className="animated-gradient text-primary-foreground">
                <a href={cvLink} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download CV (PDF)
                </a>
            </Button>
        </footer>
      </div>
    </div>
  );
}
