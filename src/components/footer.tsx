import Link from 'next/link';
import { personalData } from '@/lib/data.tsx';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { isBirthday } from '@/lib/birthday';
import BirthdayToggle from './birthday-toggle';

export default function Footer() {
  const showBirthdayLine = isBirthday();

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold font-headline">{personalData.brandName}</h3>
            <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} {personalData.name}. All Rights Reserved.</p>
            {showBirthdayLine && (
                <p className="text-xs text-muted-foreground mt-2">
                    Built with gratitude — celebrating another year today 🎉
                </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {showBirthdayLine && <BirthdayToggle />}
            {personalData.socials.github && (
              <Button asChild variant="ghost" size="icon">
                <a href={personalData.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
            )}
            {personalData.socials.linkedin && (
              <Button asChild variant="ghost" size="icon">
                <a href={personalData.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            )}
            {personalData.socials.email && (
              <Button asChild variant="ghost" size="icon">
                <a href={`mailto:${personalData.socials.email}`} aria-label="Email">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
