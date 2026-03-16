'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, Sparkles, Users } from 'lucide-react';

const features = [
  { icon: BarChart3, label: '100K+ records, <50ms render' },
  { icon: Sparkles, label: 'Gemini AI with streaming' },
  { icon: Users, label: '4 ministry tenants' },
];

export function CTASection() {
  return (
    <section className="py-32 px-4 relative overflow-hidden bg-[#07070d]">
      {/* Glows */}
      <div className="absolute inset-0 flex items-center justify-center -z-10">
        <div className="w-[700px] h-[700px] rounded-full bg-violet-600/[0.04] blur-[150px]" />
        <div className="w-[500px] h-[500px] rounded-full bg-indigo-600/[0.04] blur-[120px] absolute left-0" />
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/[0.06] text-xs font-semibold text-indigo-300 mb-8 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          Ready to Explore
        </div>

        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
          See what the numbers{' '}
          <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400">
            are really telling you
          </span>
        </h2>
        <p className="text-lg text-white/45 max-w-xl mx-auto mb-10 leading-relaxed">
          Jump into the dashboard, pick a ministry, and let our AI break down the data into insights you can actually use.
        </p>

        {/* Feature chips */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {features.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 px-4 py-2 bg-white/[0.02] border border-white/[0.06] rounded-full text-sm text-white/50">
              <Icon size={14} className="text-indigo-400" />
              {label}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-white text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(99,102,241,0.4)] overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)' }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            Get Started — It&apos;s Free
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium text-white/60 text-base border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] hover:text-white/80 transition-all duration-300"
          >
            Sign In
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
