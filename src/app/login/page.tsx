'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Sparkles, ArrowLeft, Loader2, Shield } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    try {
      // Dynamically import supabase only when needed
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );
      const { error: sbError } = await supabase.auth.signInWithPassword({ email, password });
      if (sbError) { setError(sbError.message); }
      else { window.location.href = '/dashboard'; }
    } catch {
      setError('Authentication service unavailable. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    setInfo('Demo mode: Supabase auth skipped. Redirecting to dashboard...');
    setTimeout(() => { window.location.href = '/dashboard'; }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 -z-10 bg-[#07070d]">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-violet-600/[0.04] blur-[130px] -top-40 -left-40" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-indigo-600/[0.04] blur-[120px] bottom-0 -right-40" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }} />
      </div>

      {/* Back link */}
      <Link href="/" className="absolute top-6 left-6 flex items-center gap-2 text-white/30 hover:text-white/60 transition-colors text-sm">
        <ArrowLeft size={15} />
        Back to Home
      </Link>

      {/* Card */}
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(99,102,241,0.4)]">
            <Sparkles size={22} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Welcome back</h1>
          <p className="text-white/40 text-sm mt-1">Sign in to your Bharat-Insight workspace</p>
        </div>

        <div className="bg-[#0b0b0f] border border-white/[0.06] rounded-[24px] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.8)]">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white/45 uppercase tracking-wider">Email</label>
              <input
                type="email"
                placeholder="you@ministry.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1e1e2e]/30 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-inner"
              />
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-white/45 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#1e1e2e]/30 border border-white/[0.08] rounded-xl px-4 py-3 pr-11 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error / Info */}
            {error && (
              <div className="text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 leading-relaxed">{error}</div>
            )}
            {info && (
              <div className="text-green-400 text-xs bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">{info}</div>
            )}

            {/* Sign In */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:hover:scale-100 disabled:opacity-50 shadow-[0_4px_12px_rgba(99,102,241,0.2)]"
              style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)' }}
            >
              {loading ? <Loader2 size={16} className="animate-spin" /> : null}
              Sign In
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-white/[0.06]" />
              <span className="text-white/20 text-xs">or</span>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* Demo access */}
            <button
              type="button"
              onClick={handleDemo}
              className="w-full py-3 rounded-xl font-semibold text-white/60 text-sm flex items-center justify-center gap-2 bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] hover:text-white/80 transition-all"
            >
              <Shield size={14} />
              Continue as Demo (Viewer)
            </button>
          </form>

          <p className="text-center text-xs text-white/25 mt-6">
            No account yet?{' '}
            <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
              Create one free
            </Link>
          </p>
        </div>

        <p className="text-center text-[11px] text-white/20 mt-6">
          Protected by Supabase Auth · Data stays in India 🇮🇳
        </p>
      </div>
    </div>
  );
}
