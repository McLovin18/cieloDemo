'use client';

interface ProgressBarProps {
  actual: number;
  meta: number;
  label: string;
  unit?: string;
}

export default function ProgressBar({
  actual,
  meta,
  label,
  unit = '',
}: ProgressBarProps) {
  const percentage = Math.min((actual / meta) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-semibold text-gray-700">{label}</span>
        <span className="text-sm font-bold text-blue-600">
          {percentage.toFixed(0)}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-gray-600 text-right">
        ${actual.toLocaleString('es-CO')} / ${meta.toLocaleString('es-CO')}{' '}
        {unit}
      </div>
    </div>
  );
}
