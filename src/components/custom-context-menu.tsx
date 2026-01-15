'use client';

import { useState, useEffect, useCallback, useRef, useContext } from 'react';
import { Mail, Github, ArrowUp, Linkedin, Briefcase, Send, User, Download, Smartphone, BotMessageSquare, Globe, Brush, FileText, FolderKanban, Gift } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { personalData } from '@/lib/data';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { isBirthday } from '@/lib/birthday';
import { BirthdayContext } from '@/context/birthday-context';

export default function CustomContextMenu() {
  const { toast } = useToast();
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { birthdayMode } = useContext(BirthdayContext);
  const showBirthdayFeatures = isBirthday() && birthdayMode;

  const handleContextMenu = useCallback((event: MouseEvent) => {
    event.preventDefault();
    setVisible(true);
    setPosition({ x: event.clientX, y: event.clientY });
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

  useEffect(() => {
    if (visible && menuRef.current) {
      const menuWidth = menuRef.current.offsetWidth;
      const menuHeight = menuRef.current.offsetHeight;
      const { innerWidth, innerHeight } = window;

      let x = position.x;
      let y = position.y;

      if (x + menuWidth > innerWidth) {
        x = innerWidth - menuWidth - 5;
      }
      if (y + menuHeight > innerHeight) {
        y = innerHeight - menuHeight - 5;
      }
      
      setMenuPosition({ x, y });
    }
  }, [visible, position]);

  const cvLink = "https://docs.google.com/document/d/e/2PACX-1vTtKmtIDzksePJUVDEPDT0KkQTZxftrMv-OCMTQ3LVkzc7Trz7quIULoS-eMOwaOPGL5litOz_LwGxV/pub";

  const handleOpenLink = (url: string) => {
    window.open(url, '_blank');
  };

  const handleNavigate = (path: string) => {
    if (pathname === path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        router.push(path);
    }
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

  const handleBirthdayClick = () => {
    toast({
        title: "🎂 It's My Birthday!",
        description: "Another year older, another year better 🚀"
    });
  }

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{ 
        top: menuPosition.y, 
        left: menuPosition.x,
        visibility: menuPosition.x === 0 ? 'hidden' : 'visible'
      }}
      onClick={(e) => e.stopPropagation()}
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

      {showBirthdayFeatures && (
        <>
            <div className="context-menu-separator"></div>
            <div className="context-menu-item group" onClick={handleBirthdayClick}>
                <Gift className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-accent-foreground" />
                <span>It's My Birthday</span>
            </div>
        </>
      )}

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
