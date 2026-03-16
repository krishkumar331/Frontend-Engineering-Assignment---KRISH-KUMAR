'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, BarChart3 } from 'lucide-react';

const COUNTERS = [
  { value: 100000, label: 'Records', suffix: '+', colored: false },
  { value: 28,     label: 'States',  suffix: '',  colored: false },
  { value: 4,      label: 'Ministries', suffix: '', colored: false },
  { value: 99,     label: 'Uptime',  suffix: '%', colored: false },
];

function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const ref = useRef(false);
  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.floor(eased * target));
      if (t < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    const id = setTimeout(() => requestAnimationFrame(tick), 400);
    return () => clearTimeout(id);
  }, [target, duration]);
  return count;
}

function Counter({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const c = useCountUp(value);
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-2xl font-bold text-white tracking-tight tabular-nums">
        {c >= 1000 ? `${(c / 1000).toFixed(0)}K` : c}{suffix}
      </span>
      <span className="text-xs text-white/35 uppercase tracking-widest font-medium">{label}</span>
    </div>
  );
}

const TERMINAL_LINES = [
  { text: '> Connecting to data.gov.in...', color: 'text-white/50', delay: 0 },
  { text: '✓ Loaded 100,000 records', color: 'text-green-400', delay: 600 },
  { text: '> Running Gemini inference on active filters...', color: 'text-white/50', delay: 1200 },
  { text: '✦ AI  Healthcare spending ↑12% in rural districts', color: 'text-indigo-300', delay: 2000 },
];

function TerminalCard() {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    TERMINAL_LINES.forEach((l, i) => {
      const t = setTimeout(() => setVisible(i + 1), l.delay + 800);
      return () => clearTimeout(t);
    });
  }, []);

  return (
    <div className="relative bg-[#0d0d14] border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.05] bg-white/[0.02]">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <span className="ml-2 text-[11px] text-white/25 font-mono">bharat-insight ~ stream</span>
        <span className="ml-auto flex items-center gap-1.5 text-[10px] text-green-400/80 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          LIVE
        </span>
      </div>
      {/* Content */}
      <div className="p-4 font-mono text-[12px] space-y-2 min-h-[120px]">
        {TERMINAL_LINES.slice(0, visible).map((line, i) => (
          <div key={i} className={`${line.color} leading-relaxed`}>
            {line.text}
          </div>
        ))}
        {visible < TERMINAL_LINES.length && (
          <span className="inline-block w-1.5 h-3.5 bg-indigo-400 align-bottom animate-pulse" />
        )}
      </div>
    </div>
  );
}

function ChartCard() {
  const bars = [55, 72, 48, 88, 65, 91, 70];
  return (
    <div className="relative bg-[#0d0d14] border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.05] bg-white/[0.02]">
        <span className="text-[11px] text-white/50 font-medium">Spending by Sector</span>
        <span className="text-[10px] text-white/25 font-mono">FY 2024</span>
      </div>
      <div className="p-4 flex items-end gap-2 h-[90px]">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm transition-all duration-700" style={{
            height: `${h}%`,
            background: `linear-gradient(to top, rgba(99,102,241,${0.4 + i * 0.07}), rgba(139,92,246,${0.3 + i * 0.05}))`,
          }} />
        ))}
      </div>
      <div className="flex items-center justify-between px-4 pb-3">
        <div className="flex gap-2 flex-wrap">
          {['Health','Agri','Edu','Infra','Sanit'].map((l,i) => (
            <span key={l} className="text-[9px] text-white/25 font-mono">{l}</span>
          ))}
        </div>
        <span className="text-[9px] text-indigo-400/60 font-mono">Across 28 States</span>
      </div>
    </div>
  );
}

const BADGES = [
  { icon: Zap, text: '< 50ms render' },
  { icon: Shield, text: 'Role-based access' },
  { icon: BarChart3, text: '100K rows live' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-4">

      {/* ─── Animated mesh gradient background ─── */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        {/* Dark base */}
        <div className="absolute inset-0 bg-[#07070d]" />

        {/* Animated blobs */}
        <div className="absolute w-[700px] h-[700px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)',
            top: '-15%', left: '-10%',
            animation: 'mesh-1 12s ease-in-out infinite',
          }}
        />
        <div className="absolute w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)',
            top: '10%', right: '-10%',
            animation: 'mesh-2 15s ease-in-out infinite',
          }}
        />
        <div className="absolute w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
            bottom: '-10%', left: '30%',
            animation: 'mesh-3 18s ease-in-out infinite',
          }}
        />
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(167,139,250,0.4) 0%, transparent 70%)',
            top: '40%', left: '50%',
            animation: 'mesh-1 20s ease-in-out infinite reverse',
          }}
        />

        {/* Dot grid overlay */}
        <div className="absolute inset-0 opacity-[0.035]" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />

        {/* Vignette for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,#07070d_100%)]" />
      </div>

      {/* ─── Badge ─── */}
      <div
        className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-indigo-300 mb-8
          border border-indigo-500/20 bg-indigo-500/[0.06] backdrop-blur-sm"
        style={{ animation: 'float-up 0.6s ease-out forwards' }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
        Built for Indian government data
      </div>

      {/* ─── Headline ─── */}
      <div className="text-center max-w-4xl mx-auto mb-6" style={{ animation: 'float-up 0.7s ease-out 0.1s both' }}>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-[1.05] text-balance">
          <span className="text-white">Make sense of</span>
          <br />
          <span className="gradient-violet">India&apos;s Numbers</span>
        </h1>
      </div>

      {/* ─── Subheading ─── */}
      <p
        className="text-lg text-white/45 max-w-xl text-center leading-relaxed mb-10"
        style={{ animation: 'float-up 0.7s ease-out 0.2s both' }}
      >
        Browse 100,000+ government records across health, agriculture, education
        &amp; more. Let AI explain the trends in real-time.
      </p>

      {/* ─── CTAs ─── */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-12" style={{ animation: 'float-up 0.7s ease-out 0.3s both' }}>
        <Link
          href="/dashboard"
          className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-white text-sm overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(99,102,241,0.45)]"
          style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)' }}
        >
          <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          Try the Dashboard
          <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <a
          href="#features"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-medium text-white/55 text-sm border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:text-white/80 transition-all duration-300"
        >
          See How It Works
        </a>
      </div>

      {/* ─── Stat counters ─── */}
      <div
        className="flex items-center gap-6 sm:gap-10 mb-14 divide-x divide-white/[0.06]"
        style={{ animation: 'float-up 0.7s ease-out 0.4s both' }}
      >
        {COUNTERS.map((c, i) => (
          <div key={c.label} className={i > 0 ? 'pl-6 sm:pl-10' : ''}>
            <Counter value={c.value} label={c.label} suffix={c.suffix} />
          </div>
        ))}
      </div>

      {/* ─── Preview cards ─── */}
      <div
        className="w-full max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-4"
        style={{ animation: 'float-up 0.8s ease-out 0.5s both' }}
      >
        <TerminalCard />
        <ChartCard />
      </div>

      {/* ─── Trust badges ─── */}
      <div
        className="flex flex-wrap items-center justify-center gap-3 mt-10"
        style={{ animation: 'float-up 0.7s ease-out 0.6s both' }}
      >
        {BADGES.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-1.5 text-[11px] text-white/30 font-medium">
            <Icon size={11} className="text-indigo-400" />
            {text}
          </div>
        ))}
      </div>
    </section>
  );
}
