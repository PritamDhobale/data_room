'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusChip } from '@/components/StatusChip';
import { filterRequestsByRole } from '@/lib/visibilityRules';
import Link from 'next/link';

type Filter = 'all' | 'open' | 'completed' | 'due-soon';

export default function ClientRequests() {
  const { requests, userRole } = useDiligence();
  const [activeFilter, setActiveFilter] = useState<Filter>('open');

  // Only show client-visible requests
  const visibleRequests = useMemo(
    () => filterRequestsByRole(requests, userRole!),
    [requests, userRole]
  );

  const filteredRequests = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (activeFilter) {
      case 'open':
        return visibleRequests.filter(
          (r) => r.status !== 'Completed' && r.status !== 'Blocked'
        );
      case 'completed':
        return visibleRequests.filter((r) => r.status === 'Completed');
      case 'due-soon':
        return visibleRequests.filter((r) => {
          const dueDate = new Date(r.dueDate);
          dueDate.setHours(0, 0, 0, 0);
          const daysUntilDue = Math.ceil(
            (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
          );
          return daysUntilDue <= 3 && daysUntilDue >= 0 && r.status !== 'Completed';
        });
      case 'all':
      default:
        return visibleRequests;
    }
  }, [visibleRequests, activeFilter]);

  const stats = {
    total: visibleRequests.length,
    open: visibleRequests.filter((r) => r.status !== 'Completed' && r.status !== 'Blocked').length,
    completed: visibleRequests.filter((r) => r.status === 'Completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Requests</h1>
        <p className="text-slate-600 mt-1">Complete diligence requests assigned to you</p>
      </div>

      {/* Stats */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-slate-600">Total Requests</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-600">Open Requests</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.open}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-slate-600">Completed</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.completed}</p>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={activeFilter === 'open' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('open')}
          className="text-sm"
        >
          Open ({stats.open})
        </Button>
        <Button
          variant={activeFilter === 'completed' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('completed')}
          className="text-sm"
        >
          Completed ({stats.completed})
        </Button>
        <Button
          variant={activeFilter === 'due-soon' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('due-soon')}
          className="text-sm"
        >
          Due Soon
        </Button>
        <Button
          variant={activeFilter === 'all' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('all')}
          className="text-sm"
        >
          All
        </Button>
      </div>

      {/* Requests List */}
      <div className="space-y-3">
        {filteredRequests.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-slate-600">No requests in this category</p>
          </Card>
        ) : (
          filteredRequests.map((req) => (
            <Link key={req.id} href={`/requests/client/${req.id}`}>
              <Card className="p-4 hover:shadow-md transition cursor-pointer border border-slate-200 hover:border-blue-400">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-sm font-mono font-bold text-blue-600">
                        {req.id}
                      </code>
                      <Badge variant="outline" className="text-xs">
                        {req.responseType}
                      </Badge>
                      {req.priority === 'Critical' && (
                        <Badge variant="destructive" className="text-xs">
                          Critical
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-slate-900 line-clamp-2">
                      {req.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{req.subcategory}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className="text-slate-600">
                        Due: {new Date(req.dueDate).toLocaleDateString()}
                      </span>
                      {req.linkedDocuments.length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          📎 {req.linkedDocuments.length} file(s)
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <StatusChip status={req.status} size="sm" />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-xs text-blue-600"
                    >
                      Respond →
                    </Button>
                  </div>
                </div>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
