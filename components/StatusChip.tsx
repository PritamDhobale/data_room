import { RequestStatus } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface StatusChipProps {
  status: RequestStatus;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const statusStyles: Record<RequestStatus, { bg: string; text: string; label: string }> = {
  'Not Started': {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    label: 'Not Started',
  },
  'In Progress': {
    bg: 'bg-teal-50',
    text: 'text-teal-700',
    label: 'In Progress',
  },
  'Submitted': {
    bg: 'bg-teal-100',
    text: 'text-teal-800',
    label: 'Submitted',
  },
  'Awaiting Review': {
    bg: 'bg-amber-100',
    text: 'text-amber-700',
    label: 'Awaiting Review',
  },
  'Completed': {
    bg: 'bg-emerald-100',
    text: 'text-emerald-700',
    label: 'Completed',
  },
  'Blocked': {
    bg: 'bg-red-100',
    text: 'text-red-700',
    label: 'Blocked',
  },
  'Overdue': {
    bg: 'bg-red-200',
    text: 'text-red-800',
    label: 'Overdue',
  },
};

export function StatusChip({ status, size = 'md', className }: StatusChipProps) {
  const style = statusStyles[status];

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  };

  return (
    <Badge
      className={`${style.bg} ${style.text} font-medium ${sizeClasses[size]} ${className || ''}`}
      variant="secondary"
    >
      {style.label}
    </Badge>
  );
}
