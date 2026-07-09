import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { licensesApi } from '../../api/licenses';
import type { License } from '../../types';
import StateBadge from '../../components/ui/StateBadge';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';
import Modal from '../../components/ui/Modal';
import { ShieldCheck, Eye, CheckCircle, XCircle } from 'lucide-react';

export default function ApprovalQueue() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<{ id: number; action: 'approve' | 'reject' } | null>(null);
  const [notes, setNotes] = useState('');
  const [reason, setReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const { data } = await licensesApi.getPendingApproval();
      setLicenses(data);
    } catch { showToast('Failed to load approval queue', 'error'); }
    finally { setLoading(false); }
  };

  const handleAction = async () => {
    if (!modal) return;
    setActionLoading(true);
    try {
      if (modal.action === 'approve') {
        await licensesApi.approve(modal.id, notes);
        showToast('Application approved!', 'success');
      } else {
        if (!reason.trim()) {
          showToast('Rejection reason is required', 'warning');
          setActionLoading(false);
          return;
        }
        await licensesApi.reject(modal.id, reason);
        showToast('Application rejected', 'info');
      }
      setModal(null);
      setNotes('');
      setReason('');
      loadData();
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Action failed', 'error');
    } finally { setActionLoading(false); }
  };

  const selected = licenses.find((l) => l.id === modal?.id);

  if (loading) return <LoadingSkeleton rows={6} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-emerald-400" /> Approval Queue
        </h1>
        <p className="text-surface-400 text-sm mt-1">{licenses.length} application(s) pending final decision</p>
      </div>

      {licenses.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <ShieldCheck className="w-12 h-12 text-surface-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-surface-300">No pending approvals</h3>
          <p className="text-surface-500 text-sm mt-1">All reviewed applications have been decided</p>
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
                  In review since {lic.reviewedAt ? new Date(lic.reviewedAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => navigate(`/licenses/${lic.id}`)}
                  className="btn-secondary text-sm flex items-center gap-1.5 px-4 py-2">
                  <Eye className="w-4 h-4" /> View
                </button>
                <button onClick={() => setModal({ id: lic.id, action: 'approve' })}
                  className="btn-success text-sm flex items-center gap-1.5 px-4 py-2">
                  <CheckCircle className="w-4 h-4" /> Approve
                </button>
                <button onClick={() => setModal({ id: lic.id, action: 'reject' })}
                  className="btn-danger text-sm flex items-center gap-1.5 px-4 py-2">
                  <XCircle className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={!!modal} onClose={() => { setModal(null); setNotes(''); setReason(''); }}
        title={modal?.action === 'approve' ? 'Approve Application' : 'Reject Application'}>
        {selected && (
          <div className="space-y-4">
            <p className="text-surface-300 text-sm">
              <strong className="text-white">{selected.businessName}</strong> — {selected.licenseType}
            </p>

            {modal?.action === 'approve' ? (
              <div>
                <label className="label">Approval Notes (optional)</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                  className="input-field min-h-[80px] resize-none"
                  placeholder="Add any notes about this approval..." />
              </div>
            ) : (
              <div>
                <label className="label">Rejection Reason *</label>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)}
                  className="input-field min-h-[80px] resize-none"
                  placeholder="Provide a clear reason for rejection..." required />
              </div>
            )}

            <div className="flex justify-end gap-3">
              <button onClick={() => { setModal(null); setNotes(''); setReason(''); }}
                className="btn-secondary">Cancel</button>
              <button onClick={handleAction} disabled={actionLoading}
                className={modal?.action === 'approve' ? 'btn-success flex items-center gap-2' : 'btn-danger flex items-center gap-2'}>
                {actionLoading ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : modal?.action === 'approve' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {modal?.action === 'approve' ? 'Approve' : 'Reject'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
