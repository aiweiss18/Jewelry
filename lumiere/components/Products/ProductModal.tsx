'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/types';
import { ProductImage } from '../UI/ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAskAbout: (message: string) => void;
}

export default function ProductModal({ product, onClose, onAskAbout }: ProductModalProps) {
  if (!product) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAskAbout = () => {
    onAskAbout(`Tell me more about the ${product.name}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[var(--color-lumiere-surface)] rounded-lg border border-[var(--color-lumiere-border)] max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Image */}
                <div>
                  <ProductImage category={product.category} name={product.name} />
                </div>

                {/* Details */}
                <div>
                  <button
                    onClick={onClose}
                    className="float-right text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] mb-4"
                  >
                    ✕
                  </button>
                  
                  <h2
                    className="font-display text-3xl font-semibold text-[var(--color-lumiere-text)] mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {product.name}
                  </h2>
                  
                  <p className="text-2xl text-[var(--color-lumiere-gold)] font-semibold mb-4">
                    {formatPrice(product.price)}
                  </p>

                  <div className="flex gap-2 mb-4 flex-wrap">
                    <span className="text-sm px-3 py-1 bg-[var(--color-lumiere-surface-hover)] text-[var(--color-lumiere-text-muted)] rounded">
                      {product.metal}
                    </span>
                    {product.gemstone && (
                      <span className="text-sm px-3 py-1 bg-[var(--color-lumiere-surface-hover)] text-[var(--color-lumiere-text-muted)] rounded">
                        {product.gemstone}
                      </span>
                    )}
                    {product.customizable && (
                      <span className="text-sm px-3 py-1 bg-[var(--color-lumiere-gold)]/20 text-[var(--color-lumiere-gold)] rounded border border-[var(--color-lumiere-gold)]/30">
                        Customizable
                      </span>
                    )}
                  </div>

                  <p className="text-[var(--color-lumiere-text)] mb-4">
                    {product.description}
                  </p>

                  <p className="text-[var(--color-lumiere-text-muted)] italic mb-6">
                    {product.story}
                  </p>

                  {product.customizable && product.customOptions && (
                    <div className="mb-6">
                      <h3 className="text-[var(--color-lumiere-text)] font-semibold mb-2">
                        Customization Options:
                      </h3>
                      <ul className="list-disc list-inside text-[var(--color-lumiere-text-muted)] space-y-1">
                        {product.customOptions.map((option, idx) => (
                          <li key={idx}>{option}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="text-sm text-[var(--color-lumiere-text-muted)] mb-6">
                    <p>Craft time: {product.craftTime}</p>
                  </div>

                  <button
                    onClick={handleAskAbout}
                    className="w-full px-6 py-3 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-bg)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors"
                  >
                    Ask About This Piece
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

