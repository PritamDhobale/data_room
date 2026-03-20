'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ProgressBar, CircularProgress } from '@/components/ProgressBar';
import { ActivityFeed } from '@/components/ActivityFeed';
import { getKPIMetrics, getCategoryProgressDetails, calculateOverallProgress } from '@/lib/progressCalculator';
import { Category } from '@/lib/types';
import Link from 'next/link';

const CATEGORIES: Category[] = ['Finance', 'M&A', 'Legal', 'Insurance', 'IT', 'Tax', 'HR'];

function KPICard({
  title,
  value,
  valueClassName = 'text-slate-900',
}: {
  title: string;
  value: number;
  valueClassName?: string;
}) {
  return (
    <Card className="rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">
      <CardContent className="p-5">
        <div className="text-sm font-medium text-slate-600">{title}</div>
        <div className={`mt-3 text-4xl font-bold tracking-tight ${valueClassName}`}>
          {value}
        </div>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboard() {
  const { requests, documents, currentDeal } = useDiligence();

  const metrics = useMemo(() => getKPIMetrics(requests, documents), [requests, documents]);
  const overallProgress = useMemo(() => calculateOverallProgress(requests), [requests]);

  const categoryDetails = useMemo(() => {
    return CATEGORIES.map((cat) => getCategoryProgressDetails(requests, cat));
  }, [requests]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{currentDeal.name}</h1>
          <p className="text-slate-600 mt-1">
            {currentDeal.company} — {currentDeal.dealType} Diligence
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/requests/admin">View All Requests</Link>
          </Button>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-gradient-to-r from-blue-50 to-slate-50 p-6 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Diligence Progress</h2>
          <p className="text-sm text-slate-600 mt-1">
            {metrics.completed} of {metrics.totalRequests} requests completed
          </p>
        </div>
        <CircularProgress completed={metrics.completed} total={metrics.totalRequests} size={140} />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard title="Total Requests" value={metrics.totalRequests} />
        <KPICard title="Completed" value={metrics.completed} valueClassName="text-green-600" />
        <KPICard title="In Progress" value={metrics.inProgress} valueClassName="text-blue-600" />
        <KPICard title="Overdue" value={metrics.overdue} valueClassName="text-red-600" />
        <KPICard title="Awaiting Review" value={metrics.awaitingReview} valueClassName="text-amber-600" />
        <KPICard title="Blocked" value={metrics.blocked} valueClassName="text-red-700" />
        <KPICard title="Documents" value={metrics.documentCount} />
        <KPICard title="Client Visible" value={metrics.clientVisibleDocs} />
      </div>

      {/* Category Progress */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Progress by Category</h2>
        <div className="space-y-6">
          {CATEGORIES.map((category, idx) => {
            const detail = categoryDetails[idx];
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900">{category}</span>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="text-xs">
                      {detail.completed}/{detail.total}
                    </Badge>
                    <span className="text-sm font-bold text-slate-900 w-12 text-right">
                      {detail.percentage}%
                    </span>
                  </div>
                </div>
                <ProgressBar
                  completed={detail.completed}
                  total={detail.total}
                  showLabel={false}
                  size="md"
                />
                <div className="mt-2 flex gap-2 text-xs">
                  {detail.inProgress > 0 && (
                    <Badge variant="outline" className="text-blue-600 border-blue-200">
                      {detail.inProgress} in progress
                    </Badge>
                  )}
                  {detail.overdue > 0 && (
                    <Badge variant="outline" className="text-red-600 border-red-200">
                      {detail.overdue} overdue
                    </Badge>
                  )}
                  {detail.blocked > 0 && (
                    <Badge variant="outline" className="text-red-700 border-red-300">
                      {detail.blocked} blocked
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Activity Feed */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h2>
          <ActivityFeed limit={8} />
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/requests/admin">Manage Requests</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/data-room/admin">Data Room</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/reminders/admin">Schedule Reminders</Link>
            </Button>
            <Button className="w-full" variant="outline">
              Export Tracker
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
