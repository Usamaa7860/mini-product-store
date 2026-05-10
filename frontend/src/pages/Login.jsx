// src/pages/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { authApi } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const [form,     setForm]    = useState({ email: '', password: '' });
  const [error,    setError]   = useState('');
  const [loading,  setLoading] = useState(false);

  const handle = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authApi.login(form);
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ??
        err.response?.data?.errors?.[0] ??
        'Login failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login — Mini Product Store</title>
        <meta name="description" content="Sign in to your Mini Product Store account." />
      </Helmet>

      <main className="mesh-bg min-h-screen flex items-center justify-center px-6 pt-16">
        <div className="w-full max-w-md fade-up">

          {/* Card */}
          <div className="card-glass rounded-2xl p-8 md:p-10 shadow-[--shadow-card]">

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[--color-brand-400]/10 border border-[--color-brand-400]/20
                              flex items-center justify-center text-2xl mx-auto mb-5">
                🔐
              </div>
              <h1 className="font-display text-3xl text-white">Welcome back</h1>
              <p className="text-sm text-[--color-ink-400] mt-1.5">Sign in to continue shopping</p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm" role="alert">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={submit} noValidate className="flex flex-col gap-5">

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold tracking-widest uppercase text-[--color-ink-400]">
                  Email
                </label>
                <input
                  id="email" name="email" type="email"
                  value={form.email} onChange={handle}
                  placeholder="you@example.com"
                  required autoComplete="email"
                  className="w-full px-4 py-3 rounded-xl bg-[--color-ink-800] border border-white/8
                             text-white placeholder:text-[--color-ink-600] text-sm
                             focus:outline-none focus:border-[--color-brand-400]/60 focus:ring-1 focus:ring-[--color-brand-400]/20
                             transition-all duration-200"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-xs font-semibold tracking-widest uppercase text-[--color-ink-400]">
                  Password
                </label>
                <input
                  id="password" name="password" type="password"
                  value={form.password} onChange={handle}
                  placeholder="Enter your password"
                  required autoComplete="current-password"
                  className="w-full px-4 py-3 rounded-xl bg-[--color-ink-800] border border-white/8
                             text-white placeholder:text-[--color-ink-600] text-sm
                             focus:outline-none focus:border-[--color-brand-400]/60 focus:ring-1 focus:ring-[--color-brand-400]/20
                             transition-all duration-200"
                />
              </div>

              <button
                type="submit" disabled={loading}
                className="mt-2 w-full py-3.5 rounded-xl bg-[--color-brand-400] text-[--color-ink-950]
                           font-semibold tracking-wide hover:bg-[--color-brand-500] transition-all duration-200
                           disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95
                           shadow-[0_0_20px_rgba(200,148,74,.25)]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Signing in…
                  </span>
                ) : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-sm text-[--color-ink-400] mt-6">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[--color-brand-400] font-medium hover:underline">
                Create one free
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
