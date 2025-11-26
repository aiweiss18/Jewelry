'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface StyleCardProps {
  id: string;
  label: string;
  selected: boolean;
  onSelect: () => void;
  delay?: number;
}

export function StyleCard({ id, label, selected, onSelect, delay = 0 }: StyleCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const gradientClasses = {
    minimalist: 'from-slate-800 to-slate-600',
    classic: 'from-amber-900 to-amber-700',
    modern: 'from-gray-800 to-gray-600',
    romantic: 'from-rose-900 to-rose-700',
    bold: 'from-purple-900 to-purple-700',
    vintage: 'from-yellow-900 to-yellow-700',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
    });
  };

  return (
    <motion.button
      className={`
        relative w-full aspect-[4/3] rounded-lg border-2 overflow-hidden
        transition-all duration-300 min-h-[120px]
        ${selected 
          ? 'border-[var(--color-lumiere-gold)] scale-105 shadow-lg shadow-[var(--color-lumiere-gold)]/30' 
          : 'border-[var(--color-lumiere-border)] hover:border-[var(--color-lumiere-gold)] hover:shadow-md'
        }
      `}
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        scale: selected ? 1.05 : (isHovered ? 1.02 : 1),
        // Breathing animation when not selected
        scale: selected ? 1.05 : [1, 1.01, 1],
      }}
      transition={{ 
        delay, 
        duration: 0.5,
        scale: {
          duration: selected ? 0.2 : 4,
          repeat: selected ? 0 : Infinity,
          ease: 'easeInOut'
        }
      }}
      whileHover={{ 
        scale: selected ? 1.05 : 1.05,
        y: -4,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      style={{
        transform: isHovered && !selected 
          ? `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`
          : undefined
      }}
    >
      {/* Placeholder gradient background */}
      <motion.div 
        className={`absolute inset-0 bg-gradient-to-br ${gradientClasses[id as keyof typeof gradientClasses] || gradientClasses.minimalist}`}
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/20" />
      
      {/* Gold shimmer on selected */}
      {selected && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[var(--color-lumiere-gold)]/20 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
      
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <h3 
          className="font-display text-xl md:text-2xl text-white font-semibold drop-shadow-lg" 
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {label}
        </h3>
      </div>
      
      {selected && (
        <motion.div
          className="absolute top-2 right-2 w-7 h-7 bg-[var(--color-lumiere-gold)] rounded-full flex items-center justify-center shadow-lg z-20"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        >
          <motion.div
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Check className="w-5 h-5 text-[var(--color-lumiere-void)]" />
          </motion.div>
        </motion.div>
      )}
    </motion.button>
  );
}

