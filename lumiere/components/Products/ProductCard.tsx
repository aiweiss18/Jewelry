'use client';

import { motion } from 'framer-motion';
import { Product } from '@/types';
import { ProductImage } from '../UI/ProductImage';
import { Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  highlighted?: boolean;
}

export default function ProductCard({ product, onClick, highlighted = false }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`bg-[var(--color-lumiere-surface)] rounded-lg border overflow-hidden cursor-pointer transition-all relative ${
        highlighted
          ? 'border-2 border-[var(--color-lumiere-gold)] shadow-lg shadow-[var(--color-lumiere-gold)]/20 ring-2 ring-[var(--color-lumiere-gold)]/30'
          : 'border-[var(--color-lumiere-border)] hover:border-[var(--color-lumiere-gold)]'
      }`}
    >
      {highlighted && (
        <div className="absolute top-2 right-2 z-10 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium shadow-md">
          <Sparkles className="w-3 h-3" />
          <span>Lumi's Pick</span>
        </div>
      )}
      <ProductImage category={product.category} name={product.name} />
      <div className="p-4">
        <h3
          className="font-display text-lg font-semibold text-[var(--color-lumiere-text)] mb-2"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          {product.name}
        </h3>
        <p className="text-[var(--color-lumiere-text-muted)] text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            <span className="text-xs px-2 py-1 bg-[var(--color-lumiere-surface-hover)] text-[var(--color-lumiere-text-muted)] rounded">
              {product.metal}
            </span>
            {product.gemstone && (
              <span className="text-xs px-2 py-1 bg-[var(--color-lumiere-surface-hover)] text-[var(--color-lumiere-text-muted)] rounded">
                {product.gemstone}
              </span>
            )}
          </div>
          <span className="text-[var(--color-lumiere-gold)] font-semibold">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

