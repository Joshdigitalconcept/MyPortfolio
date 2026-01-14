'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mail, Github, ArrowUp, Linkedin, Briefcase, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { personalData } from '@/lib/data';
import Link from 'next/link';

export default function CustomContextMenu() {
  const { toast } = useToast();
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleContextMenu = useCallback((event: MouseEvent) => {
    // Prevent the default context menu
    event.preventDefault();

    // Prevent menu from appearing off-screen
    const x = Math.min(event.clientX, window.innerWidth - 220);
    const y = Math.min(event.clientY, window.innerHeight - 220);

    setPosition({ x, y });
    setVisible(true);
  }, []);

  const handleClick = useCallback(() => {
    if (visible) {
      setVisible(false);
    }
  }, [visible]);

  useEffect(() => {
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('click', handleClick);
    };
  }, [handleContextMenu, handleClick]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.socials.email);
    toast({
      title: 'Email Copied!',
      description: 'My email address has been copied to your clipboard.',
    });
  };

  const handleOpenLink = (url: string) => {
    window.open(url, '_blank');
  };

  const handleScrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      className="context-menu"
      style={{ top: position.y, left: position.x }}
      onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
    >
      <div className="context-menu-item group" onClick={() => handleScrollTo('#projects')}>
        <Briefcase className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Go to Projects</span>
      </div>
      <div className="context-menu-item group" onClick={() => handleScrollTo('#contact')}>
        <Send className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Contact Me</span>
      </div>
       <div className="context-menu-separator"></div>
      <div
        className="context-menu-item group"
        onClick={handleCopyEmail}
      >
        <Mail className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Copy Email</span>
      </div>
       <div className="context-menu-separator"></div>
       <div
        className="context-menu-item group"
        onClick={() => handleOpenLink(personalData.socials.github)}
      >
        <Github className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>View Source</span>
      </div>
       <div
        className="context-menu-item group"
        onClick={() => handleOpenLink(personalData.socials.linkedin)}
      >
        <Linkedin className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Follow on LinkedIn</span>
      </div>
      <div className="context-menu-separator"></div>
      <div
        className="context-menu-item group"
        onClick={() => handleScrollTo('#hero')}
      >
        <ArrowUp className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Back to Top</span>
      </div>
    </div>
  );
}
