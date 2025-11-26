'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Sparkles } from 'lucide-react';
import { ChatMessage as ChatMessageType, Product } from '@/types';
import ChatContainer from '../Chat/ChatContainer';
import { getProductById } from '@/lib/utils';

interface ShopChatWidgetProps {
  onProductRecommend?: (productIds: string[]) => void;
  onProductClick?: (product: Product) => void;
}

export default function ShopChatWidget({ 
  onProductRecommend, 
  onProductClick 
}: ShopChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      role: 'assistant',
      content: "Hi! I'm Lumi, your personal jewelry shopping assistant. I can help you find the perfect piece, answer questions about our jewelry, or help you filter and compare products. What are you looking for today?",
      timestamp: new Date(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatWidgetRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = async (message: string) => {
    // Add user message
    const userMessage: ChatMessageType = {
      role: 'user',
      content: message,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Build conversation history
      const conversationHistory = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: conversationHistory,
          context: 'shop', // Indicate this is from the shop page
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from Lumi');
      }

      const data = await response.json();
      
      // Get products if recommended
      let recommendedProducts: Product[] = [];
      if (data.productIds && data.productIds.length > 0) {
        recommendedProducts = data.productIds
          .map((id: string) => getProductById(id))
          .filter((p: Product | undefined): p is Product => p !== undefined);
        
        // Notify parent component about recommendations
        if (onProductRecommend) {
          onProductRecommend(data.productIds);
        }
      }

      // Add assistant response
      const assistantMessage: ChatMessageType = {
        role: 'assistant',
        content: data.message,
        products: recommendedProducts.length > 0 ? recommendedProducts : undefined,
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: ChatMessageType = {
        role: 'assistant',
        content: "I'm sorry, I'm having trouble right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductClick = (product: Product) => {
    if (onProductClick) {
      onProductClick(product);
    }
    // Scroll to product in grid
    const element = document.getElementById(`product-${product.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Highlight briefly
      element.classList.add('ring-2', 'ring-[var(--color-lumiere-gold)]');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-[var(--color-lumiere-gold)]');
      }, 2000);
    }
  };

  // Close on outside click (only on mobile/tablet for better UX)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        chatWidgetRef.current &&
        !chatWidgetRef.current.contains(event.target as Node) &&
        isOpen
      ) {
        // Only auto-close on mobile devices
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          setIsOpen(false);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-void)] shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center group"
            aria-label="Chat with Lumi"
          >
            <MessageCircle className="w-7 h-7" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--color-lumiere-void)] rounded-full flex items-center justify-center">
              <Sparkles className="w-2.5 h-2.5 text-[var(--color-lumiere-gold)]" />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatWidgetRef}
            data-chat-widget
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] max-w-[400px] h-[600px] max-h-[80vh] bg-[var(--color-lumiere-bg)] border border-[var(--color-lumiere-border)] rounded-lg shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[var(--color-lumiere-surface)] border-b border-[var(--color-lumiere-border)] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[var(--color-lumiere-gold)] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[var(--color-lumiere-void)]" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--color-lumiere-text)]" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Chat with Lumi
                  </h3>
                  <p className="text-xs text-[var(--color-lumiere-text-muted)]">
                    Your AI jewelry assistant
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-[var(--color-lumiere-text-muted)] hover:text-[var(--color-lumiere-text)] hover:bg-[var(--color-lumiere-surface-hover)] rounded transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Container */}
            <div className="flex-1 overflow-hidden">
              <ChatContainer
                messages={messages}
                isLoading={isLoading}
                onSendMessage={handleSendMessage}
                onProductClick={handleProductClick}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

