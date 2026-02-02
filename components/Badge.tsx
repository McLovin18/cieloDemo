// Componente de Badge para mostrar estados
export interface BadgeProps {
  label: string;
  type: 'success' | 'warning' | 'error' | 'info' | 'primary';
  icon?: string;
}

const typeStyles = {
  success: 'bg-green-100 text-green-800 border-green-300',
  warning: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  error: 'bg-red-100 text-red-800 border-red-300',
  info: 'bg-blue-100 text-blue-800 border-blue-300',
  primary: 'bg-cyan-100 text-cyan-800 border-cyan-300',
};

export default function Badge({ label, type, icon }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold border ${typeStyles[type]}`}
    >
      {icon && <span>{icon}</span>}
      {label}
    </span>
  );
}
