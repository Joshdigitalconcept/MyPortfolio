'use client';

import { useEffect, useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import BirthdayBanner from '@/components/birthday-banner';
import BirthdayParticles from '@/components/birthday-particles';
import CustomCursor from '@/components/custom-cursor';
import CustomContextMenu from '@/components/custom-context-menu';
import { Toaster } from '@/components/ui/toaster';
import Feedback from '@/components/feedback';
import { isBirthday } from '@/lib/birthday';
import { useToast } from '@/hooks/use-toast';

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const showBirthdayFeatures = isBirthday();
    const { toast } = useToast();
    const pathname = usePathname();
    const [showConfetti, setShowConfetti] = useState(false);
    const [isNavigating, setIsNavigating] = useState(false);

    // Keyboard shortcut for "happybirthday"
    const secretCode = 'happybirthday';
    const [input, setInput] = useState('');
    const [displayInput, setDisplayInput] = useState('');

    const onHappyBirthday = useCallback(() => {
        toast({
            title: 'Thank You! 🎉',
            description: 'Your good wishes made my day!',
        });
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000); // Show confetti for 4 seconds
    }, [toast]);

    // Handle navigation loading state
    useEffect(() => {
        setIsNavigating(false); // Reset when path changes (navigation finished)
    }, [pathname]);

    useEffect(() => {
        const handleLinkClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const link = target.closest('a');
            
            // Only trigger for internal links that will cause a route change
            if (link && link.href && !link.href.includes('#') && !link.target) {
                const currentUrl = new URL(window.location.href);
                const targetUrl = new URL(link.href, window.location.href);
                
                if (currentUrl.pathname !== targetUrl.pathname) {
                    setIsNavigating(true);
                }
            }
            
            // Also trigger briefly for buttons to show interaction
            const button = target.closest('button');
            if (button && !link) {
                setIsNavigating(true);
                setTimeout(() => {
                    // Reset if it was just a button click and not a route change
                    if (window.location.pathname === currentUrl.pathname) {
                        setIsNavigating(false);
                    }
                }, 800);
            }
        };

        document.addEventListener('click', handleLinkClick);
        return () => document.removeEventListener('click', handleLinkClick);
    }, [pathname]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
                return;
            }

            const key = event.key.toLowerCase();
            if (/^[a-z]$/.test(key)) {
                const newInput = input + key;

                if (secretCode.startsWith(newInput)) {
                    setInput(newInput);
                    setDisplayInput(newInput);
                    if (newInput === secretCode) {
                        onHappyBirthday();
                        setInput('');
                        setDisplayInput('');
                    }
                } else {
                    setInput(key === secretCode[0] ? key : '');
                    setDisplayInput(key === secretCode[0] ? key : '');
                }
            } else {
                setInput('');
                setDisplayInput('');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [input, onHappyBirthday]);

    useEffect(() => {
        if (showBirthdayFeatures) {
            document.body.classList.add('birthday-mode-active');
        } else {
            document.body.classList.remove('birthday-mode-active');
        }
    }, [showBirthdayFeatures]);

    return (
        <body className="font-body antialiased">
            {isNavigating && <div className="top-loader" aria-hidden="true" />}
            
            {displayInput && (
                <div className="secret-code-display pointer-events-none">
                    {displayInput}
                </div>
            )}
            
            {showBirthdayFeatures || showConfetti ? (
                <>
                    {showBirthdayFeatures && <BirthdayBanner />}
                    <BirthdayParticles />
                </>
            ) : null}

            <CustomCursor isLoading={isNavigating} />
            <CustomContextMenu />
            {children}
            <Toaster />
            <Feedback />
        </body>
    )
}