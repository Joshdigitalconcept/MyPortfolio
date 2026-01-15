'use client';

import { useContext, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { BirthdayContext } from '@/context/birthday-context';
import BirthdayBanner from '@/components/birthday-banner';
import BirthdayParticles from '@/components/birthday-particles';
import CustomCursor from '@/components/custom-cursor';
import CustomContextMenu from '@/components/custom-context-menu';
import { Toaster } from '@/components/ui/toaster';
import Feedback from '@/components/feedback';
import { isBirthday } from '@/lib/birthday';


export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { birthdayMode } = useContext(BirthdayContext);
    const showBirthdayFeatures = isBirthday();

    useEffect(() => {
        if (showBirthdayFeatures && birthdayMode) {
            document.body.classList.add('birthday-mode-active');
        } else {
            document.body.classList.remove('birthday-mode-active');
        }
    }, [birthdayMode, showBirthdayFeatures]);

    return (
        <body className="font-body antialiased">
            {showBirthdayFeatures && (
                <>
                    <BirthdayBanner />
                    <BirthdayParticles />
                </>
            )}
            <CustomCursor />
            <CustomContextMenu />
            {children}
            <Toaster />
            <Feedback />
        </body>
    )
}
