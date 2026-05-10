// src/pages/Signup.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { authApi } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setError('');
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setLoading(true);
    try {
      const { data } = await authApi.signup({
        name: form.name, email: form.email, password: form.password,
      });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(
        err.response?.data?.message ??
        err.response?.data?.errors?.[0] ??
        'Signup failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { id: 'name',     label: 'Full Name',        type: 'text',     placeholder: 'Jane Doe',           autoComplete: 'name' },
    { id: 'email',    label: 'Email Address',     type: 'email',    placeholder: 'you@example.com',    autoComplete: 'email' },
    { id: 'password', label: 'Password',          type: 'password', placeholder: 'At least 6 chars',   autoComplete: 'new-password' },
    { id: 'confirm',  label: 'Confirm Password',  type: 'password', placeholder: 'Repeat password',    autoComplete: 'new-password' },
  ];

  return (
    <>
      <Helmet>
        <title>Sign Up — Mini Product Store</title>
        <meta name="description" content="Create your free Mini Product Store account." />
      </Helmet>

      <main className="mesh-bg min-h-screen flex items-center justify-center px-6 pt-16 pb-10">
        <div className="w-full max-w-md fade-up">
          <div className="card-glass rounded-2xl p-8 md:p-10 shadow-[--shadow-card]">

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[--color-brand-400]/10 border border-[--color-brand-400]/20
                              flex items-center justify-center text-2xl mx-auto mb-5">
                ✨
              </div>
              <h1 className="font-display text-3xl text-white">Create account</h1>
              <p className="text-sm text-[--color-ink-400] mt-1.5">Free forever · No credit card needed</p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm" role="alert">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              {fields.map(({ id, label, type, placeholder, autoComplete }) => (
                <div key={id} className="flex flex-col gap-1.5">
                  <label htmlFor={id} className="text-xs font-semibold tracking-widest uppercase text-[--color-ink-400]">
                    {label}
                  </label>
                  <input
                    id={id} name={id} type={type}
                    value={form[id]} onChange={handle}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[--color-ink-800] border border-white/8
                               text-white placeholder:text-[--color-ink-600] text-sm
                               focus:outline-none focus:border-[--color-brand-400]/60 focus:ring-1 focus:ring-[--color-brand-400]/20
                               transition-all duration-200"
                  />
                </div>
              ))}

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
                    Creating account…
                  </span>
                ) : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-[--color-ink-400] mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-[--color-brand-400] font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
