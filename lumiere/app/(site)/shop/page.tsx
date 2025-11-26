'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { CATALOG } from '@/lib/catalog';
import { filterProducts } from '@/lib/utils';
import ProductCard from '@/components/Products/ProductCard';
import ShopChatWidget from '@/components/Shop/ShopChatWidget';
import { Product } from '@/types';
import { MessageCircle, Sparkles } from 'lucide-react';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [filters, setFilters] = useState({
    category: categoryParam || '',
    metal: '',
    priceMin: 0,
    priceMax: 0,
    style: '',
  });
  
  const [sortBy, setSortBy] = useState('recommended');
  const [recommendedProductIds, setRecommendedProductIds] = useState<string[]>([]);
  
  const filteredProducts = useMemo(() => {
    let products = filterProducts(filters);
    
    // Sort
    switch (sortBy) {
      case 'price-asc':
        products = [...products].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products = [...products].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        products = [...products].reverse();
        break;
      default:
        // 'recommended' - keep original order
        break;
    }
    
    return products;
  }, [filters, sortBy]);

  const handleProductRecommend = (productIds: string[]) => {
    setRecommendedProductIds(productIds);
  };

  const handleProductClick = (product: Product) => {
    // Navigate to product page
    window.location.href = `/shop/${product.id}`;
  };

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
                {filters.category ? `Shop ${filters.category}` : 'Shop All Pieces'}
              </h1>
              <p className="text-[var(--color-lumiere-text-muted)] mt-2">
                {filteredProducts.length} pieces
              </p>
            </div>
            {/* Lumi Help Prompt */}
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] rounded-lg">
              <Sparkles className="w-4 h-4 text-[var(--color-lumiere-gold)]" />
              <span className="text-sm text-[var(--color-lumiere-text-muted)]">
                Ask <span className="text-[var(--color-lumiere-gold)] font-medium">Lumi</span> for help
              </span>
            </div>
          </div>
        </div>
        
        {/* Sort bar */}
        <div className="flex justify-end mb-8">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text)] px-4 py-2 rounded-lg focus:outline-none focus:border-[var(--color-lumiere-gold)]"
          >
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </div>
        
        {/* Lumi's Picks Section (if recommendations exist) */}
        {recommendedProductIds.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[var(--color-lumiere-gold)]" />
              <h2 className="font-display text-xl text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
                Lumi's Picks for You
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedProductIds
                .map((id) => filteredProducts.find((p) => p.id === id))
                .filter((p): p is Product => p !== undefined)
                .map((product) => (
                  <div key={product.id} id={`product-${product.id}`}>
                    <ProductCard
                      product={product}
                      highlighted={true}
                      onClick={() => handleProductClick(product)}
                    />
                  </div>
                ))}
            </div>
            <div className="mt-6 mb-8 border-t border-[var(--color-lumiere-border)] pt-6">
              <h2 className="font-display text-xl text-[var(--color-lumiere-text)] mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                All Pieces
              </h2>
            </div>
          </div>
        )}

        {/* Product grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} id={`product-${product.id}`}>
                <ProductCard
                  product={product}
                  highlighted={recommendedProductIds.includes(product.id)}
                  onClick={() => handleProductClick(product)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-[var(--color-lumiere-text-muted)] mb-4">No pieces match your filters</p>
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={() => setFilters({ category: '', metal: '', priceMin: 0, priceMax: 0, style: '' })}
                className="text-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold-light)] transition-colors"
              >
                Clear all filters
              </button>
              <div className="flex items-center gap-2 text-sm text-[var(--color-lumiere-text-muted)]">
                <MessageCircle className="w-4 h-4" />
                <span>Or ask <span className="text-[var(--color-lumiere-gold)]">Lumi</span> for help finding what you need</span>
              </div>
            </div>
          </div>
        )}
        
      </div>

      {/* Chat Widget */}
      <ShopChatWidget
        onProductRecommend={handleProductRecommend}
        onProductClick={handleProductClick}
      />
    </div>
  );
}

