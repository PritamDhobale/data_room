interface ProgressBarProps {
  completed: number;
  total: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ProgressBar({
  completed,
  total,
  showLabel = true,
  size = 'md',
  className,
}: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={className}>
      <div className={`w-full bg-slate-200 rounded-full overflow-hidden ${heightClasses[size]}`}>
        <div
          className="bg-emerald-500 transition-all duration-300 h-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-xs text-slate-600 font-medium">
          {completed}/{total} ({percentage}%)
        </div>
      )}
    </div>
  );
}

interface CircularProgressProps {
  completed: number;
  total: number;
  size?: number;
  className?: string;
}

export function CircularProgress({
  completed,
  total,
  size = 120,
  className,
}: CircularProgressProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const circumference = 2 * Math.PI * (size / 2 - 8);
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`relative inline-flex flex-col items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 absolute">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 8}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 8}
          fill="none"
          stroke="#8bc53d"
          strokeWidth="2"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.3s ease',
          }}
        />
      </svg>
      <div className="relative flex flex-col items-center justify-center z-10">
        <div className="text-xl font-bold text-slate-900">{percentage}%</div>
        <div className="text-xs text-slate-600">{completed}/{total}</div>
      </div>
    </div>
  );
}
