import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { licensesApi } from '../../api/licenses';
import type { License, LicenseStatus } from '../../types';
import StateBadge from '../../components/ui/StateBadge';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import { FileSearch, Eye, Search } from 'lucide-react';

const STATUSES: (LicenseStatus | 'ALL')[] = ['ALL', 'DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED'];

export default function AllApplications() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<LicenseStatus | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const { data } = await licensesApi.getAll();
      setLicenses(data);
    } catch { showToast('Failed to load applications', 'error'); }
    finally { setLoading(false); }
  };

  const filtered = licenses
    .filter((l) => filter === 'ALL' || l.status === filter)
    .filter((l) => !search || l.businessName.toLowerCase().includes(search.toLowerCase())
      || l.contactEmail.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <LoadingSkeleton rows={8} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <FileSearch className="w-7 h-7 text-primary-400" /> All Applications
        </h1>
        <p className="text-surface-400 text-sm mt-1">{licenses.length} total applications</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10" placeholder="Search by business name or email..." />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {STATUSES.map((s) => (
            <button key={s} onClick={() => setFilter(s)}
              className={`text-xs px-3 py-2 rounded-lg font-medium transition-all ${
                filter === s
                  ? 'bg-primary-600/30 text-primary-300 border border-primary-500/40'
                  : 'bg-surface-700/40 text-surface-400 hover:text-white border border-transparent'
              }`}>
              {s === 'ALL' ? 'All' : s.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-700/50">
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">ID</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Business</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Type</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider">Created</th>
                <th className="text-right px-6 py-4 text-xs font-semibold text-surface-400 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-700/30">
              {filtered.map((lic) => (
                <tr key={lic.id} className="hover:bg-surface-700/20 transition-colors">
                  <td className="px-6 py-4 text-sm text-surface-400 font-mono">#{lic.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-white text-sm">{lic.businessName}</p>
                    <p className="text-xs text-surface-400">{lic.contactEmail}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-surface-300 bg-surface-700/50 px-2 py-1 rounded-md">{lic.licenseType}</span>
                  </td>
                  <td className="px-6 py-4"><StateBadge status={lic.status} /></td>
                  <td className="px-6 py-4 text-sm text-surface-400">{new Date(lic.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => navigate(`/licenses/${lic.id}`)}
                      className="p-2 rounded-lg hover:bg-surface-700 text-surface-400 hover:text-white transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-surface-500">No applications match your filters</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
