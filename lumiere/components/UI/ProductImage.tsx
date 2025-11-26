export function ProductImage({ category, name }: { category: string; name: string }) {
  // Create a gradient based on category - richer, more golden tones
  const gradients = {
    ring: 'from-amber-900/60 via-amber-800/50 to-yellow-700/40',
    necklace: 'from-slate-800/60 via-amber-800/50 to-amber-700/40',
    earrings: 'from-rose-900/60 via-amber-800/50 to-amber-600/40',
    bracelet: 'from-yellow-900/60 via-amber-800/50 to-amber-500/40',
  };

  const gradient = gradients[category as keyof typeof gradients] || gradients.ring;

  return (
    <div className={`w-full h-full aspect-square bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center border-2 border-[var(--color-lumiere-border)] shadow-2xl overflow-hidden relative`}>
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_20%,rgba(0,0,0,0.1)_100%)]" />
      
      {/* Product name */}
      <span 
        className="text-[var(--color-lumiere-gold-light)]/90 font-display text-xl md:text-2xl text-center px-6 relative z-10 font-medium"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        {name}
      </span>
    </div>
  );
}

