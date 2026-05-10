// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };

  const navClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-[--color-brand-400]'
        : 'text-[--color-ink-200] hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[--color-ink-950]/90 backdrop-blur-xl border-b border-white/5 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-[--color-brand-400] flex items-center justify-center text-[--color-ink-950] font-bold text-sm group-hover:scale-105 transition-transform">
            M
          </span>
          <span className="font-display text-xl tracking-wide">MiniStore</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          <NavLink to="/"        className={navClass}>Home</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-[--color-ink-400]">
                Hi, <span className="text-[--color-brand-400] font-medium">{user.name.split(' ')[0]}</span>
              </span>
              <button
                onClick={handleLogout}
                className="text-sm px-4 py-1.5 rounded-full border border-[--color-ink-600] text-[--color-ink-200] hover:border-red-500/60 hover:text-red-400 transition-all duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="text-sm px-4 py-1.5 rounded-full border border-[--color-ink-600] text-[--color-ink-200] hover:border-[--color-brand-400] hover:text-white transition-all duration-200"
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className="text-sm px-5 py-1.5 rounded-full bg-[--color-brand-400] text-[--color-ink-950] font-semibold hover:bg-[--color-brand-500] transition-all duration-200 hover:scale-105"
              >
                Sign Up
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-[--color-ink-200]"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1">
            <span className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 bg-current transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden card-glass border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          <NavLink to="/"        className={navClass} onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/contact" className={navClass} onClick={() => setMenuOpen(false)}>Contact</NavLink>
          <hr className="border-white/10" />
          {user ? (
            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="text-sm text-red-400 text-left">
              Logout
            </button>
          ) : (
            <div className="flex gap-3">
              <NavLink to="/login"  className="text-sm px-4 py-1.5 rounded-full border border-[--color-ink-600] text-[--color-ink-200]" onClick={() => setMenuOpen(false)}>Login</NavLink>
              <NavLink to="/signup" className="text-sm px-4 py-1.5 rounded-full bg-[--color-brand-400] text-[--color-ink-950] font-semibold" onClick={() => setMenuOpen(false)}>Sign Up</NavLink>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
