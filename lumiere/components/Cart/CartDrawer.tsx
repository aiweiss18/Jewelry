'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useCartStore } from '@/stores/cartStore';
import { getProductById } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, subtotal } = useCartStore();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 z-50"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[var(--color-lumiere-bg)] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[var(--color-lumiere-border)]">
              <h2 className="font-display text-lg text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Your Cart
              </h2>
              <button
                onClick={closeCart}
                className="p-2 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[var(--color-lumiere-text-muted)] mb-4">Your cart is empty</p>
                  <button
                    onClick={closeCart}
                    className="text-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold-light)] transition-colors"
                  >
                    Continue shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    
                    return (
                      <div key={item.productId} className="flex gap-4 p-4 bg-[var(--color-lumiere-surface)] rounded-lg">
                        {/* Image placeholder */}
                        <div className="w-20 h-20 bg-[var(--color-lumiere-elevated)] rounded flex-shrink-0" />
                        
                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-[var(--color-lumiere-text)] truncate">
                            {product.name}
                          </h3>
                          <p className="text-sm text-[var(--color-lumiere-text-muted)] mt-1">
                            {item.customizations.metal || product.metal}
                          </p>
                          {item.customizations.engraving && (
                            <p className="text-sm text-[var(--color-lumiere-text-subtle)] mt-1">
                              Engraving: "{item.customizations.engraving}"
                            </p>
                          )}
                          <p className="text-[var(--color-lumiere-gold)] mt-2 font-semibold">
                            {formatPrice(item.price)}
                          </p>
                          <p className="text-xs text-[var(--color-lumiere-text-subtle)] mt-1">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        
                        {/* Remove button */}
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="p-2 text-[var(--color-lumiere-text-subtle)] hover:text-[var(--color-lumiere-error)] transition-colors self-start"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            
            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-[var(--color-lumiere-border)]">
                <div className="flex justify-between mb-4">
                  <span className="text-[var(--color-lumiere-text-muted)]">Subtotal</span>
                  <span className="text-[var(--color-lumiere-text)] font-medium">
                    {formatPrice(subtotal())}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-lumiere-text-subtle)] mb-4">
                  Shipping calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full py-3 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] text-center font-medium rounded hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
                >
                  Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full py-3 text-[var(--color-lumiere-text-muted)] text-center mt-2 hover:text-[var(--color-lumiere-text)] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

