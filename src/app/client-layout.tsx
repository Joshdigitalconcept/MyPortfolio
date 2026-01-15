'use client';

import { useContext, useEffect, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { BirthdayContext } from '@/context/birthday-context';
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
    const { birthdayMode, setBirthdayMode } = useContext(BirthdayContext);
    const showBirthdayFeatures = isBirthday();
    const { toast } = useToast();
    const [showConfetti, setShowConfetti] = useState(false);

    // Keyboard shortcut for "happybirthday"
    const secretCode = 'happybirthday';
    const [input, setInput] = useState('');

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
            const key = event.key.toLowerCase();
            const newInput = input + key;

            if (secretCode.startsWith(newInput)) {
                setInput(newInput);
                if (newInput === secretCode) {
                    onHappyBirthday();
                    setInput(''); // Reset
                }
            } else {
                setInput(key === secretCode[0] ? key : '');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [input, onHappyBirthday]);


    useEffect(() => {
        if (showBirthdayFeatures && birthdayMode) {
            document.body.classList.add('birthday-mode-active');
        } else {
            document.body.classList.remove('birthday-mode-active');
        }
    }, [birthdayMode, showBirthdayFeatures]);

    return (
        <body className="font-body antialiased">
            {(showBirthdayFeatures && birthdayMode) || showConfetti ? (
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
