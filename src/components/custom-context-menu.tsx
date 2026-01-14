'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Mail, Github, ArrowUp, Linkedin, Briefcase, Send, User, Download, Smartphone, BotMessageSquare, Globe, Brush, FileText, FolderKanban } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { personalData } from '@/lib/data';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

export default function CustomContextMenu() {
  const { toast } = useToast();
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const handleContextMenu = useCallback((event: MouseEvent) => {
    event.preventDefault();

    const menuWidth = 220; // Corresponds to w-52 in globals.css
    // Approximate height, can be refined
    const menuHeight = menuRef.current?.offsetHeight || 300; 

    const x = Math.min(event.clientX, window.innerWidth - menuWidth - 10);
    const y = event.clientY > window.innerHeight - menuHeight - 10 
      ? window.innerHeight - menuHeight - 10
      : event.clientY;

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

  const cvLink = "https://docs.google.com/document/d/e/2PACX-1vTtKmtIDzksePJUVDEPDT0KkQTZxftrMv-OCMTQ3LVkzc7Trz7quIULoS-eMOwaOPGL5litOz_LwGxV/pub";

  const handleOpenLink = (url: string) => {
    window.open(url, '_blank');
  };

  const handleNavigate = (path: string) => {
    router.push(path);
  };
  
  const handleScrollTo = (selector: string) => {
    if (pathname === '/') {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        router.push(`/${selector}`);
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{ top: position.y, left: position.x }}
      onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
    >
      <div className="context-menu-item group" onClick={() => handleNavigate('/about')}>
        <User className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>About Me</span>
      </div>
       <div className="context-menu-separator"></div>
      <div className="context-menu-item group" onClick={() => handleNavigate('/projects')}>
        <FolderKanban className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>View Projects</span>
      </div>
      <div className="context-menu-item group" onClick={() => handleNavigate('/designs')}>
        <Brush className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Design Works</span>
      </div>
       <div className="context-menu-separator"></div>
      <div className="context-menu-item group" onClick={() => handleNavigate('/resume')}>
        <FileText className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>View Resume</span>
      </div>
      <div className="context-menu-item group" onClick={() => handleOpenLink(cvLink)}>
        <Download className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Download CV</span>
      </div>
      <div className="context-menu-item group" onClick={() => handleScrollTo('#contact')}>
        <Send className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Contact Me</span>
      </div>
      <div className="context-menu-separator"></div>
      <div
        className="context-menu-item group"
        onClick={() => handleOpenLink(personalData.socials.github)}
      >
        <Github className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Visit GitHub</span>
      </div>
       <div
        className="context-menu-item group"
        onClick={() => handleOpenLink(personalData.socials.linkedin)}
      >
        <Linkedin className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Visit LinkedIn</span>
      </div>
      <div className="context-menu-separator"></div>
      <div
        className="context-menu-item group"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ArrowUp className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
        <span>Back to Top</span>
      </div>
    </div>
  );
}
