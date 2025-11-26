'use client';

import { motion } from 'framer-motion';
import { ChatMessage as ChatMessageType, Product } from '@/types';
import ProductGrid from '../Products/ProductGrid';

interface ChatMessageProps {
  message: ChatMessageType;
  onProductClick?: (product: Product) => void;
}

export default function ChatMessage({ message, onProductClick }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isAssistant ? 'justify-start' : 'justify-end'} mb-6`}
    >
      <div className={`max-w-[75%] ${isAssistant ? 'ml-0' : 'mr-0'}`}>
        {isAssistant && (
          <div className="text-xs text-[var(--color-lumiere-text-muted)] mb-1 ml-4">
            Lumi
          </div>
        )}
        <div
          className={`rounded-lg px-4 py-3 ${
            isAssistant
              ? 'bg-[var(--color-lumiere-surface)] border-l-2 border-[var(--color-lumiere-gold)]'
              : 'bg-[var(--color-lumiere-surface-hover)]'
          }`}
        >
          <p
            className={`text-[var(--color-lumiere-text)] ${
              isAssistant ? 'font-display' : ''
            }`}
            style={isAssistant ? { fontFamily: 'Playfair Display, serif' } : {}}
          >
            {message.content}
          </p>
        </div>
        {message.products && message.products.length > 0 && (
          <div className="mt-4">
            <ProductGrid products={message.products} onProductClick={onProductClick} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

