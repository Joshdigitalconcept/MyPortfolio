import ContactForm from '@/components/contact-form';
import { personalData } from '@/lib/data.tsx';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact({ serviceInquiry }: { serviceInquiry?: string }) {
  return (
    <section id="contact" className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Get In Touch</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Have a project in mind or just want to say hello? I&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Contact Information</h3>
            <div className="space-y-2 text-muted-foreground">
              <a href={`mailto:${personalData.socials.email}`} className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                <span>{personalData.socials.email}</span>
              </a>
              {personalData.socials.whatsapp && (
                <a href={`https://wa.me/${personalData.socials.whatsapp.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-primary transition-colors">
                  <Phone className="h-5 w-5" />
                  <span>{personalData.socials.whatsapp}</span>
                </a>
              )}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Follow Me</h3>
            <div className="flex items-center gap-2">
                {personalData.socials.github && (
                  <Button asChild variant="outline" size="icon">
                    <a href={personalData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                )}
                {personalData.socials.linkedin && (
                  <Button asChild variant="outline" size="icon">
                    <a href={personalData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                )}
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <ContactForm serviceInquiry={serviceInquiry} />
        </div>
      </div>
    </section>
  );
}
