'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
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
  const showBirthdayFeatures = isBirthday();

  useEffect(() => {
    if (!showBirthdayFeatures) {
      setIsVisible(false);
      return;
    }
    const bannerShown = sessionStorage.getItem('birthdayBannerShown');
    if (!bannerShown) {
      setIsVisible(true);
      sessionStorage.setItem('birthdayBannerShown', 'true');
    }
  }, [showBirthdayFeatures]);

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && showBirthdayFeatures && (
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
