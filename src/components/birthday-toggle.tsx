'use client';

import { useContext } from 'react';
import { Button } from './ui/button';
import { BirthdayContext } from '@/context/birthday-context';
import { cn } from '@/lib/utils';

export default function BirthdayToggle() {
  const { birthdayMode, setBirthdayMode } = useContext(BirthdayContext);

  return (
    <Button
      variant={birthdayMode ? 'default' : 'outline'}
      size="sm"
      onClick={() => setBirthdayMode(!birthdayMode)}
      className={cn("transition-all", birthdayMode && "animated-gradient text-primary-foreground")}
    >
      🎉 {birthdayMode ? 'Birthday Mode: ON' : 'Birthday Mode'}
    </Button>
  );
}
