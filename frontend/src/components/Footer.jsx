// src/components/Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg text-[--color-brand-400]">MiniStore</p>
          <p className="text-xs text-[--color-ink-400] mt-0.5">Curated products · Exceptional quality</p>
        </div>

        <nav className="flex gap-6" aria-label="Footer navigation">
          {[['/', 'Home'], ['/contact', 'Contact'], ['/login', 'Login'], ['/signup', 'Sign Up']].map(([to, label]) => (
            <Link key={to} to={to} className="text-sm text-[--color-ink-400] hover:text-[--color-brand-400] transition-colors">
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-[--color-ink-400]/50">
          © {new Date().getFullYear()} MiniStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
