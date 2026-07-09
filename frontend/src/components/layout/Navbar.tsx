import { useAuth } from '../../context/AuthContext';
import { LogOut, ScrollText, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const roleLabels = {
    APPLICANT: 'Applicant Portal',
    REVIEWER: 'Review Dashboard',
    APPROVER: 'Approval Dashboard',
  };

  return (
    <nav className="sticky top-0 z-40 bg-surface-900/80 backdrop-blur-xl border-b border-surface-700/50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
              <ScrollText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white leading-none">Trade License</h1>
              {user && (
                <span className="text-[10px] font-medium text-primary-400 uppercase tracking-wider">
                  {roleLabels[user.role]}
                </span>
              )}
            </div>
          </Link>

          {user && (
            <div className="hidden sm:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-medium text-white">{user.fullName}</p>
                <p className="text-xs text-surface-400">@{user.username}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                {user.fullName.charAt(0)}
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg hover:bg-surface-700 text-surface-400 hover:text-red-400 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="sm:hidden p-2 rounded-lg hover:bg-surface-700 text-surface-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && user && (
          <div className="sm:hidden pb-4 pt-2 border-t border-surface-700/50 animate-slide-up">
            <div className="flex items-center gap-3 px-2 py-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                {user.fullName.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{user.fullName}</p>
                <p className="text-xs text-surface-400">@{user.username} · {user.role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full mt-2 flex items-center gap-2 px-4 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
