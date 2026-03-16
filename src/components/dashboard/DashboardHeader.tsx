'use client';
import { useAppStore } from '@/store/useAppStore';
import { Building2, Shield, Search, Eye, ChevronDown, Stethoscope, Wheat, Landmark, GraduationCap, Activity } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

const deptConfig: Record<string, { icon: React.ReactNode; color: string; accent: string; glowColor: string }> = {
  'Ministry of Health':      { icon: <Stethoscope size={18} />, color: 'text-indigo-400',   accent: 'bg-indigo-500/10 border-indigo-500/25',   glowColor: 'rgba(99,102,241,0.12)' },
  'Ministry of Agriculture': { icon: <Wheat size={18} />,       color: 'text-emerald-400',  accent: 'bg-emerald-500/10 border-emerald-500/25',  glowColor: 'rgba(52,211,153,0.12)' },
  'Ministry of Finance':     { icon: <Landmark size={18} />,    color: 'text-amber-400',  accent: 'bg-amber-500/10 border-amber-500/25',  glowColor: 'rgba(251,191,36,0.12)' },
  'Ministry of Education':   { icon: <GraduationCap size={18} />, color: 'text-violet-400', accent: 'bg-violet-500/10 border-violet-500/25', glowColor: 'rgba(139,92,246,0.12)' },
};

export function DashboardHeader() {
  const { department, setDepartment, role, setRole, toggleCommandPalette } = useAppStore();
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [freshness, setFreshness] = useState(0);

  const config = deptConfig[department] || deptConfig['Ministry of Health'];

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOrgMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Simulate data freshness counter
  useEffect(() => {
    const id = setInterval(() => setFreshness((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="h-14 md:h-[60px] border-b border-white/[0.04] bg-[#0b0b0f]/80 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 shrink-0 relative z-20">
      {/* Subtle dept-colored glow behind header left */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[400px] pointer-events-none transition-all duration-700"
        style={{ background: `linear-gradient(90deg, ${config.glowColor} 0%, transparent 100%)`, opacity: 0.8 }}
      />

      {/* Left: Logo + Org Switcher */}
      <div className="flex items-center gap-3 md:gap-4 relative">
        <Link href="/" className="flex items-center gap-2 mr-2 group">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-[10px] shadow-[0_0_12px_rgba(99,102,241,0.4)] group-hover:scale-110 transition-transform">
            B
          </div>
        </Link>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOrgMenuOpen(!orgMenuOpen)}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all duration-300 hover:bg-white/[0.04] ${config.accent} ${config.color}`}
          >
            <div className="shrink-0">{config.icon}</div>
            <div className="text-left hidden sm:block">
              <div className="text-sm font-semibold text-foreground leading-tight">{department.replace('Ministry of ', 'Min. ')}</div>
              <div className="text-[10px] text-white/30 leading-tight">Analytics Workspace</div>
            </div>
            <ChevronDown size={13} className={`text-white/30 transition-transform duration-200 ${orgMenuOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown */}
          {orgMenuOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-[#111118] border border-white/[0.06] rounded-[18px] shadow-[0_24px_80px_rgba(0,0,0,0.8)] overflow-hidden z-50">
              <div className="p-2 border-b border-white/[0.04]">
                <div className="px-3 py-1.5 text-[10px] font-bold text-white/25 uppercase tracking-[0.15em]">Switch Department</div>
              </div>
              <div className="p-1.5">
                {Object.entries(deptConfig).map(([dept, cfg]) => (
                  <button
                    key={dept}
                    onClick={() => { setDepartment(dept as any); setOrgMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-sm ${
                      department === dept
                        ? 'bg-white/[0.06] text-white'
                        : 'hover:bg-white/[0.03] text-white/60'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${cfg.accent} ${cfg.color} shrink-0`}>
                      {cfg.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">{dept.replace('Ministry of ', '')}</div>
                      <div className="text-[10px] text-white/25">{dept}</div>
                    </div>
                    {department === dept && (
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(34,197,94,0.8)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Freshness badge + Search + Role */}
      <div className="flex items-center gap-2 md:gap-3 relative">
        {/* Live freshness badge */}
        <div className="hidden lg:flex items-center gap-1.5 text-[11px] text-white/40 bg-[#1e1e2e]/50 border border-white/[0.04] px-2.5 py-1.5 rounded-[10px]">
          <Activity size={11} className="text-indigo-400" />
          <span>Updated <span className="tabular-nums text-white/70">{freshness}s</span> ago</span>
        </div>

        {/* Search trigger */}
        <button
          onClick={toggleCommandPalette}
          className="hidden md:flex items-center gap-2 text-[13px] text-white/30 bg-white/[0.03] px-3.5 py-2 rounded-xl hover:bg-white/[0.06] transition-colors border border-white/[0.05] hover:border-white/[0.09]"
        >
          <Search size={13} />
          <span>Search...</span>
          <kbd className="bg-white/[0.05] px-1.5 py-0.5 rounded text-[10px] ml-2 font-mono text-white/25 border border-white/[0.05]">⌘K</kbd>
        </button>
        <button onClick={toggleCommandPalette} className="md:hidden p-2 text-white/40 hover:text-white/60 transition-colors">
          <Search size={18} />
        </button>

        {/* Role Switcher */}
        <div className="flex items-center gap-2 border-l border-white/[0.06] pl-3 ml-1">
          <button
            onClick={() => setRole(role === 'Admin' ? 'Viewer' : 'Admin')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              role === 'Admin'
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25 hover:bg-indigo-500/15 shadow-[0_0_16px_rgba(99,102,241,0.15)]'
                : 'bg-white/[0.03] text-white/45 border-white/[0.06] hover:bg-white/[0.06]'
            }`}
          >
            {role === 'Admin' ? <Shield size={12} /> : <Eye size={12} />}
            <span className="hidden sm:inline">{role}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
