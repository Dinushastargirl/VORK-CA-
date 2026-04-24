/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  LayoutDashboard, 
  CalendarRange, 
  CreditCard, 
  TrendingUp, 
  Settings,
  LogOut,
  Building2
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Daily Pulse', href: '/pulse', icon: TrendingUp },
  { name: 'Employees', href: '/employees', icon: Users },
  { name: 'Leaves', href: '/leaves', icon: CalendarRange },
  { name: 'Payroll', href: '/payroll', icon: CreditCard },
  { name: 'Performance', href: '/performance', icon: TrendingUp },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-sidebar-bg text-white h-screen fixed left-0 top-0 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3 border-b border-gray-800">
        <Building2 className="text-primary w-8 h-8" />
        <span className="text-xl font-bold tracking-tight">Nexus HR</span>
      </div>

      <nav className="flex-1 p-4 space-y-1 sidebar-scroll overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
              ${isActive 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'text-gray-400 hover:bg-sidebar-hover hover:text-white'}
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-800 space-y-1">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-400 hover:bg-sidebar-hover hover:text-white rounded-lg transition-all">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 transition-all rounded-lg"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>

      <div className="p-4 mb-4 mx-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
        <p className="text-xs text-gray-500 mb-1">Signed in as</p>
        <p className="text-sm font-semibold truncate text-white">{user?.name || 'Guest'}</p>
        <p className="text-[10px] uppercase font-bold tracking-wider text-primary mt-1">{user?.role}</p>
      </div>
    </aside>
  );
}
