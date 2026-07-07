'use client';

import { Code2, Terminal, Braces, GitBranch, Database, Cpu, Binary, FileCode2, Bug, Command } from 'lucide-react';

/**
 * FloatingIcons — a decorative layer of code-related icons scattered across the
 * hero. Each icon gently floats using a CSS animation. It is purely cosmetic
 * (aria-hidden) and non-interactive, meant to sit behind the hero content.
 */
const icons = [
  { Icon: Code2, top: '12%', left: '8%', size: 40, delay: '0s', duration: '7s' },
  { Icon: Terminal, top: '20%', left: '82%', size: 34, delay: '1.2s', duration: '9s' },
  { Icon: Braces, top: '68%', left: '14%', size: 46, delay: '0.6s', duration: '8s' },
  { Icon: GitBranch, top: '78%', left: '70%', size: 32, delay: '2s', duration: '10s' },
  { Icon: Database, top: '40%', left: '90%', size: 38, delay: '1.8s', duration: '7.5s' },
  { Icon: Cpu, top: '55%', left: '4%', size: 36, delay: '0.9s', duration: '9.5s' },
  { Icon: Binary, top: '30%', left: '48%', size: 30, delay: '2.4s', duration: '8.5s' },
  { Icon: FileCode2, top: '85%', left: '40%', size: 34, delay: '1.5s', duration: '7.2s' },
  { Icon: Bug, top: '10%', left: '55%', size: 28, delay: '3s', duration: '11s' },
  { Icon: Command, top: '60%', left: '55%', size: 32, delay: '0.3s', duration: '9s' },
];

export default function FloatingIcons({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={className}>
      {icons.map(({ Icon, top, left, size, delay, duration }, i) => (
        <Icon
          key={i}
          className="absolute text-primary/25 animate-float"
          style={{
            top,
            left,
            width: size,
            height: size,
            animationDelay: delay,
            animationDuration: duration,
          }}
        />
      ))}
    </div>
  );
}
