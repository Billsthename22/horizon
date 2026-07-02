'use client'
import React from 'react';
import { 
  LayoutDashboard, ShieldCheck, ShieldAlert, Settings, HelpCircle, LifeBuoy,
  Search, Plus, ChevronLeft, ChevronRight, UserCheck, Key, Mail, ToggleLeft, ToggleRight
} from 'lucide-react';

interface UserRow {
  name: string;
  email: string;
  role: 'ADMINISTRATOR' | 'SALES MANAGER' | 'AUDITOR' | 'STANDARD USER';
  team: string;
  status: 'Active' | 'Inactive';
}

const userDirectoryData: UserRow[] = [
  { name: 'Jane Doe', email: 'jane.doe@horizon.io', role: 'ADMINISTRATOR', team: 'Global Ops', status: 'Active' },
  { name: 'Marcus Knight', email: 'm.knight@horizon.io', role: 'SALES MANAGER', team: 'North America', status: 'Active' },
  { name: 'Sarah Lim', email: 's.lim@horizon.io', role: 'AUDITOR', team: 'Legal & Risk', status: 'Inactive' },
  { name: 'Riley West', email: 'r.west@horizon.io', role: 'STANDARD USER', team: 'Customer Success', status: 'Active' },
];

export default function UserAdministration() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111827] font-sans antialiased">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0B192C] text-gray-400 flex flex-col justify-between border-r border-gray-800 shrink-0">
        <div>
          <div className="p-6 flex items-center gap-3 border-b border-gray-800">
            <div className="h-8 w-8 bg-teal-600 rounded flex items-center justify-center text-white font-bold text-sm">🎛️</div>
            <div>
              <h1 className="text-white font-semibold text-sm leading-tight">Project Horizon</h1>
              <span className="text-xs text-gray-500">SYSTEM CONSOLE</span>
            </div>
          </div>
          <nav className="p-4 space-y-1">
            <SidebarLink icon={<LayoutDashboard size={18} />} label="System Dashboard" />
            <SidebarLink icon={<UserCheck size={18} />} label="User Management" active />
            <SidebarLink icon={<Key size={18} />} label="Access Keys" />
            <SidebarLink icon={<Settings size={18} />} label="System Settings" />
          </nav>
        </div>
        <div className="p-4 border-t border-gray-800 flex items-center gap-3">
          <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="Admin avatar" />
          <div><p className="text-sm font-medium text-white">Alexander Wright</p><p className="text-xs text-gray-500">ROOT ADMIN</p></div>
        </div>
      </aside>

      {/* Main Workspace Frame */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search for users, teams, or roles..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
            <Plus size={14} /> Create User
          </button>
        </header>

        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          <div>
            <h2 className="text-xl font-bold text-gray-900">User Administration</h2>
            <p className="text-xs text-gray-500 mt-0.5">Manage global system access, define organizational security roles, and monitor status updates across core groups.</p>
          </div>

          {/* Quick Metrics Cluster */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <AdminStatCard title="Total Users" value="1,284" subtitle="+12% this month" />
            <AdminStatCard title="Active Now" value="412" subtitle="Currently logged in" isGreen />
            <AdminStatCard title="System Roles" value="8" subtitle="Configured permissions" />
            <AdminStatCard title="Pending Invite" value="23" subtitle="Awaiting action" isBadgeAlert />
          </div>

          {/* Administration Registry Grid */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">User Directory</h3>
              <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-0.5 text-xs font-semibold overflow-hidden">
                <button className="px-2.5 py-1 bg-gray-100 rounded text-gray-800 shadow-sm">All Users</button>
                <button className="px-2.5 py-1 text-gray-500 hover:text-gray-800">Pending</button>
                <button className="px-2.5 py-1 text-gray-500 hover:text-gray-800">Deactivated</button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[10px] font-bold text-gray-400 bg-gray-50/30 uppercase tracking-wider">
                    <th className="p-4 w-10"><input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" /></th>
                    <th className="p-4">User Details</th>
                    <th className="p-4">Role Hierarchy</th>
                    <th className="p-4">Team</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs font-medium">
                  {userDirectoryData.map((user, uIdx) => (
                    <tr key={uIdx} className="hover:bg-gray-50/40 transition-colors">
                      <td className="p-4"><input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" /></td>
                      <td className="p-4">
                        <p className="text-gray-900 font-bold">{user.name}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5 font-mono">{user.email}</p>
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-wider ${getRoleBadgeStyle(user.role)}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600 font-semibold">{user.team}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5 cursor-pointer">
                          {user.status === 'Active' ? (
                            <>
                              <ToggleRight size={20} className="text-emerald-600" />
                              <span className="text-xs text-gray-700 font-bold">Active</span>
                            </>
                          ) : (
                            <>
                              <ToggleLeft size={20} className="text-gray-300" />
                              <span className="text-xs text-gray-400 font-medium">Inactive</span>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-right space-x-2 text-[11px]">
                        <button className="text-blue-600 hover:underline font-bold">Change Role</button>
                        <span className="text-gray-300">|</span>
                        <button className="text-red-600 hover:underline font-bold">Deactivate</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500 bg-gray-50/30">
              <div>Showing 1-4 of 1,284 entries</div>
              <div className="flex items-center gap-1">
                <button className="p-1 border border-gray-200 rounded disabled:opacity-50" disabled><ChevronLeft size={14} /></button>
                <button className="px-2 py-0.5 border border-blue-600 bg-blue-50 text-blue-700 rounded font-medium">1</button>
                <button className="p-1 border border-gray-200 rounded"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-teal-600/10 text-teal-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon} <span className="text-xs">{label}</span>
    </a>
  );
}

function AdminStatCard({ title, value, subtitle, isGreen, isBadgeAlert }: { title: string, value: string, subtitle: string, isGreen?: boolean, isBadgeAlert?: boolean }) {
  return (
    <div className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{title}</span>
        <div className={`text-2xl font-black mt-1 tracking-tight ${isGreen ? 'text-emerald-600' : 'text-gray-900'}`}>{value}</div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-[10px] text-gray-400 font-medium">{subtitle}</span>
        {isBadgeAlert && <span className="text-[9px] font-bold bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded border border-amber-200 animate-pulse">Action Pending</span>}
      </div>
    </div>
  );
}

function getRoleBadgeStyle(role: UserRow['role']) {
  switch (role) {
    case 'ADMINISTRATOR': return 'bg-purple-50 text-purple-700 border border-purple-100';
    case 'SALES MANAGER': return 'bg-blue-50 text-blue-700 border border-blue-100';
    case 'AUDITOR': return 'bg-amber-50 text-amber-700 border border-amber-100';
    default: return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
}