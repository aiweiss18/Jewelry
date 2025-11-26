'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChatMessage, Product } from '@/types';
import { getProductsByIds } from '@/lib/catalog';
import ChatContainer from '@/components/Chat/ChatContainer';
import ProductModal from '@/components/Products/ProductModal';
import { useJourneyStore } from '@/stores/journeyStore';
import { X } from 'lucide-react';

const INITIAL_MESSAGE = "Welcome to Lumière. I'm your personal jeweler—here to help you find or create something meaningful.\n\nWhat brings you in today? Are you looking for something for yourself, or perhaps a gift for someone special?";

export function ChatStage() {
  const { toggleChat } = useJourneyStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        role: 'assistant',
        content: INITIAL_MESSAGE,
        timestamp: new Date(),
      }]);
    }
  }, [messages.length]);

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      role: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const apiMessages = messages.map(({ role, content }) => ({
        role,
        content,
      }));
      apiMessages.push({ role: 'user', content });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      
      let products: Product[] = [];
      if (data.productIds && data.productIds.length > 0) {
        products = getProductsByIds(data.productIds);
        setRecommendedProducts(products);
      }

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.message,
        products: products.length > 0 ? products : undefined,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[var(--color-lumiere-bg)] z-50 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="border-b border-[var(--color-lumiere-border)] px-6 py-4 flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
          Lumière Chat
        </h1>
        <button
          onClick={toggleChat}
          className="text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 flex">
        <div className="flex-1 flex flex-col">
          <ChatContainer
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onProductClick={(product) => setSelectedProduct(product)}
          />
        </div>

        {recommendedProducts.length > 0 && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            className="w-[40%] border-l border-[var(--color-lumiere-border)] bg-[var(--color-lumiere-bg)] overflow-y-auto p-6"
          >
            <h2 className="text-lg font-semibold text-[var(--color-lumiere-text)] mb-4">
              Recommended for You
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="p-4 bg-[var(--color-lumiere-surface)] rounded-lg border border-[var(--color-lumiere-border)] hover:border-[var(--color-lumiere-gold)] cursor-pointer"
                >
                  <h3 className="font-display text-lg text-[var(--color-lumiere-text)] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {product.name}
                  </h3>
                  <p className="text-[var(--color-lumiere-gold)] font-semibold">
                    ${product.price.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAskAbout={(message) => handleSendMessage(message)}
      />
    </motion.div>
  );
}

