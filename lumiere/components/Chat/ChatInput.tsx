'use client';

import { useState, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

const QUICK_ACTIONS = [
  "I'm looking for a gift",
  "Something for myself",
  "I want something custom",
];

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-[var(--color-lumiere-border)] bg-[var(--color-lumiere-bg)] p-4">
      {/* Quick action chips */}
      <div className="flex flex-wrap gap-2 mb-3">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action}
            onClick={() => onSend(action)}
            disabled={disabled}
            className="px-4 py-1.5 text-sm rounded-full border border-[var(--color-lumiere-border)] text-[var(--color-lumiere-text-muted)] hover:border-[var(--color-lumiere-gold)] hover:text-[var(--color-lumiere-gold)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="flex gap-3 items-end">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Tell me what you're looking for..."
          disabled={disabled}
          rows={1}
          className="flex-1 resize-none bg-[var(--color-lumiere-surface)] border border-[var(--color-lumiere-border)] rounded-lg px-4 py-3 text-[var(--color-lumiere-text)] placeholder:text-[var(--color-lumiere-text-subtle)] focus:outline-none focus:border-[var(--color-lumiere-gold)] disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          className="px-6 py-3 bg-[var(--color-lumiere-gold)] text-[var(--color-lumiere-bg)] font-semibold rounded-lg hover:bg-[var(--color-lumiere-gold-light)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </div>
    </div>
  );
}

