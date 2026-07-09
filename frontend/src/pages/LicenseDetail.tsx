import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { licensesApi } from '../api/licenses';
import type { License, AuditLog } from '../types';
import StateBadge from '../components/ui/StateBadge';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import Modal from '../components/ui/Modal';
import {
  ArrowLeft, Building2, Mail, Phone, FileText, Calendar, User,
  CheckCircle, XCircle, PlayCircle, Send, Award, Clock
} from 'lucide-react';

export default function LicenseDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [license, setLicense] = useState<License | null>(null);
  const [auditLog, setAuditLog] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<'submit' | 'review' | 'approve' | 'reject' | null>(null);
  const [notes, setNotes] = useState('');
  const [reason, setReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (id) loadData(Number(id));
  }, [id]);

  const loadData = async (licId: number) => {
    try {
      const [licRes, auditRes] = await Promise.all([
        licensesApi.getById(licId),
        licensesApi.getAuditLog(licId),
      ]);
      setLicense(licRes.data);
      setAuditLog(auditRes.data);
    } catch { showToast('Failed to load license details', 'error'); }
    finally { setLoading(false); }
  };

  const handleAction = async () => {
    if (!license || !modal) return;
    setActionLoading(true);
    try {
      switch (modal) {
        case 'submit':
          await licensesApi.submit(license.id);
          showToast('Application submitted!', 'success');
          break;
        case 'review':
          await licensesApi.startReview(license.id);
          showToast('Review started!', 'success');
          break;
        case 'approve':
          await licensesApi.approve(license.id, notes);
          showToast('Application approved!', 'success');
          break;
        case 'reject':
          if (!reason.trim()) { showToast('Reason required', 'warning'); setActionLoading(false); return; }
          await licensesApi.reject(license.id, reason);
          showToast('Application rejected', 'info');
          break;
      }
      setModal(null);
      setNotes('');
      setReason('');
      loadData(license.id);
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Action failed', 'error');
    } finally { setActionLoading(false); }
  };

  if (loading) return <LoadingSkeleton rows={8} />;
  if (!license) return <div className="text-center text-surface-400 py-12">License not found</div>;

  const canSubmit = user?.role === 'APPLICANT' && license.status === 'DRAFT' && license.applicantId === user.userId;
  const canReview = user?.role === 'REVIEWER' && license.status === 'SUBMITTED';
  const canDecide = user?.role === 'APPROVER' && license.status === 'UNDER_REVIEW';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 rounded-xl hover:bg-surface-700 text-surface-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{license.businessName}</h1>
              <StateBadge status={license.status} />
            </div>
            <p className="text-surface-400 text-sm mt-0.5">License #{license.id} · {license.licenseType}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {canSubmit && (
            <button onClick={() => setModal('submit')} className="btn-primary flex items-center gap-2 text-sm">
              <Send className="w-4 h-4" /> Submit
            </button>
          )}
          {canReview && (
            <button onClick={() => setModal('review')} className="btn-primary flex items-center gap-2 text-sm">
              <PlayCircle className="w-4 h-4" /> Start Review
            </button>
          )}
          {canDecide && (
            <>
              <button onClick={() => setModal('approve')} className="btn-success flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4" /> Approve
              </button>
              <button onClick={() => setModal('reject')} className="btn-danger flex items-center gap-2 text-sm">
                <XCircle className="w-4 h-4" /> Reject
              </button>
            </>
          )}
        </div>
      </div>

      {/* Certificate Banner */}
      {license.status === 'APPROVED' && license.certificateNumber && (
        <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-emerald-300 font-semibold">License Approved</p>
            <p className="text-emerald-400/70 text-sm">Certificate: {license.certificateNumber}</p>
          </div>
        </div>
      )}

      {/* Rejection Banner */}
      {license.status === 'REJECTED' && license.rejectionReason && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
          <p className="text-red-300 font-semibold mb-1">Application Rejected</p>
          <p className="text-red-400/70 text-sm">{license.rejectionReason}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card p-6 space-y-4">
            <h2 className="text-sm font-semibold text-surface-400 uppercase tracking-wider">Application Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoRow icon={Building2} label="Business Name" value={license.businessName} />
              <InfoRow icon={Building2} label="Address" value={license.businessAddress} />
              <InfoRow icon={Mail} label="Email" value={license.contactEmail} />
              <InfoRow icon={Phone} label="Phone" value={license.contactPhone} />
              <InfoRow icon={FileText} label="License Type" value={license.licenseType} />
              <InfoRow icon={Calendar} label="Created" value={new Date(license.createdAt).toLocaleDateString()} />
            </div>
          </div>

          {/* Documents */}
          <div className="glass-card p-6">
            <h2 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-3">Documents</h2>
            {license.documentNames?.length > 0 ? (
              <div className="space-y-2">
                {license.documentNames.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 bg-surface-800/50 px-4 py-2.5 rounded-xl border border-surface-700/50">
                    <FileText className="w-4 h-4 text-primary-400" />
                    <span className="text-sm text-surface-200">{doc}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-surface-500 italic">No documents attached</p>}
          </div>
        </div>

        {/* Audit Timeline */}
        <div className="glass-card p-6">
          <h2 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4">Audit Trail</h2>
          {auditLog.length > 0 ? (
            <div className="space-y-4">
              {auditLog.map((log) => (
                <div key={log.id} className="relative pl-6 border-l-2 border-surface-700 pb-4 last:pb-0">
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-primary-500" />
                  <p className="text-sm font-medium text-white">{log.action.replace('_', ' ')}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{log.details}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <User className="w-3 h-3 text-surface-500" />
                    <span className="text-xs text-surface-500">{log.performedBy}</span>
                    <Clock className="w-3 h-3 text-surface-500 ml-2" />
                    <span className="text-xs text-surface-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-surface-500 italic">No audit entries yet</p>}
        </div>
      </div>

      {/* Action Modal */}
      <Modal isOpen={!!modal} onClose={() => { setModal(null); setNotes(''); setReason(''); }}
        title={modal === 'submit' ? 'Submit Application' : modal === 'review' ? 'Start Review' :
          modal === 'approve' ? 'Approve Application' : 'Reject Application'}>
        <div className="space-y-4">
          {modal === 'submit' && (
            <p className="text-surface-300 text-sm">This will submit your application for review. You won't be able to edit it afterwards.</p>
          )}
          {modal === 'review' && (
            <p className="text-surface-300 text-sm">This will assign the application to you and move it to Under Review.</p>
          )}
          {modal === 'approve' && (
            <div>
              <label className="label">Notes (optional)</label>
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)}
                className="input-field min-h-[80px] resize-none" placeholder="Approval notes..." />
            </div>
          )}
          {modal === 'reject' && (
            <div>
              <label className="label">Rejection Reason *</label>
              <textarea value={reason} onChange={(e) => setReason(e.target.value)}
                className="input-field min-h-[80px] resize-none" placeholder="Reason for rejection..." required />
            </div>
          )}
          <div className="flex justify-end gap-3">
            <button onClick={() => { setModal(null); setNotes(''); setReason(''); }} className="btn-secondary">Cancel</button>
            <button onClick={handleAction} disabled={actionLoading}
              className={modal === 'reject' ? 'btn-danger flex items-center gap-2' :
                modal === 'approve' ? 'btn-success flex items-center gap-2' : 'btn-primary flex items-center gap-2'}>
              {actionLoading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              Confirm
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="w-4 h-4 text-surface-500 mt-0.5 flex-shrink-0" />
      <div>
        <p className="text-xs text-surface-500">{label}</p>
        <p className="text-sm text-surface-200">{value}</p>
      </div>
    </div>
  );
}
