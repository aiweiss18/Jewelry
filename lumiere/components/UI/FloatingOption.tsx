'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface FloatingOptionProps {
  label: string;
  icon?: string;
  selected?: boolean;
  onSelect: () => void;
  delay?: number;
  dimmed?: boolean;
}

export function FloatingOption({ 
  label, 
  icon, 
  selected, 
  onSelect, 
  delay = 0,
  dimmed = false
}: FloatingOptionProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    // Create ripple effect
    const button = e.currentTarget;
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.className = 'absolute rounded-full bg-[var(--color-lumiere-gold)]/30 pointer-events-none';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    button.appendChild(ripple);

    setTimeout(() => {
      ripple.style.transition = 'all 0.4s ease-out';
      ripple.style.transform = 'scale(2)';
      ripple.style.opacity = '0';
      setTimeout(() => ripple.remove(), 400);
    }, 10);

    onSelect();
  };

  return (
    <motion.button
      className={`
        relative px-8 py-4 rounded-full text-xl font-display overflow-hidden
        transition-all duration-300
        ${selected 
          ? 'bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] scale-110 shadow-lg shadow-[var(--color-lumiere-gold)]/30' 
          : dimmed
          ? 'bg-transparent text-[var(--color-lumiere-text-muted)] border border-[var(--color-lumiere-border)] opacity-50'
          : 'bg-transparent text-[var(--color-lumiere-text)] border border-[var(--color-lumiere-border)] hover:border-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold)]'
        }
      `}
      style={{ fontFamily: selected ? 'Playfair Display, serif' : 'Inter, sans-serif' }}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20, x: (Math.random() - 0.5) * 20 }}
      animate={{ 
        opacity: dimmed ? 0.3 : 1,
        y: 0,
        x: 0,
        translateY: selected ? 0 : [0, -4, 0],
        scale: selected ? 1.15 : (isHovered ? 1.08 : 1),
      }}
      transition={{
        opacity: { delay, duration: 0.5 },
        y: { delay, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
        x: { delay, duration: 0.5 },
        translateY: selected ? {} : { delay: delay + 0.5, duration: 3, repeat: Infinity, ease: 'easeInOut' },
        scale: { duration: 0.2 }
      }}
      whileHover={!selected ? { 
        scale: 1.08,
        boxShadow: '0 0 20px rgba(201, 169, 98, 0.3)'
      } : {}}
      whileTap={{ scale: 0.98 }}
    >
      {/* Gold glow on hover */}
      {isHovered && !selected && (
        <motion.div
          className="absolute inset-0 bg-[var(--color-lumiere-gold)]/10 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
      
      <span className="relative z-10">
        {icon && <span className="mr-2">{icon}</span>}
        {label}
      </span>
    </motion.button>
  );
}

