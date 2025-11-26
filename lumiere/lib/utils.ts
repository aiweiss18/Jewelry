import { CATALOG, Product } from './catalog';

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function classNames(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
}

// Get product by ID from catalog
export function getProductById(id: string): Product | undefined {
  return CATALOG.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return CATALOG.filter(p => p.category === category);
}

export function filterProducts(filters: {
  category?: string;
  metal?: string;
  priceMin?: number;
  priceMax?: number;
  style?: string;
}): Product[] {
  return CATALOG.filter(product => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.metal && !product.metal.toLowerCase().includes(filters.metal.toLowerCase())) return false;
    if (filters.priceMin && product.price < filters.priceMin) return false;
    if (filters.priceMax && product.price > filters.priceMax) return false;
    if (filters.style && !product.style.includes(filters.style)) return false;
    return true;
  });
}

// Calculate price with customizations
export function calculateCustomizedPrice(product: Product, customizations: Record<string, any>): number {
  let price = product.price;
  
  // Add pricing logic for customizations if needed
  // For now, just return base price
  return price;
}

