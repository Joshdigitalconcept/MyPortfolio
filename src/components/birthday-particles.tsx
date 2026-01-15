'use client';

import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { BirthdayContext } from '@/context/birthday-context';
import { isBirthday } from '@/lib/birthday';

const NUM_PARTICLES = 30; // Increased particle count
const a_day_in_the_life = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
    'hsl(var(--primary))'
];

const Particle = () => {
    const [size] = useState(Math.random() * 15 + 10);
    const [initialX] = useState(Math.random() * 100);
    const [duration] = useState(Math.random() * 10 + 8);
    const [delay] = useState(Math.random() * 10);
    const [color] = useState(a_day_in_the_life[Math.floor(Math.random() * a_day_in_the_life.length)]);
    const [borderRadius] = useState(`${Math.random() * 40 + 10}% ${Math.random() * 40 + 10}%`);

    return (
        <motion.div
            className="particle"
            style={{
                width: size,
                height: size,
                left: `${initialX}vw`,
                top: '110vh', // Start from below the viewport
                backgroundColor: color,
                borderRadius,
            }}
            animate={{
                y: '-120vh', // Animate to above the viewport
                x: `${Math.random() * 20 - 10}vw`,
                rotate: Math.random() * 360,
                opacity: [0, 1, 1, 0],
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
        <div className="fixed inset-0 pointer-events-none z-[-1]">
            {Array.from({ length: NUM_PARTICLES }).map((_, i) => (
                <Particle key={i} />
            ))}
        </div>
    );
}
