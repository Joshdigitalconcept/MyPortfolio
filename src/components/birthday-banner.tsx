'use client';

import { useState, useEffect, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BirthdayContext } from '@/context/birthday-context';
import { isBirthday } from '@/lib/birthday';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Link from 'next/link';
import { Button } from '@/components/ui/button';


export default function BirthdayBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const { birthdayMode } = useContext(BirthdayContext);

  useEffect(() => {
    if (!isBirthday() || !birthdayMode) {
      setIsVisible(false);
      return;
    }
    const bannerShown = sessionStorage.getItem('birthdayBannerShown');
    if (!bannerShown) {
      setIsVisible(true);
      sessionStorage.setItem('birthdayBannerShown', 'true');
    }
  }, [birthdayMode]);

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && birthdayMode && (
          <AlertDialog open={isVisible} onOpenChange={setIsVisible}>
              <AlertDialogContent>
                  <AlertDialogHeader>
                      <AlertDialogTitle>A Moment of Reflection</AlertDialogTitle>
                      <AlertDialogDescription className="text-base py-4">
                          Today marks another year of learning, building, failing, fixing, and growing. Grateful for how far I’ve come — and excited for what’s next.
                      </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                      <Button variant="ghost" onClick={handleClose}>Close</Button>
                      <AlertDialogAction asChild>
                          <Link href="/journey">View My Journey</Link>
                      </AlertDialogAction>
                  </AlertDialogFooter>
              </AlertDialogContent>
          </AlertDialog>
      )}
    </AnimatePresence>
  );
}
