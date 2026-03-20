'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { StatusChip } from '@/components/StatusChip';
import { Input } from '@/components/ui/input';
import { NewRequestModal } from '@/components/NewRequestModal';
import { Category, Priority, ResponseType, RequestStatus } from '@/lib/types';
import Link from 'next/link';

const CATEGORIES: Category[] = ['Finance', 'M&A', 'Legal', 'Insurance', 'IT', 'Tax', 'HR'];
const STATUSES: RequestStatus[] = ['Not Started', 'In Progress', 'Submitted', 'Awaiting Review', 'Completed', 'Blocked'];

interface Filters {
  category?: Category;
  status?: RequestStatus;
  priority?: Priority;
  search?: string;
  clientVisible?: boolean;
}

export default function AdminRequestList() {
  const { requests, addRequest } = useDiligence();
  const [filters, setFilters] = useState<Filters>({});
  const [expandedCategory, setExpandedCategory] = useState<Category | null>('Finance');
  const [newRequestModalOpen, setNewRequestModalOpen] = useState(false);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      if (filters.category && req.category !== filters.category) return false;
      if (filters.status && req.status !== filters.status) return false;
      if (filters.priority && req.priority !== filters.priority) return false;
      if (filters.clientVisible !== undefined && req.clientVisible !== filters.clientVisible) return false;
      if (filters.search) {
        const search = filters.search.toLowerCase();
        return (
          req.id.toLowerCase().includes(search) ||
          req.name.toLowerCase().includes(search) ||
          req.subcategory.toLowerCase().includes(search)
        );
      }
      return true;
    });
  }, [requests, filters]);

  const groupedRequests = useMemo(() => {
    const grouped: Record<Category, typeof requests> = {
      Finance: [],
      'M&A': [],
      Legal: [],
      Insurance: [],
      IT: [],
      Tax: [],
      HR: [],
    };
    
    filteredRequests.forEach((req) => {
      grouped[req.category].push(req);
    });
    
    return grouped;
  }, [filteredRequests]);

  const handleNewRequest = (data: {
    name: string;
    category: Category;
    responseType: ResponseType;
    priority: Priority;
    description: string;
    clientVisible: boolean;
  }) => {
    addRequest(data);
  };

  return (
    <div className="space-y-6">
      {/* New Request Modal */}
      <NewRequestModal
        open={newRequestModalOpen}
        onOpenChange={setNewRequestModalOpen}
        onSubmit={handleNewRequest}
      />

      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Request List</h1>
        <Button onClick={() => setNewRequestModalOpen(true)}>+ New Request</Button>
      </div>

      {/* Filters */}
      <Card className="p-4 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <Input
            placeholder="Search requests..."
            value={filters.search || ''}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          />
          <select
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
            value={filters.status || ''}
            onChange={(e) => setFilters({ ...filters, status: (e.target.value as RequestStatus) || undefined })}
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm"
            value={filters.priority || ''}
            onChange={(e) => setFilters({ ...filters, priority: (e.target.value as Priority) || undefined })}
          >
            <option value="">All Priorities</option>
            <option value="Critical">Critical</option>
            <option value="Important">Important</option>
          </select>
          <Button
            variant="outline"
            onClick={() => setFilters({})}
            className="text-xs"
          >
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Requests by Category */}
      <div className="space-y-3">
        {CATEGORIES.map((category) => {
          const catRequests = groupedRequests[category];
          if (catRequests.length === 0) return null;

          const isExpanded = expandedCategory === category;
          const completed = catRequests.filter((r) => r.status === 'Completed').length;
          const total = catRequests.length;
          const percentage = Math.round((completed / total) * 100);

          return (
            <div key={category}>
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category)}
                className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{isExpanded ? '▼' : '▶'}</span>
                  <span className="font-semibold text-slate-900">{category}</span>
                  <Badge variant="secondary" className="text-xs">
                    {completed}/{total} ({percentage}%)
                  </Badge>
                </div>
                <span className="text-xs text-slate-600">{catRequests.length} requests</span>
              </button>

              {isExpanded && (
                <div className="mt-2 border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left p-3 font-semibold text-slate-700">ID</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Request Name</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Type</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Priority</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Status</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Docs</th>
                        <th className="text-left p-3 font-semibold text-slate-700">Visible</th>
                        <th className="text-left p-3 font-semibold text-slate-700 w-20">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {catRequests.map((req, idx) => (
                        <tr
                          key={req.id}
                          className={`${
                            idx !== catRequests.length - 1 ? 'border-b border-slate-200' : ''
                          } hover:bg-blue-50 transition`}
                        >
                          <td className="p-3">
                            <code className="text-xs font-mono bg-slate-100 px-2 py-1 rounded">
                              {req.id}
                            </code>
                          </td>
                          <td className="p-3">
                            <div className="font-medium text-slate-900 line-clamp-2">
                              {req.name}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">{req.subcategory}</div>
                          </td>
                          <td className="p-3 text-xs">
                            <Badge variant="outline">{req.responseType}</Badge>
                          </td>
                          <td className="p-3">
                            <Badge variant={req.priority === 'Critical' ? 'destructive' : 'secondary'}>
                              {req.priority}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <StatusChip status={req.status} size="sm" />
                          </td>
                          <td className="p-3 text-center">
                            <Badge variant="secondary" className="text-xs">
                              {req.linkedDocuments.length}
                            </Badge>
                          </td>
                          <td className="p-3">
                            {req.clientVisible ? (
                              <Badge className="bg-green-100 text-green-800">Yes</Badge>
                            ) : (
                              <Badge className="bg-slate-100 text-slate-800">No</Badge>
                            )}
                          </td>
                          <td className="p-3">
                            <Link href={`/requests/admin/${req.id}`}>
                              <Button size="sm" variant="ghost" className="text-xs">
                                →
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
