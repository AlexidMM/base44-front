import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { LayoutDashboard, CalendarDays, LogOut, ChevronRight } from 'lucide-react';

const navItems = (t) => [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: t.admin.sidebar.dashboard },
  { to: '/admin/appointments', icon: CalendarDays, label: t.admin.sidebar.appointments },
];

export default function AdminSidebar() {
  const { t } = useLang();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-64 bg-[#0A0C10] border-r border-[#F9F9F7]/5 flex flex-col z-40">
      {/* Logo */}
      <div className="px-6 h-16 flex items-center border-b border-[#F9F9F7]/5">
        <Link to="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#C5A059] rounded-sm flex items-center justify-center">
            <span className="text-[#0A0C10] font-display text-sm font-bold leading-none">S</span>
          </div>
          <span className="font-display text-base font-semibold tracking-tight text-[#F9F9F7]">SOVEREIGN</span>
        </Link>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems(t).map((item) => {
          const isActive = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 weighted-glide group
                ${isActive
                  ? 'bg-[#F9F9F7]/8 text-[#F9F9F7]'
                  : 'text-[#F9F9F7]/40 hover:text-[#F9F9F7]/70 hover:bg-[#F9F9F7]/3'
                }
              `}
            >
              <item.icon className={`w-4 h-4 ${isActive ? 'text-[#C5A059]' : ''}`} strokeWidth={1.5} />
              {item.label}
              {isActive && <ChevronRight className="w-3 h-3 ml-auto text-[#C5A059]" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-6">
        <button
          onClick={() => navigate('/admin')}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm font-medium text-[#F9F9F7]/30 hover:text-[#F9F9F7]/60 hover:bg-[#F9F9F7]/3 transition-all duration-300 weighted-glide"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          {t.admin.sidebar.logout}
        </button>
      </div>
    </aside>
  );
}