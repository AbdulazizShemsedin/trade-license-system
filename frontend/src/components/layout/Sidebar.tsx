import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard, FilePlus, ClipboardCheck, ShieldCheck, FileSearch
} from 'lucide-react';

export default function Sidebar() {
  const { user } = useAuth();
  if (!user) return null;

  const navItems = {
    APPLICANT: [
      { to: '/applicant/dashboard', icon: LayoutDashboard, label: 'My Applications' },
      { to: '/applicant/new-application', icon: FilePlus, label: 'New Application' },
    ],
    REVIEWER: [
      { to: '/officer/review-queue', icon: ClipboardCheck, label: 'Review Queue' },
      { to: '/officer/all', icon: FileSearch, label: 'All Applications' },
    ],
    APPROVER: [
      { to: '/officer/approval-queue', icon: ShieldCheck, label: 'Approval Queue' },
      { to: '/officer/all', icon: FileSearch, label: 'All Applications' },
    ],
  };

  const items = navItems[user.role] || [];

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 border-r border-surface-700/50 bg-surface-900/40 p-4">
      <nav className="space-y-1 flex-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-600/20 text-primary-300 border border-primary-500/30 shadow-lg shadow-primary-500/10'
                  : 'text-surface-400 hover:text-white hover:bg-surface-700/50'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
