import type { LicenseStatus } from '../../types';

const statusConfig: Record<LicenseStatus, { label: string; color: string; bg: string; dot: string }> = {
  DRAFT: {
    label: 'Draft',
    color: 'text-surface-300',
    bg: 'bg-surface-700/50 border-surface-600',
    dot: 'bg-surface-400',
  },
  SUBMITTED: {
    label: 'Submitted',
    color: 'text-blue-300',
    bg: 'bg-blue-500/10 border-blue-500/30',
    dot: 'bg-blue-400',
  },
  UNDER_REVIEW: {
    label: 'Under Review',
    color: 'text-amber-300',
    bg: 'bg-amber-500/10 border-amber-500/30',
    dot: 'bg-amber-400 animate-pulse-soft',
  },
  APPROVED: {
    label: 'Approved',
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/10 border-emerald-500/30',
    dot: 'bg-emerald-400',
  },
  REJECTED: {
    label: 'Rejected',
    color: 'text-red-300',
    bg: 'bg-red-500/10 border-red-500/30',
    dot: 'bg-red-400',
  },
};

export default function StateBadge({ status }: { status: LicenseStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.color}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}
