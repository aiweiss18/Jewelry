'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { AmbientBackground } from '@/components/UI/AmbientBackground';

export default function Home() {
  const router = useRouter();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 50, stiffness: 100 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPercent = (clientX / innerWidth - 0.5) * 2;
      const yPercent = (clientY / innerHeight - 0.5) * 2;
      
      mouseX.set(xPercent * 20);
      mouseY.set(yPercent * 20);
      
      setMousePosition({ x: clientX, y: clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const handleBeginExperience = () => {
    router.push('/experience');
  };

  return (
    <div className="min-h-screen bg-[var(--color-lumiere-void)] relative overflow-hidden">
      <AmbientBackground variant="particles" intensity={0.5} />
      
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--color-lumiere-gold)]/20 blur-3xl"
        animate={{
          x: [0, 30, 0],
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[var(--color-lumiere-gold-muted)]/15 blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 md:px-6">
        <motion.div
          className="text-center max-w-5xl mx-auto"
          style={{
            x: useTransform(x, (v) => v * 0.5),
            y: useTransform(y, (v) => v * 0.5),
          }}
        >
          {/* Main brand name with dramatic entrance */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              className="font-display text-7xl md:text-8xl lg:text-9xl text-[var(--color-lumiere-text)] mb-6 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Lumi
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-[var(--color-lumiere-gold)]"
              >
                è
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                re
              </motion.span>
            </h1>
          </motion.div>

          {/* Tagline with typewriter effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mb-4"
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-[var(--color-lumiere-text-soft)] font-light tracking-wide">
              Your Personal AI Jeweler
            </p>
          </motion.div>

          {/* Transformative message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="mb-12 max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-[var(--color-lumiere-text-muted)] leading-relaxed font-light">
              Step into a world where{' '}
              <span className="text-[var(--color-lumiere-gold)] font-medium">
                artificial intelligence
              </span>{' '}
              meets{' '}
              <span className="text-[var(--color-lumiere-gold)] font-medium">
                timeless elegance
              </span>
              . Discover jewelry that doesn't just adorn—it transforms.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* Primary CTA */}
            <motion.button
              onClick={handleBeginExperience}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="group relative px-8 py-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] font-semibold text-lg rounded-lg overflow-hidden transition-all duration-300 min-w-[280px]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(201, 169, 98, 0.5)' }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[var(--color-lumiere-gold-light)] to-[var(--color-lumiere-gold)]"
                initial={{ x: '-100%' }}
                animate={{ x: isHovering ? '0%' : '-100%' }}
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Begin Your Designer AI Experience
                <motion.span
                  animate={{ x: isHovering ? 5 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  →
                </motion.span>
              </span>
            </motion.button>

            {/* Secondary CTA */}
            <motion.button
              onClick={() => router.push('/shop')}
              className="group px-8 py-4 bg-transparent border-2 border-[var(--color-lumiere-gold)] text-[var(--color-lumiere-gold)] font-semibold text-lg rounded-lg overflow-hidden transition-all duration-300 min-w-[280px] relative"
              whileHover={{ 
                scale: 1.05,
                borderColor: 'var(--color-lumiere-gold-light)',
                boxShadow: '0 0 20px rgba(201, 169, 98, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="absolute inset-0 bg-[var(--color-lumiere-gold)] opacity-0 group-hover:opacity-10"
                transition={{ duration: 0.3 }}
              />
              <span className="relative z-10">Browse Catalog</span>
            </motion.button>
          </motion.div>

          {/* Floating decorative elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            className="mt-16 flex items-center justify-center gap-2 text-[var(--color-lumiere-text-subtle)]"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-2xl"
            >
              ✨
            </motion.div>
            <span className="text-sm font-light">Experience the future of jewelry shopping</span>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="text-2xl"
            >
              ✨
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-[var(--color-lumiere-text-subtle)]"
          >
            <span className="text-xs font-light">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
