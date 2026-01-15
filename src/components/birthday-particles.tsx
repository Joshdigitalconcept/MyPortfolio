'use client';

import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { BirthdayContext } from '@/context/birthday-context';
import { isBirthday } from '@/lib/birthday';

const NUM_PARTICLES = 20;

const Particle = ({ id }: { id: number }) => {
  const [size] = useState(Math.random() * 25 + 15);
  const [initialX] = useState(Math.random() * 100);
  const [initialY] = useState(Math.random() * 100);
  const [duration] = useState(Math.random() * 15 + 10);
  const [delay] = useState(Math.random() * 5);
  const [opacity] = useState(Math.random() * 0.5 + 0.3);

  return (
    <motion.div
      className="particle"
      style={{
        width: size,
        height: size,
        left: `${initialX}vw`,
        top: `${initialY}vh`,
        opacity: 0,
      }}
      animate={{
        y: ['0vh', '-100vh', '0vh'],
        x: ['0vw', `${Math.random() * 20 - 10}vw`, '0vw'],
        opacity: [0, opacity, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'linear',
      }}
    />
  );
};

export default function BirthdayParticles() {
    const [isClient, setIsClient] = useState(false);
    const { birthdayMode } = useContext(BirthdayContext);

    useEffect(() => {
        setIsClient(true);
    }, []);

    if (!isClient || !isBirthday() || !birthdayMode) {
        return null;
    }

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {Array.from({ length: NUM_PARTICLES }).map((_, i) => (
        <Particle key={i} id={i} />
      ))}
    </div>
  );
}
