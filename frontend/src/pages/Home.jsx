// src/pages/Home.jsx
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ProductCard     from '../components/ProductCard.jsx';
import ProductSkeleton from '../components/ProductSkeleton.jsx';
import { useProducts } from '../hooks/useProducts.js';

const CATEGORIES = ['All', 'Electronics', 'Accessories', 'Lifestyle', 'Kitchen', 'Home'];

import { useState } from 'react';

export default function Home() {
  const { products, loading, error } = useProducts();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Mini Product Store — Curated Products</title>
        <meta name="description" content="Browse our curated selection of premium electronics, accessories, and lifestyle products." />
      </Helmet>

      <main className="mesh-bg min-h-screen">

        {/* ── Hero ────────────────────────────── */}
        <section className="pt-36 pb-24 px-6" aria-labelledby="hero-heading">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">

              <div className="fade-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                              border border-[--color-brand-400]/30 bg-[--color-brand-400]/5
                              text-[--color-brand-400] text-xs font-semibold tracking-widest uppercase mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-[--color-brand-400] animate-pulse" />
                New Collection 2025
              </div>

              <h1
                id="hero-heading"
                className="fade-up fade-up-1 font-display text-6xl md:text-8xl leading-[1.0] tracking-tight text-white mb-6"
              >
                Products<br />
                <em className="text-[--color-brand-400] not-italic">Worth</em>{' '}
                <span className="text-[--color-ink-400]">Having.</span>
              </h1>

              <p className="fade-up fade-up-2 text-lg text-[--color-ink-400] max-w-lg leading-relaxed mb-10">
                Carefully curated items that blend quality, design, and everyday value.
                No clutter — just the good stuff.
              </p>

              <div className="fade-up fade-up-3 flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="px-8 py-3.5 rounded-full bg-[--color-brand-400] text-[--color-ink-950]
                             font-semibold tracking-wide hover:bg-[--color-brand-500]
                             hover:scale-105 transition-all duration-200 shadow-[0_0_30px_rgba(200,148,74,.3)]"
                >
                  Browse Collection
                </a>
                <Link
                  to="/signup"
                  className="px-8 py-3.5 rounded-full border border-white/15 text-[--color-ink-200]
                             hover:border-[--color-brand-400]/50 hover:text-white transition-all duration-200"
                >
                  Create Account
                </Link>
              </div>
            </div>

            {/* Stats row */}
            <div className="fade-up fade-up-4 flex gap-12 mt-20 pt-8 border-t border-white/5">
              {[['6+', 'Curated Products'], ['24h', 'Fast Delivery'], ['4.9★', 'Customer Rating']].map(([val, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-white">{val}</p>
                  <p className="text-xs text-[--color-ink-400] mt-0.5 tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Products ────────────────────────── */}
        <section id="products" className="px-6 pb-24" aria-labelledby="products-heading">
          <div className="max-w-7xl mx-auto">

            {/* Section header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h2 id="products-heading" className="font-display text-4xl text-white">Our Collection</h2>
                <p className="text-sm text-[--color-ink-400] mt-1">
                  {loading ? 'Loading…' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`}
                </p>
              </div>

              {/* Category filter pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-xs font-medium px-4 py-1.5 rounded-full border transition-all duration-200 ${
                      activeCategory === cat
                        ? 'bg-[--color-brand-400] border-[--color-brand-400] text-[--color-ink-950]'
                        : 'border-white/10 text-[--color-ink-400] hover:border-[--color-brand-400]/50 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Error state */}
            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-6 py-4 text-red-400 text-sm" role="alert">
                ⚠️ {error}
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => <ProductSkeleton key={i} />)
                : filtered.length > 0
                  ? filtered.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)
                  : (
                    <div className="col-span-full text-center py-20 text-[--color-ink-400]">
                      <p className="font-display text-3xl text-white mb-2">No products found</p>
                      <p className="text-sm">Run <code className="bg-[--color-ink-800] px-1.5 py-0.5 rounded text-[--color-brand-400]">npm run seed</code> in the backend.</p>
                    </div>
                  )
              }
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
