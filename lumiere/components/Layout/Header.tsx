'use client';

import Link from 'next/link';
import { Menu, Heart, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useUIStore } from '@/stores/uiStore';

export function Header() {
  const { items: cartItems, openCart } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { openMobileMenu, openAuthModal } = useUIStore();
  
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistCount = wishlistItems.length;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-lumiere-bg)]/80 backdrop-blur-md border-b border-[var(--color-lumiere-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Mobile menu button */}
          <button
            onClick={openMobileMenu}
            className="lg:hidden p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          {/* Logo */}
          <Link 
            href="/" 
            className="font-display text-xl text-[var(--color-lumiere-text)] hover:text-[var(--color-lumiere-gold)] transition-colors"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Lumière
          </Link>
          
          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link 
              href="/experience"
              className="text-sm text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] transition-colors"
            >
              Begin Experience
            </Link>
            <Link 
              href="/shop"
              className="text-sm text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] transition-colors"
            >
              Shop All
            </Link>
            <Link 
              href="/about"
              className="text-sm text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] transition-colors"
            >
              Our Story
            </Link>
            <Link 
              href="/how-it-works"
              className="text-sm text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-gold)] transition-colors"
            >
              How It Works
            </Link>
          </nav>
          
          {/* Right side icons */}
          <div className="flex items-center gap-2">
            {/* Account */}
            <button
              onClick={() => openAuthModal('signin')}
              className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </button>
            
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] text-xs rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>
            
            {/* Cart */}
            <button
              onClick={openCart}
              className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          
        </div>
      </div>
    </header>
  );
}

