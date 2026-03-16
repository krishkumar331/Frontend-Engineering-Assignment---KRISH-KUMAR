import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/Skeleton';
import { DataGrid } from '@/components/dashboard/DataGrid';
import { InsightPanel } from '@/components/dashboard/InsightPanel';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { StatsBar } from '@/components/dashboard/StatsBar';

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        <StatsBar />
        <main className="flex-1 overflow-hidden p-4 md:p-6 relative">
          <Suspense fallback={<DataGridSkeleton />}>
            <DataGrid />
          </Suspense>
        </main>
      </div>

      {/* AI Insight Panel side drawer */}
      <InsightPanel />
    </div>
  );
}

function DataGridSkeleton() {
  return (
    <div className="w-full h-full flex flex-col gap-4">
      <div className="flex gap-4 mb-4">
        <Skeleton className="h-10 w-64 rounded-xl" />
        <Skeleton className="h-10 w-32 rounded-xl" />
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>
      <div className="flex-1 space-y-2">
        {Array.from({ length: 15 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}
