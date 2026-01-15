'use client';

import { useState, useEffect, useContext } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BirthdayContext } from '@/context/birthday-context';
import { isBirthday } from '@/lib/birthday';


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
    }
  }, [birthdayMode]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('birthdayBannerShown', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && birthdayMode && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="animated-gradient text-primary-foreground"
        >
          <div className="container mx-auto px-4 py-2 text-center text-sm font-medium relative">
            <span>🎉 It’s my birthday today — grateful for the journey.</span>
            <button
              onClick={handleClose}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Close banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
