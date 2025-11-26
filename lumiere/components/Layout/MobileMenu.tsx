'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';

const menuLinks = [
  { href: '/experience', label: 'Begin Experience' },
  { href: '/shop', label: 'Shop All' },
  { href: '/about', label: 'Our Story' },
  { href: '/how-it-works', label: 'How It Works' },
  { divider: true },
  { href: '/faq', label: 'Help & FAQ' },
  { href: '/contact', label: 'Contact Us' },
  { divider: true },
  { href: '/account', label: 'My Account' },
];

export function MobileMenu() {
  const { mobileMenuOpen, closeMobileMenu } = useUIStore();

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileMenu}
            className="fixed inset-0 bg-black/60 z-50 lg:hidden"
          />
          
          {/* Menu panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-[var(--color-lumiere-bg)] z-50 lg:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-[var(--color-lumiere-border)]">
                <span className="font-display text-lg text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Menu
                </span>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {/* Links */}
              <nav className="flex-1 overflow-y-auto p-4">
                {menuLinks.map((item, index) => (
                  item.divider ? (
                    <div key={index} className="my-4 border-t border-[var(--color-lumiere-border)]" />
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href!}
                      onClick={closeMobileMenu}
                      className="block py-3 text-lg text-[var(--color-lumiere-text-soft)] hover:text-[var(--color-lumiere-gold)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )
                ))}
              </nav>
              
              {/* Footer */}
              <div className="p-4 border-t border-[var(--color-lumiere-border)]">
                <div className="flex gap-4 text-[var(--color-lumiere-text-subtle)]">
                  <a href="#" className="hover:text-[var(--color-lumiere-gold)] transition-colors">Instagram</a>
                  <a href="#" className="hover:text-[var(--color-lumiere-gold)] transition-colors">Pinterest</a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

