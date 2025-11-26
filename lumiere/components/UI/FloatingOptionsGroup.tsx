'use client';

import { FloatingOption } from './FloatingOption';
import { AnimatePresence } from 'framer-motion';

interface Option {
  id: string;
  label: string;
  icon?: string;
}

interface FloatingOptionsGroupProps {
  options: Option[];
  selected: string | null;
  onSelect: (id: string) => void;
  layout?: 'horizontal' | 'vertical' | 'grid';
  delay?: number;
}

export function FloatingOptionsGroup({ 
  options, 
  selected, 
  onSelect, 
  layout = 'horizontal',
  delay = 0
}: FloatingOptionsGroupProps) {
  const layoutClasses = {
    horizontal: 'flex flex-row gap-6 flex-wrap justify-center',
    vertical: 'flex flex-col gap-4 items-center',
    grid: 'grid grid-cols-2 md:grid-cols-4 gap-6',
  };

  return (
    <div className={`${layoutClasses[layout]} px-4 w-full max-w-4xl`}>
      <AnimatePresence mode="wait">
        {options.map((option, index) => {
          const isSelected = selected === option.id;
          const shouldDim = selected !== null && !isSelected;
          
          return (
            <FloatingOption
              key={option.id}
              label={option.label}
              icon={option.icon}
              selected={isSelected}
              dimmed={shouldDim}
              onSelect={() => onSelect(option.id)}
              delay={delay + index * 0.1}
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}

