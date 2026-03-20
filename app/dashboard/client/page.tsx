'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProgressBar, CircularProgress } from '@/components/ProgressBar';
import { ActivityFeed } from '@/components/ActivityFeed';
import { calculateOverallProgress, calculateCategoryProgress, getKPIMetrics, getCategoryProgressDetails } from '@/lib/progressCalculator';
import { filterRequestsByRole } from '@/lib/visibilityRules';
import { Category } from '@/lib/types';
import Link from 'next/link';

const CATEGORIES: Category[] = ['Finance', 'M&A', 'Legal', 'Insurance', 'IT', 'Tax', 'HR'];

export default function ClientDashboard() {
  const { requests, documents, currentDeal, userRole } = useDiligence();

  // Only show requests visible to client
  const visibleRequests = useMemo(
    () => filterRequestsByRole(requests, userRole!),
    [requests, userRole]
  );

  const metrics = useMemo(() => getKPIMetrics(visibleRequests, documents), [visibleRequests, documents]);
  const overallProgress = useMemo(() => calculateOverallProgress(visibleRequests), [visibleRequests]);

  const openRequests = useMemo(() => 
    visibleRequests.filter(r => r.status !== 'Completed' && r.status !== 'Blocked'),
    [visibleRequests]
  );

  const recentlySubmitted = useMemo(() =>
    visibleRequests.filter(r => r.status === 'Submitted' || r.status === 'Awaiting Review').slice(0, 5),
    [visibleRequests]
  );

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Complete Your Diligence Requests
        </h1>
        <p className="text-slate-600 mt-2">
          For <strong>{currentDeal.company}</strong> — {currentDeal.dealType} Process
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="p-6 bg-gradient-to-r from-green-50 to-slate-50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Your Progress</h2>
            <p className="text-sm text-slate-600 mt-1">
              {metrics.completed} of {metrics.totalRequests} requests completed
            </p>
          </div>
          <CircularProgress completed={metrics.completed} total={metrics.totalRequests} size={140} />
        </div>
      </Card>

      {/* Open Requests Summary */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="text-sm text-slate-600">Your Open Requests</div>
          <div className="text-3xl font-bold text-blue-600 mt-2">{openRequests.length}</div>
          <p className="text-xs text-slate-500 mt-2">Action needed from you</p>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">Recently Submitted</div>
          <div className="text-3xl font-bold text-amber-600 mt-2">{recentlySubmitted.length}</div>
          <p className="text-xs text-slate-500 mt-2">Awaiting admin review</p>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">Completed</div>
          <div className="text-3xl font-bold text-green-600 mt-2">{metrics.completed}</div>
          <p className="text-xs text-slate-500 mt-2">Already submitted</p>
        </Card>
      </div>

      {/* Category Progress (simplified view) */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">By Category</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          {CATEGORIES.map((category) => {
            const catRequests = visibleRequests.filter(r => r.category === category);
            if (catRequests.length === 0) return null;
            
            const completed = catRequests.filter(r => r.status === 'Completed').length;
            const total = catRequests.length;
            const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900">{category}</span>
                  <span className="text-sm font-bold text-slate-900">
                    {completed}/{total}
                  </span>
                </div>
                <ProgressBar
                  completed={completed}
                  total={total}
                  showLabel={false}
                  size="md"
                />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Ready to Work</h3>
          <div className="space-y-2">
            <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/requests/client">View My Requests</Link>
            </Button>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/shared-files">View Shared Files</Link>
            </Button>
          </div>
        </Card>

        {/* Recent Activity */}
        <div>
          <h3 className="font-semibold text-slate-900 mb-4">Recent Updates</h3>
          <ActivityFeed limit={6} />
        </div>
      </div>

      {/* Tips */}
      <Card className="p-6 bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-slate-900 mb-2">💡 Tip</h3>
        <p className="text-sm text-slate-700">
          For "Both" type requests, you can upload a file, add a written explanation, or both. Documents you upload can be attached to multiple requests.
        </p>
      </Card>
    </div>
  );
}
