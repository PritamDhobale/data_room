'use client';

import { useDiligence } from '@/hooks/useDiligence';
import { ActivityEntry } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface ActivityFeedProps {
  limit?: number;
  className?: string;
}

function formatActivityTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  } catch {
    return 'just now';
  }
}

function getActivityIcon(action: string): string {
  switch (action) {
    case 'Uploaded file':
      return '📄';
    case 'Status changed':
      return '🔄';
    case 'Submitted narrative response':
      return '✍️';
    case 'Submitted qualitative response':
      return '✓';
    case 'Reminder sent':
      return '🔔';
    case 'Created request from template':
      return '📋';
    case 'Marked for review':
      return '👁️';
    default:
      return '•';
  }
}

export function ActivityFeed({ limit = 10, className }: ActivityFeedProps) {
  const { activities } = useDiligence();

  const displayActivities = activities.slice(0, limit);

  if (displayActivities.length === 0) {
    return (
      <Card className={`p-6 text-center text-slate-500 ${className}`}>
        <p>No recent activity</p>
      </Card>
    );
  }

  return (
    <Card className={`${className}`}>
      <div className="divide-y">
        {displayActivities.map((activity: ActivityEntry, idx) => (
          <div
            key={activity.id}
            className={`p-4 flex gap-4 hover:bg-slate-50 transition ${
              idx === 0 ? '' : 'border-t'
            }`}
          >
            <div className="text-2xl flex-shrink-0">
              {getActivityIcon(activity.action)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {activity.action}
                  </p>
                  {activity.requestName && (
                    <p className="text-xs text-slate-600 mt-0.5">
                      <span className="font-mono text-blue-600">{activity.requestId}</span>
                      {' '}
                      — {activity.requestName}
                    </p>
                  )}
                  {activity.documentName && (
                    <p className="text-xs text-slate-600 mt-0.5">
                      Document: <span className="font-medium">{activity.documentName}</span>
                    </p>
                  )}
                  {activity.details && (
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {activity.details}
                    </p>
                  )}
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap flex-shrink-0">
                  {formatActivityTime(activity.timestamp)}
                </span>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                By <span className="font-medium text-slate-700">{activity.user}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
