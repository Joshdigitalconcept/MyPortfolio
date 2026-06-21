'use client';

import { useEffect, useState, useCallback } from 'react';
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
    const [showConfetti, setShowConfetti] = useState(false);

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

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Ignore if a text input is focused
            if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
                return;
            }

            const key = event.key.toLowerCase();
            if (/^[a-z]$/.test(key)) { // Only process alphabetic keys
                const newInput = input + key;

                if (secretCode.startsWith(newInput)) {
                    setInput(newInput);
                    setDisplayInput(newInput);
                    if (newInput === secretCode) {
                        onHappyBirthday();
                        setInput(''); // Reset
                        setDisplayInput('');
                    }
                } else {
                    // Reset if the typed key doesn't match the sequence
                    setInput(key === secretCode[0] ? key : '');
                    setDisplayInput(key === secretCode[0] ? key : '');
                }
            } else {
                // Reset if non-alphabetic key is pressed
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
            console.log("🎉 It’s my birthday today. Thanks for checking my work!");
        } else {
            document.body.classList.remove('birthday-mode-active');
        }
    }, [showBirthdayFeatures]);

    return (
        <body className="font-body antialiased">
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

            <CustomCursor />
            <CustomContextMenu />
            {children}
            <Toaster />
            <Feedback />
        </body>
    )
}