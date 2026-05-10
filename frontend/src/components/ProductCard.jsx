// src/components/ProductCard.jsx
import { useState } from 'react';

const BADGE_STYLES = {
  'Best Seller': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'Hot':         'bg-red-500/20   text-red-300   border-red-500/30',
  'New':         'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
};

export default function ProductCard({ product, index = 0 }) {
  const { name, price, image, description, category, badge } = product;
  const [added,    setAdded]    = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className="group relative flex flex-col rounded-[--radius-card] overflow-hidden card-glass
                 hover:border-white/10 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,.5)]
                 transition-all duration-300 ease-out"
      style={{ animationDelay: `${index * 80}ms` }}
      aria-label={`Product: ${name}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-[--color-ink-800]">
        <img
          src={imgError ? 'https://placehold.co/600x450/1e1e21/72727c?text=No+Image' : image}
          alt={`Photo of ${name}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={() => setImgError(true)}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[--color-ink-950]/40 via-transparent to-transparent" />

        {/* Category pill */}
        <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1
                         rounded-full bg-[--color-ink-950]/70 backdrop-blur-sm text-[--color-ink-200] border border-white/10">
          {category}
        </span>

        {/* Badge */}
        {badge && (
          <span className={`absolute top-3 right-3 text-[10px] font-semibold tracking-wide px-2.5 py-1
                            rounded-full border ${BADGE_STYLES[badge] ?? 'bg-white/10 text-white border-white/20'}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col gap-2 p-5 flex-1">
        <h2 className="font-display text-lg leading-snug text-white">{name}</h2>
        {description && (
          <p className="text-sm text-[--color-ink-400] leading-relaxed line-clamp-2">{description}</p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="font-display text-2xl text-[--color-brand-400]">${price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            aria-label={`Add ${name} to cart`}
            className={`text-xs font-semibold tracking-wide px-4 py-2 rounded-full transition-all duration-300 ${
              added
                ? 'bg-emerald-500 text-white scale-95'
                : 'border border-[--color-brand-400] text-[--color-brand-400] hover:bg-[--color-brand-400] hover:text-[--color-ink-950] hover:scale-105'
            }`}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
