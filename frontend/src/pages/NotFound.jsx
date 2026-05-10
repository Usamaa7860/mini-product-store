// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <>
      <Helmet><title>404 — Page Not Found</title></Helmet>
      <main className="mesh-bg min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-[10rem] leading-none text-white/5 select-none">404</p>
        <h1 className="font-display text-4xl text-white -mt-8 mb-3">Page not found</h1>
        <p className="text-[--color-ink-400] mb-8 max-w-sm">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="px-7 py-3 rounded-full bg-[--color-brand-400] text-[--color-ink-950]
                     font-semibold hover:bg-[--color-brand-500] transition-all hover:scale-105"
        >
          Back to Home
        </Link>
      </main>
    </>
  );
}
