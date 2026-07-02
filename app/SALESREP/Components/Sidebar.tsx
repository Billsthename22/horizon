'use client';

import React from 'react';
import Link from 'next/link'; // Import Link
import { usePathname } from 'next/navigation'; // Import hook to track active route
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  FileText,
  UserCheck,
  HeartPulse,
  TrendingUp,
  BarChart3,
  Activity,
  Bell,
  User
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname(); 
  const navItems = [
    { label: 'Dashboard', path: '/SALESREP/Dashboard', icon: <LayoutDashboard size={16} /> },
    { label: 'Customers', path: '/SALESREP/Customers', icon: <Users size={16} /> },
    { label: 'Projects', path: '/SALESREP/Projects', icon: <FolderKanban size={16} /> },
    { label: 'Contracts', path: '/SALESREP/Contracts', icon: <FileText size={16} /> },
    { label: 'Onboarding', path: '/SALESREP/Onboarding', icon: <UserCheck size={16} /> },
    { label: 'Customer Health', path: '/SALESREP/Customerhealth', icon: <HeartPulse size={16} /> },
    { label: 'Renewals', path: '/SALESREP/Renewal', icon: <TrendingUp size={16} /> },
    { label: 'QBRs', path: '/SALESREP/qbrs', icon: <BarChart3 size={16} /> },
    { label: 'Activities', path: '/SALESREP/Activity', icon: <Activity size={16} /> },
    { label: 'Reports', path: '/SALESREP/Reports', icon: <BarChart3 size={16} /> },
  ];
  return (
    <aside className="w-64 bg-white border-r border-[#e2e8f0] flex flex-col justify-between shrink-0 p-5 h-full">
      <div>
        <div className="flex items-center space-x-3 px-1 py-1 mb-6">
          <div className="w-7 h-7 rounded-lg bg-[#0f172a] flex items-center justify-center text-white font-extrabold text-xs shadow-sm">SW</div>
          <div>
            <h2 className="text-sm font-bold text-[#0f172a] tracking-tight leading-none">SuccessWorkspace</h2>
            <span className="text-[11px] text-[#94a3b8] font-semibold mt-1 block">Enterprise CSM</span>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.path; // Check if current path matches item path
            return (
              <Link
                key={item.label}
                href={item.path}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-bold transition-all text-left ${
                  active
                    ? 'bg-[#f1f5f9] text-[#0f172a]'
                    : 'text-[#64748b] hover:bg-[#f8fafc] hover:text-[#0f172a]'
                }`}
              >
                <span className={active ? 'text-[#0f172a]' : 'text-[#94a3b8]'}>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      
      {/* Footer Links remain as Links too */}
      <div className="space-y-1 border-t border-[#f1f5f9] pt-4">
        <Link href="/SALESREP/Notifications" className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-bold text-[#64748b] hover:bg-[#f8fafc] text-left">
          <Bell size={16} className="text-[#94a3b8]" /> <span>Notifications</span>
        </Link>
        <Link href="/SALESREP/Profile" className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-bold text-[#64748b] hover:bg-[#f8fafc] text-left">
          <User size={16} className="text-[#94a3b8]" /> <span>Profile</span>
        </Link>
      </div>
    </aside>
  );
}