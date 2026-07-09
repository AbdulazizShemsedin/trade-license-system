import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import { licensesApi } from '../../api/licenses';
import type { LicenseType, CreateLicensePayload } from '../../types';
import { Building2, Phone, FileUp, CheckCircle, ArrowLeft, ArrowRight, Send } from 'lucide-react';

const STEPS = [
  { label: 'Business Details', icon: Building2 },
  { label: 'Contact Info', icon: Phone },
  { label: 'Documents', icon: FileUp },
  { label: 'Review & Submit', icon: CheckCircle },
];

const LICENSE_TYPES: { value: LicenseType; label: string; desc: string }[] = [
  { value: 'IMPORT', label: 'Import', desc: 'Importing goods into the country' },
  { value: 'EXPORT', label: 'Export', desc: 'Exporting goods internationally' },
  { value: 'RETAIL', label: 'Retail', desc: 'Selling goods to end consumers' },
  { value: 'WHOLESALE', label: 'Wholesale', desc: 'Bulk selling to retailers' },
  { value: 'MANUFACTURING', label: 'Manufacturing', desc: 'Production of goods' },
];

export default function NewApplication() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState<CreateLicensePayload>({
    businessName: '', businessAddress: '', contactEmail: '',
    contactPhone: '', licenseType: 'RETAIL', documentNames: [],
  });
  const [docInput, setDocInput] = useState('');

  const update = (field: string, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.businessName.trim()) e.businessName = 'Business name is required';
      if (!form.businessAddress.trim()) e.businessAddress = 'Address is required';
      if (!form.licenseType) e.licenseType = 'License type is required';
    }
    if (step === 1) {
      if (!form.contactEmail.trim()) e.contactEmail = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(form.contactEmail)) e.contactEmail = 'Invalid email';
      if (!form.contactPhone.trim()) e.contactPhone = 'Phone is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep()) setStep((s) => Math.min(s + 1, 3)); };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const addDoc = () => {
    if (docInput.trim()) {
      update('documentNames', [...form.documentNames, docInput.trim()]);
      setDocInput('');
    }
  };

  const removeDoc = (i: number) => {
    update('documentNames', form.documentNames.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async (saveAsDraft: boolean) => {
    setLoading(true);
    try {
      const { data } = await licensesApi.createDraft(form);
      if (!saveAsDraft) {
        await licensesApi.submit(data.id);
        showToast('Application submitted successfully!', 'success');
      } else {
        showToast('Draft saved successfully!', 'success');
      }
      navigate('/applicant/dashboard');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Failed to create application';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">New License Application</h1>
        <p className="text-surface-400 text-sm mt-1">Complete all steps to submit your application</p>
      </div>

      {/* Progress Steps */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                i < step ? 'bg-emerald-500 text-white' :
                i === step ? 'bg-gradient-to-br from-primary-500 to-violet-500 text-white shadow-lg shadow-primary-500/30' :
                'bg-surface-700 text-surface-400'
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
              </div>
              <span className={`hidden sm:block text-xs font-medium ${
                i <= step ? 'text-white' : 'text-surface-500'
              }`}>{s.label}</span>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 rounded transition-colors duration-300 ${
                  i < step ? 'bg-emerald-500' : 'bg-surface-700'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-card p-6 animate-fade-in">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Business Details</h2>
            <div>
              <label className="label">Business Name *</label>
              <input value={form.businessName} onChange={(e) => update('businessName', e.target.value)}
                className={`input-field ${errors.businessName ? 'input-error' : ''}`}
                placeholder="e.g., Abyssinia Coffee Exports" />
              {errors.businessName && <p className="text-xs text-red-400 mt-1">{errors.businessName}</p>}
            </div>
            <div>
              <label className="label">Business Address *</label>
              <textarea value={form.businessAddress} onChange={(e) => update('businessAddress', e.target.value)}
                className={`input-field min-h-[80px] resize-none ${errors.businessAddress ? 'input-error' : ''}`}
                placeholder="Full business address" />
              {errors.businessAddress && <p className="text-xs text-red-400 mt-1">{errors.businessAddress}</p>}
            </div>
            <div>
              <label className="label">License Type *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                {LICENSE_TYPES.map((t) => (
                  <button key={t.value} type="button"
                    onClick={() => update('licenseType', t.value)}
                    className={`text-left p-3 rounded-xl border transition-all duration-200 ${
                      form.licenseType === t.value
                        ? 'bg-primary-600/20 border-primary-500/50 text-primary-300'
                        : 'bg-surface-800/50 border-surface-600/30 text-surface-300 hover:border-surface-500'
                    }`}>
                    <p className="text-sm font-medium">{t.label}</p>
                    <p className="text-xs opacity-60 mt-0.5">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Contact Information</h2>
            <div>
              <label className="label">Contact Email *</label>
              <input type="email" value={form.contactEmail} onChange={(e) => update('contactEmail', e.target.value)}
                className={`input-field ${errors.contactEmail ? 'input-error' : ''}`}
                placeholder="business@example.com" />
              {errors.contactEmail && <p className="text-xs text-red-400 mt-1">{errors.contactEmail}</p>}
            </div>
            <div>
              <label className="label">Phone Number *</label>
              <input type="tel" value={form.contactPhone} onChange={(e) => update('contactPhone', e.target.value)}
                className={`input-field ${errors.contactPhone ? 'input-error' : ''}`}
                placeholder="+251 9XX XXX XXX" />
              {errors.contactPhone && <p className="text-xs text-red-400 mt-1">{errors.contactPhone}</p>}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Document Upload</h2>
            <p className="text-sm text-surface-400">Add the names of documents you are submitting with this application.</p>
            <div className="flex gap-2">
              <input value={docInput} onChange={(e) => setDocInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addDoc())}
                className="input-field flex-1" placeholder="e.g., business_plan.pdf" />
              <button type="button" onClick={addDoc} className="btn-secondary whitespace-nowrap">Add</button>
            </div>
            {form.documentNames.length > 0 && (
              <div className="space-y-2">
                {form.documentNames.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between bg-surface-800/50 px-4 py-2.5 rounded-xl border border-surface-700/50">
                    <span className="text-sm text-surface-200 flex items-center gap-2">
                      <FileUp className="w-4 h-4 text-primary-400" /> {doc}
                    </span>
                    <button onClick={() => removeDoc(i)} className="text-xs text-red-400 hover:text-red-300">Remove</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white mb-4">Review & Submit</h2>
            <div className="space-y-3">
              <div className="glass-card p-4 space-y-2">
                <h3 className="text-sm font-semibold text-primary-400">Business Details</h3>
                <p className="text-sm text-surface-200"><span className="text-surface-400">Name:</span> {form.businessName}</p>
                <p className="text-sm text-surface-200"><span className="text-surface-400">Address:</span> {form.businessAddress}</p>
                <p className="text-sm text-surface-200"><span className="text-surface-400">Type:</span> {form.licenseType}</p>
              </div>
              <div className="glass-card p-4 space-y-2">
                <h3 className="text-sm font-semibold text-primary-400">Contact</h3>
                <p className="text-sm text-surface-200"><span className="text-surface-400">Email:</span> {form.contactEmail}</p>
                <p className="text-sm text-surface-200"><span className="text-surface-400">Phone:</span> {form.contactPhone}</p>
              </div>
              <div className="glass-card p-4 space-y-2">
                <h3 className="text-sm font-semibold text-primary-400">Documents ({form.documentNames.length})</h3>
                {form.documentNames.length > 0 ? form.documentNames.map((d, i) => (
                  <p key={i} className="text-sm text-surface-200">• {d}</p>
                )) : <p className="text-sm text-surface-400 italic">No documents added</p>}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button onClick={prev} disabled={step === 0}
          className="btn-secondary flex items-center gap-2 disabled:opacity-30">
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>

        <div className="flex items-center gap-3">
          {step === 3 && (
            <button onClick={() => handleSubmit(true)} disabled={loading}
              className="btn-secondary flex items-center gap-2">
              Save as Draft
            </button>
          )}

          {step < 3 ? (
            <button onClick={next} className="btn-primary flex items-center gap-2">
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={() => handleSubmit(false)} disabled={loading}
              className="btn-success flex items-center gap-2">
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <><Send className="w-4 h-4" /> Submit Application</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
