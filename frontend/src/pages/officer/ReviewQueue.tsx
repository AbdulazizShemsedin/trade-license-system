import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { licensesApi } from '../../api/licenses';
import type { License } from '../../types';
import StateBadge from '../../components/ui/StateBadge';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import Modal from '../../components/ui/Modal';
import { ClipboardCheck, Eye, PlayCircle } from 'lucide-react';

export default function ReviewQueue() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const { data } = await licensesApi.getPendingReview();
      setLicenses(data);
    } catch { showToast('Failed to load review queue', 'error'); }
    finally { setLoading(false); }
  };

  const handleStartReview = async (id: number) => {
    setActionLoading(true);
    try {
      await licensesApi.startReview(id);
      showToast('Application moved to Under Review', 'success');
      setSelectedId(null);
      loadData();
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Failed to start review', 'error');
    } finally { setActionLoading(false); }
  };

  const selected = licenses.find((l) => l.id === selectedId);

  if (loading) return <LoadingSkeleton rows={6} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <ClipboardCheck className="w-7 h-7 text-primary-400" /> Review Queue
        </h1>
        <p className="text-surface-400 text-sm mt-1">{licenses.length} application(s) pending review</p>
      </div>

      {licenses.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <ClipboardCheck className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-surface-300">Queue is empty</h3>
          <p className="text-surface-500 text-sm mt-1">No applications are waiting for review</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {licenses.map((lic) => (
            <div key={lic.id} className="glass-card-hover p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-semibold text-white truncate">{lic.businessName}</h3>
                  <StateBadge status={lic.status} />
                </div>
                <p className="text-sm text-surface-400">{lic.licenseType} · {lic.contactEmail}</p>
                <p className="text-xs text-surface-500 mt-1">
                  Submitted {lic.submittedAt ? new Date(lic.submittedAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => navigate(`/licenses/${lic.id}`)}
                  className="btn-secondary text-sm flex items-center gap-1.5 px-4 py-2">
                  <Eye className="w-4 h-4" /> View
                </button>
                <button onClick={() => setSelectedId(lic.id)}
                  className="btn-primary text-sm flex items-center gap-1.5 px-4 py-2">
                  <PlayCircle className="w-4 h-4" /> Start Review
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!selectedId} onClose={() => setSelectedId(null)} title="Confirm Review Start">
        {selected && (
          <div className="space-y-4">
            <p className="text-surface-300 text-sm">
              You are about to claim <strong className="text-white">{selected.businessName}</strong> for review.
              This will move the application to <strong className="text-amber-400">UNDER_REVIEW</strong> status.
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setSelectedId(null)} className="btn-secondary">Cancel</button>
              <button onClick={() => handleStartReview(selected.id)} disabled={actionLoading}
                className="btn-primary flex items-center gap-2">
                {actionLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : <PlayCircle className="w-4 h-4" />}
                Confirm
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
