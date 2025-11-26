export interface Product {
  id: string;
  name: string;
  category: 'ring' | 'necklace' | 'earrings' | 'bracelet';
  subcategory?: string;
  metal: string;
  gemstone?: string;
  gemstoneDetails?: string;
  price: number;
  priceRange?: { min: number; max: number };
  description: string;
  story: string;
  occasion: string[];
  style: string[];
  customizable: boolean;
  customOptions?: string[];
  craftTime: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
  products?: Product[];
  timestamp?: Date;
}

