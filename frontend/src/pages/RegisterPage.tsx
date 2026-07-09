import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authApi } from '../api/auth';
import { ScrollText, Eye, EyeOff } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({
    username: '', email: '', password: '', fullName: '', role: 'APPLICANT',
  });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    try {
      const { data } = await authApi.register(form);
      login(data);
      showToast('Account created successfully!', 'success');
      const routes: Record<string, string> = {
        APPLICANT: '/applicant/dashboard',
        REVIEWER: '/officer/review-queue',
        APPROVER: '/officer/approval-queue',
      };
      navigate(routes[data.role] || '/');
    } catch (err: any) {
      const problem = err.response?.data;
      if (problem?.fieldErrors) {
        setErrors(problem.fieldErrors);
      } else {
        setErrors({ general: problem?.detail || 'Registration failed' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface-950">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950/50 via-surface-950 to-violet-950/30" />

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-primary-500/30">
            <ScrollText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Account</h1>
          <p className="text-surface-400 mt-1">Join the Trade License System</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-4">
          {errors.general && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm animate-slide-up">
              {errors.general}
            </div>
          )}

          <div>
            <label htmlFor="reg-fullname" className="label">Full Name</label>
            <input id="reg-fullname" type="text" value={form.fullName} onChange={(e) => update('fullName', e.target.value)}
              className={`input-field ${errors.fullName ? 'input-error' : ''}`} placeholder="Your full name" required />
            {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="reg-username" className="label">Username</label>
            <input id="reg-username" type="text" value={form.username} onChange={(e) => update('username', e.target.value)}
              className={`input-field ${errors.username ? 'input-error' : ''}`} placeholder="Choose a username" required />
            {errors.username && <p className="text-xs text-red-400 mt-1">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="reg-email" className="label">Email</label>
            <input id="reg-email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)}
              className={`input-field ${errors.email ? 'input-error' : ''}`} placeholder="you@example.com" required />
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="reg-password" className="label">Password</label>
            <div className="relative">
              <input id="reg-password" type={showPw ? 'text' : 'password'} value={form.password}
                onChange={(e) => update('password', e.target.value)}
                className={`input-field pr-12 ${errors.password ? 'input-error' : ''}`}
                placeholder="Min 6 characters" required minLength={6} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-white transition-colors">
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="reg-role" className="label">Role</label>
            <select id="reg-role" value={form.role} onChange={(e) => update('role', e.target.value)}
              className="input-field">
              <option value="APPLICANT">Applicant — Apply for licenses</option>
              <option value="REVIEWER">Reviewer — Review submissions</option>
              <option value="APPROVER">Approver — Approve / reject</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating account...
              </span>
            ) : 'Create Account'}
          </button>

          <p className="text-center text-sm text-surface-400">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
