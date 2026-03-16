'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Search, Home, LayoutDashboard, Building2, Shield, Eye, Sparkles, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Action {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  group: string;
  onSelect: () => void;
}

export function CommandPalette() {
  const { isCommandPaletteOpen, setCommandPaletteOpen, setDepartment, setRole, department, role } = useAppStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Open / Close via Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        e.preventDefault();
        setCommandPaletteOpen(false);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  // Auto-focus on open
  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  const actions: Action[] = [
    { id: 'home', title: 'Go to Home', subtitle: 'Landing page', icon: <Home size={16} />, group: 'Navigation', onSelect: () => router.push('/') },
    { id: 'dashboard', title: 'Go to Dashboard', subtitle: 'Analytics workspace', icon: <LayoutDashboard size={16} />, group: 'Navigation', onSelect: () => router.push('/dashboard') },
    { id: 'dept-health', title: 'Ministry of Health', subtitle: 'Healthcare data', icon: <Building2 size={16} />, group: 'Departments', onSelect: () => setDepartment('Ministry of Health') },
    { id: 'dept-agri', title: 'Ministry of Agriculture', subtitle: 'Agriculture data', icon: <Building2 size={16} />, group: 'Departments', onSelect: () => setDepartment('Ministry of Agriculture') },
    { id: 'dept-fin', title: 'Ministry of Finance', subtitle: 'Financial data', icon: <Building2 size={16} />, group: 'Departments', onSelect: () => setDepartment('Ministry of Finance') },
    { id: 'dept-edu', title: 'Ministry of Education', subtitle: 'Education data', icon: <Building2 size={16} />, group: 'Departments', onSelect: () => setDepartment('Ministry of Education') },
    { id: 'role-admin', title: 'Switch to Admin', subtitle: 'Edit and delete access', icon: <Shield size={16} />, group: 'Roles', onSelect: () => setRole('Admin') },
    { id: 'role-viewer', title: 'Switch to Viewer', subtitle: 'Read-only access', icon: <Eye size={16} />, group: 'Roles', onSelect: () => setRole('Viewer') },
  ];

  const filteredActions = actions.filter((a) =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    (a.subtitle && a.subtitle.toLowerCase().includes(query.toLowerCase()))
  );

  // Group filtered actions
  const groups = filteredActions.reduce<Record<string, Action[]>>((acc, action) => {
    if (!acc[action.group]) acc[action.group] = [];
    acc[action.group].push(action);
    return acc;
  }, {});

  const flatFiltered = filteredActions;

  const handleSelect = useCallback((action: Action) => {
    action.onSelect();
    setCommandPaletteOpen(false);
    setQuery('');
  }, [setCommandPaletteOpen]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, flatFiltered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && flatFiltered[selectedIndex]) {
      e.preventDefault();
      handleSelect(flatFiltered[selectedIndex]);
    }
  };

  // Reset selection on query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!isCommandPaletteOpen) return null;

  let globalIndex = -1;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[18vh] px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={() => setCommandPaletteOpen(false)} 
      />
      
      {/* Panel */}
      <div 
        className="relative w-full max-w-xl bg-[#0c0c0c] border border-white/[0.08] rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden"
        onKeyDown={handleKeyDown}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 px-5 border-b border-white/[0.06] h-14">
          <Search className="w-4 h-4 text-white/30 shrink-0" />
          <input
            ref={inputRef}
            autoFocus
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/30 h-full text-[15px]"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            onClick={() => setCommandPaletteOpen(false)}
            className="text-white/20 hover:text-white/50 transition-colors"
          >
            <kbd className="inline-flex items-center gap-1 bg-white/[0.06] px-1.5 py-0.5 rounded text-[10px] font-mono text-white/40 border border-white/[0.06]">
              ESC
            </kbd>
          </button>
        </div>
        
        {/* Results */}
        <div className="max-h-[50vh] overflow-y-auto py-2 custom-scrollbar">
          {flatFiltered.length === 0 ? (
            <div className="py-16 text-center">
              <Search className="w-8 h-8 text-white/10 mx-auto mb-3" />
              <p className="text-sm text-white/30">No results for &quot;{query}&quot;</p>
            </div>
          ) : (
            Object.entries(groups).map(([groupName, groupActions]) => (
              <div key={groupName}>
                <div className="px-5 py-2 text-[10px] font-semibold text-white/25 tracking-[0.12em] uppercase">
                  {groupName}
                </div>
                {groupActions.map((action) => {
                  globalIndex++;
                  const isSelected = globalIndex === selectedIndex;
                  const isActive = 
                    (action.id.startsWith('dept-') && department.includes(action.title)) ||
                    (action.id === 'role-admin' && role === 'Admin') ||
                    (action.id === 'role-viewer' && role === 'Viewer');
                  const currentIdx = globalIndex;
                  
                  return (
                    <button
                      key={action.id}
                      onClick={() => handleSelect(action)}
                      onMouseEnter={() => setSelectedIndex(currentIdx)}
                      className={`flex items-center gap-3 w-full px-5 py-2.5 text-left transition-all duration-100 text-sm ${
                        isSelected 
                          ? 'bg-white/[0.06]' 
                          : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected ? 'bg-white/[0.08] text-white/80' : 'bg-white/[0.04] text-white/40'
                      }`}>
                        {action.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-medium truncate ${isSelected ? 'text-white' : 'text-white/70'}`}>{action.title}</div>
                        {action.subtitle && <div className="text-[11px] text-white/25 truncate">{action.subtitle}</div>}
                      </div>
                      {isActive && (
                        <span className="text-[9px] bg-green-500/15 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20 font-medium uppercase tracking-wider shrink-0">
                          Active
                        </span>
                      )}
                      {isSelected && (
                        <kbd className="text-[10px] text-white/20 font-mono shrink-0">↵</kbd>
                      )}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-white/[0.06] bg-white/[0.02]">
          <div className="flex gap-3 text-[10px] text-white/20">
            <span className="flex items-center gap-1"><kbd className="bg-white/[0.06] px-1 py-0.5 rounded font-mono text-white/30">↑↓</kbd> Navigate</span>
            <span className="flex items-center gap-1"><kbd className="bg-white/[0.06] px-1 py-0.5 rounded font-mono text-white/30">↵</kbd> Select</span>
            <span className="flex items-center gap-1"><kbd className="bg-white/[0.06] px-1 py-0.5 rounded font-mono text-white/30">Esc</kbd> Close</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-white/15">
            <Sparkles size={10} />
            <span>Bharat-Insight</span>
          </div>
        </div>
      </div>
    </div>
  );
}
