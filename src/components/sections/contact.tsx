import ContactForm from '@/components/contact-form';
import { personalData } from '@/lib/data.tsx';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Contact({ serviceInquiry }: { serviceInquiry?: string }) {
  return (
    <section id="contact" className="container mx-auto px-4">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 font-headline">Get In Touch</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Have a project in mind or just want to say hello? I&apos;d love to hear from you.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
        <Card className="glassmorphism">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <a href={`mailto:${personalData.socials.email}`} className="flex items-center gap-4 hover:text-primary transition-colors p-3 rounded-lg hover:bg-primary/5">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Mail className="h-6 w-6" />
                </div>
                <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">{personalData.socials.email}</p>
                </div>
              </a>
              {personalData.socials.whatsapp && (
                <a href={`https://wa.me/${personalData.socials.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-primary transition-colors p-3 rounded-lg hover:bg-primary/5">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Phone className="h-6 w-6" />
                    </div>
                     <div>
                        <p className="font-semibold">WhatsApp</p>
                        <p className="text-muted-foreground">{personalData.socials.whatsapp}</p>
                    </div>
                </a>
              )}
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-3">Follow Me</h3>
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
          </CardContent>
        </Card>

        <div>
          <ContactForm serviceInquiry={serviceInquiry} />
        </div>
      </div>
    </section>
  );
}