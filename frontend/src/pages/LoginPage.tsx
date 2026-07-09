import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { authApi } from '../api/auth';
import { ScrollText, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await authApi.login(username, password);
      login(data);
      showToast(`Welcome back, ${data.fullName}!`, 'success');
      const routes: Record<string, string> = {
        APPLICANT: '/applicant/dashboard',
        REVIEWER: '/officer/review-queue',
        APPROVER: '/officer/approval-queue',
      };
      navigate(routes[data.role] || '/');
    } catch (err: any) {
      const msg = err.response?.data?.detail || err.response?.data?.message || 'Login failed';
      setError(msg);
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
          <h1 className="text-2xl font-bold text-white">Trade License System</h1>
          <p className="text-surface-400 mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-3 rounded-xl text-sm animate-slide-up">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="username" className="label">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              placeholder="Enter username"
              required
              autoFocus
            />
          </div>

          <div>
            <label htmlFor="password" className="label">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pr-12"
                placeholder="Enter password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-white transition-colors"
              >
                {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : 'Sign In'}
          </button>

          <p className="text-center text-sm text-surface-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium">
              Create one
            </Link>
          </p>
        </form>

        <div className="mt-6 glass-card p-4">
          <p className="text-xs text-surface-400 text-center mb-2 font-medium">Demo Credentials (dev profile)</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {['applicant', 'reviewer', 'approver'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => { setUsername(u); setPassword('password123'); }}
                className="text-xs bg-surface-700/50 hover:bg-surface-600/50 rounded-lg py-1.5 text-surface-300 hover:text-white transition-colors capitalize"
              >
                {u}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
