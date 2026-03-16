'use client';

import { useMemo, useRef } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useVirtualizer } from '@tanstack/react-virtual';
import { generateGovData } from '@/lib/mockData';
import { useAppStore } from '@/store/useAppStore';
import { Search, Filter, Trash2, Edit, Database, ArrowUpDown, MoreHorizontal } from 'lucide-react';
import { Skeleton } from '../ui/Skeleton';

const categoryConfig: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Healthcare:     { bg: 'bg-blue-500/10',   text: 'text-blue-400',   border: 'border-blue-500/20',   dot: 'bg-blue-400' },
  Agriculture:    { bg: 'bg-green-500/10',  text: 'text-green-400',  border: 'border-green-500/20',  dot: 'bg-green-400' },
  Education:      { bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/20', dot: 'bg-violet-400' },
  Infrastructure: { bg: 'bg-amber-500/10',  text: 'text-amber-400',  border: 'border-amber-500/20',  dot: 'bg-amber-400' },
  Sanitation:     { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/20', dot: 'bg-indigo-400' },
};

const statusConfig: Record<string, { bg: string; text: string; border: string; icon: string }> = {
  Active:    { bg: 'bg-green-500/10',  text: 'text-green-400',  border: 'border-green-500/20',  icon: '●' },
  Completed: { bg: 'bg-blue-500/10',   text: 'text-blue-400',   border: 'border-blue-500/20',   icon: '✓' },
  Pending:   { bg: 'bg-amber-500/10',  text: 'text-amber-400',  border: 'border-amber-500/20',  icon: '⏳' },
};

export function DataGrid() {
  const { department, role, searchQuery, setSearchQuery, categoryFilter, setCategoryFilter } = useAppStore();
  const parentRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data = [], isLoading } = useQuery({
    queryKey: ['govData'],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return generateGovData(100000);
    },
    staleTime: Infinity,
  });

  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        row.state.toLowerCase().includes(q) ||
        row.district.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q);
      const matchCategory = categoryFilter === 'All' || row.category === categoryFilter;
      const matchDept =
        department === 'Ministry of Health' ? row.category === 'Healthcare' :
        department === 'Ministry of Agriculture' ? row.category === 'Agriculture' :
        department === 'Ministry of Education' ? row.category === 'Education' :
        true;
      return matchSearch && matchCategory && matchDept;
    });
  }, [data, searchQuery, categoryFilter, department]);

  const rowVirtualizer = useVirtualizer({
    count: filteredData.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,
    overscan: 25,
  });

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    queryClient.setQueryData(['govData'], (oldData: any[]) => {
      if (!oldData) return [];
      return oldData.filter((row) => row.id !== id);
    });
  };

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col gap-3">
        <div className="flex gap-3 mb-2">
          <Skeleton className="h-10 w-64 rounded-xl" />
          <Skeleton className="h-10 w-36 rounded-xl" />
          <Skeleton className="h-10 w-24 rounded-xl ml-auto" />
        </div>
        <div className="flex-1 space-y-1.5">
          {Array.from({ length: 18 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-lg" style={{ opacity: 1 - i * 0.04 }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#0d0d14] border border-white/[0.04] rounded-2xl overflow-hidden relative shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 p-3 lg:p-4 border-b border-white/[0.04] shrink-0 bg-white/[0.01]">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
          <input
            type="text"
            placeholder="Search state, district, or ID..."
            className="w-full bg-[#0b0b0f] border border-white/[0.06] rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all placeholder:text-white/20 text-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-[#0b0b0f] border border-white/[0.06] rounded-xl px-3 py-2.5">
            <Filter className="text-white/25 w-3.5 h-3.5" />
            <select
              className="bg-transparent text-sm focus:outline-none appearance-none cursor-pointer text-white/60"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option className="bg-[#0b0b0f]" value="All">All Categories</option>
              <option className="bg-[#0b0b0f]" value="Healthcare">Healthcare</option>
              <option className="bg-[#0b0b0f]" value="Education">Education</option>
              <option className="bg-[#0b0b0f]" value="Agriculture">Agriculture</option>
              <option className="bg-[#0b0b0f]" value="Infrastructure">Infrastructure</option>
              <option className="bg-[#0b0b0f]" value="Sanitation">Sanitation</option>
            </select>
          </div>
        </div>
        {/* Row count */}
        <div className="ml-auto flex items-center gap-2 bg-indigo-500/[0.08] border border-indigo-500/20 px-3 py-1.5 rounded-xl shrink-0">
          <Database size={12} className="text-indigo-400" />
          <div className="text-xs">
            <span className="font-semibold text-indigo-300 tabular-nums">{filteredData.length.toLocaleString()}</span>
            <span className="text-indigo-400/40 ml-1.5">rows</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto relative custom-scrollbar bg-[#0b0b0f]/50" ref={parentRef}>
        <div style={{ height: `${rowVirtualizer.getTotalSize()}px`, width: '100%', position: 'relative', minWidth: '820px' }}>
          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-[#0d0d14]/90 backdrop-blur-xl border-b border-white/[0.04] flex h-[42px] text-[10px] font-semibold tracking-[0.06em] text-white/35 uppercase">
            <div className="w-28 px-4 flex items-center gap-1.5">ID <ArrowUpDown size={10} className="text-white/20" /></div>
            <div className="flex-1 px-4 flex items-center gap-1.5">State <ArrowUpDown size={10} className="text-white/20" /></div>
            <div className="flex-1 px-4 flex items-center gap-1.5">District <ArrowUpDown size={10} className="text-white/20" /></div>
            <div className="w-32 px-4 flex items-center">Category</div>
            <div className="w-20 px-4 flex items-center justify-end gap-1.5">Year <ArrowUpDown size={10} className="text-white/20" /></div>
            <div className="w-32 px-4 flex items-center justify-end gap-1.5">Value <ArrowUpDown size={10} className="text-white/20" /></div>
            <div className="w-28 px-4 flex items-center justify-center">Status</div>
            {role === 'Admin' && <div className="w-20 flex items-center justify-center"><MoreHorizontal size={14} className="text-white/20" /></div>}
          </div>

          {/* Rows */}
          {rowVirtualizer.getVirtualItems().map((virtualItem) => {
            const row = filteredData[virtualItem.index];
            const catStyle = categoryConfig[row.category] ?? categoryConfig.Healthcare;
            const stStyle = statusConfig[row.status] ?? statusConfig.Active;
            return (
              <div
                key={virtualItem.key}
                className="absolute top-0 left-0 w-full flex border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors duration-150 text-[13px] group cursor-default"
                style={{ height: `${virtualItem.size}px`, transform: `translateY(${virtualItem.start}px)`, minWidth: '820px' }}
                tabIndex={0}
              >
                <div className="w-28 px-4 flex items-center font-mono text-white/30 text-[11px]">{row.id}</div>
                <div className="flex-1 px-4 flex items-center font-medium text-white/90">{row.state}</div>
                <div className="flex-1 px-4 flex items-center text-white/50 text-[12px]">{row.district}</div>
                <div className="w-32 px-4 flex items-center">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}>
                    <span className={`w-1 h-1 rounded-full ${catStyle.dot} shrink-0`} />
                    {row.category}
                  </span>
                </div>
                <div className="w-20 px-4 flex items-center justify-end font-mono text-white/40 text-[11px]">{row.year}</div>
                <div className="w-32 px-4 flex items-center justify-end tabular-nums text-white/80 text-[13px] tracking-tight">₹{row.metricValue.toLocaleString()}</div>
                <div className="w-28 px-4 flex items-center justify-center">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border ${stStyle.bg} ${stStyle.text} ${stStyle.border}`}>
                    <span className="text-[10px]">{stStyle.icon}</span>
                    {row.status}
                  </span>
                </div>
                {role === 'Admin' && (
                  <div className="w-20 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      className="text-white/30 hover:text-white p-1.5 rounded-md hover:bg-white/[0.06] transition-colors" 
                      aria-label="Edit"
                    >
                      <Edit size={13} />
                    </button>
                    <button 
                      className="text-white/30 hover:text-red-400 p-1.5 rounded-md hover:bg-red-500/10 transition-colors" 
                      aria-label="Delete"
                      onClick={(e) => handleDelete(row.id, e)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
