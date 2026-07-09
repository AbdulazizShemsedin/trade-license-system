import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { licensesApi } from '../../api/licenses';
import type { License, DashboardStats } from '../../types';
import StateBadge from '../../components/ui/StateBadge';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import { Plus, FileText, Clock, CheckCircle, XCircle, Send } from 'lucide-react';

export default function ApplicantDashboard() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [licenses, setLicenses] = useState<License[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [licRes, statRes] = await Promise.all([
        licensesApi.getMyApplications(),
        licensesApi.getStats(),
      ]);
      setLicenses(licRes.data);
      setStats(statRes.data);
    } catch (err) {
      showToast('Failed to load applications', 'error');
    } finally {
      setLoading(false);
    }
  };

  const myStats = {
    total: licenses.length,
    draft: licenses.filter((l) => l.status === 'DRAFT').length,
    submitted: licenses.filter((l) => l.status === 'SUBMITTED').length,
    approved: licenses.filter((l) => l.status === 'APPROVED').length,
    rejected: licenses.filter((l) => l.status === 'REJECTED').length,
  };

  const statCards = [
    { label: 'Total', value: myStats.total, icon: FileText, color: 'from-primary-600 to-primary-500', shadow: 'shadow-primary-500/20' },
    { label: 'Drafts', value: myStats.draft, icon: Clock, color: 'from-surface-600 to-surface-500', shadow: 'shadow-surface-500/20' },
    { label: 'Submitted', value: myStats.submitted, icon: Send, color: 'from-blue-600 to-blue-500', shadow: 'shadow-blue-500/20' },
    { label: 'Approved', value: myStats.approved, icon: CheckCircle, color: 'from-emerald-600 to-emerald-500', shadow: 'shadow-emerald-500/20' },
    { label: 'Rejected', value: myStats.rejected, icon: XCircle, color: 'from-red-600 to-red-500', shadow: 'shadow-red-500/20' },
  ];

  if (loading) return <LoadingSkeleton rows={6} />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">My Applications</h1>
          <p className="text-surface-400 text-sm mt-1">Welcome back, {user?.fullName}</p>
        </div>
        <Link to="/applicant/new-application" className="btn-primary flex items-center gap-2 w-fit">
          <Plus className="w-4 h-4" /> New Application
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {statCards.map((card) => (
          <div key={card.label} className="glass-card p-4">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} ${card.shadow} shadow-lg flex items-center justify-center mb-3`}>
              <card.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-surface-400 font-medium">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Applications Table */}
      {licenses.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <FileText className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-surface-300">No applications yet</h3>
          <p className="text-surface-500 text-sm mt-1 mb-4">Start by creating your first trade license application</p>
          <Link to="/applicant/new-application" className="btn-primary inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Application
          </Link>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-700/50">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Business</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Type</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Status</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Date</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-700/30">
                {licenses.map((lic) => (
                  <tr key={lic.id} className="hover:bg-surface-700/20 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-white text-sm">{lic.businessName}</p>
                      <p className="text-xs text-surface-400 truncate max-w-[200px]">{lic.businessAddress}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-surface-300 bg-surface-700/50 px-2 py-1 rounded-md">
                        {lic.licenseType}
                      </span>
                    </td>
                    <td className="px-6 py-4"><StateBadge status={lic.status} /></td>
                    <td className="px-6 py-4 text-sm text-surface-400">
                      {new Date(lic.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => navigate(`/licenses/${lic.id}`)}
                        className="text-xs text-primary-400 hover:text-primary-300 font-medium transition-colors"
                      >
                        View →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
