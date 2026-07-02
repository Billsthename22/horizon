'use client'
import React from 'react';
import { 
  LayoutDashboard, 
  DollarSign, 
  Building2, 
  Users, 
  Handshake, 
  FileText, 
  Package, 
  Calendar, 
  Folder, 
  Mail, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LifeBuoy,
  Plus,
  Search,
  MoreVertical,
  Phone,
  FileSignature,
  MailWarning,
  Users2,
  LayoutGrid,
  CheckCircle2,
  Clock
} from 'lucide-react';

// --- Types ---
interface ActivityCard {
  id: string;
  type: 'Call' | 'Document' | 'Email' | 'Meeting' | 'Task';
  title: string;
  associatedWith: string;
  description: string;
  badges: string[];
  isHighPriority?: boolean;
  statusText?: string;
  statusVariant?: 'progress' | 'overdue' | 'upcoming' | 'pending';
  assigneeName: string;
  assigneeAvatar: string;
  dueDateText: string;
}

// --- Mock Data ---
const activitiesData: ActivityCard[] = [
  {
    id: '1',
    type: 'Call',
    title: 'Follow-up Call: Q3 Proposal',
    associatedWith: 'Global Tech Solutions',
    description: 'Discuss the updated pricing structure for the enterprise license agreement.',
    badges: ['IN PROGRESS', 'HIGH PRIORITY'],
    isHighPriority: true,
    statusText: 'TODAY, 2:30 PM',
    statusVariant: 'progress',
    assigneeName: 'David Chen',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    dueDateText: 'TODAY, 2:30 PM'
  },
  {
    id: '2',
    type: 'Document',
    title: 'Review Legal Documents',
    associatedWith: 'Nexus Corp Contract',
    description: 'Complete the final review of the non-disclosure agreements and the master service terms.',
    badges: ['CRITICAL'],
    statusText: 'EXPIRED 2 DAYS AGO',
    statusVariant: 'overdue',
    assigneeName: 'Alex Sterling',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    dueDateText: 'EXPIRED 2 DAYS AGO'
  },
  {
    id: '3',
    type: 'Email',
    title: 'Welcome Email Sequence',
    associatedWith: 'New Leads - North America',
    description: 'Prepare and schedule the automated welcome sequence for the incoming inbound pipeline.',
    badges: ['UPCOMING'],
    statusText: 'TOMORROW, 9:00 AM',
    statusVariant: 'upcoming',
    assigneeName: 'Sarah Jenkins',
    assigneeAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    dueDateText: 'TOMORROW, 9:00 AM'
  },
  {
    id: '4',
    type: 'Meeting',
    title: 'Quarterly Sales Review',
    associatedWith: 'Board of Directors',
    description: 'Strategic planning session to review Q2 performance and align on targets.',
    badges: ['SCHEDULED'],
    statusText: 'FRIDAY, 11:00 AM',
    statusVariant: 'pending',
    assigneeName: 'Alex Sterling',
    assigneeAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    dueDateText: 'FRIDAY, 11:00 AM'
  },
  {
    id: '5',
    type: 'Task',
    title: 'Update CRM Dashboard',
    associatedWith: 'Internal Operations',
    description: 'Refactor the lead conversion widgets to include new source attribution data metrics.',
    badges: ['PENDING'],
    statusText: 'FRIDAY, 4:00 PM',
    statusVariant: 'pending',
    assigneeName: 'David Chen',
    assigneeAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    dueDateText: 'FRIDAY, 4:00 PM'
  }
];

export default function ActivitiesPage() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111827] font-sans antialiased">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-[#0B192C] text-gray-400 flex flex-col justify-between border-r border-gray-800 shrink-0">
        <div>
          {/* Logo Section */}
          <div className="p-6 flex items-center gap-3 border-b border-gray-800">
            <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">PH</div>
            <div>
              <h1 className="text-white font-semibold text-sm leading-tight">Project Horizon</h1>
              <span className="text-xs text-gray-500">EXPAND CRM</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <SidebarLink icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <SidebarLink icon={<DollarSign size={18} />} label="Deals" />
            <SidebarLink icon={<Building2 size={18} />} label="Companies" />
            <SidebarLink icon={<Users size={18} />} label="Contacts" />
            <SidebarLink icon={<Calendar size={18} />} label="Activities" active />
            <SidebarLink icon={<Package size={18} />} label="Products" />
            <SidebarLink icon={<Folder size={18} />} label="Documents" />
            <SidebarLink icon={<Mail size={18} />} label="Email" />
            <SidebarLink icon={<BarChart3 size={18} />} label="Reports" />
            <SidebarLink icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          <SidebarLink icon={<HelpCircle size={18} />} label="Help Center" />
          <SidebarLink icon={<LifeBuoy size={18} />} label="Support" />
          <div className="flex items-center gap-3 pt-2">
            <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="User Profile" />
            <div>
              <p className="text-sm font-medium text-white">Alex Sterling</p>
              <p className="text-xs text-gray-500">ADMIN MANAGER</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search activities, tasks, or entities..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden text-xs font-medium">
              <button className="px-3 py-1.5 bg-white text-gray-700 border-r border-gray-200 hover:bg-gray-50">Today</button>
              <button className="px-3 py-1.5 bg-white text-gray-700 border-r border-gray-200 hover:bg-gray-50">Upcoming</button>
              <button className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100/70">Overdue</button>
            </div>
            <button className="bg-[#115E59] hover:bg-[#134E4A] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
              <Plus size={14} />
              Create Activity
            </button>
          </div>
        </header>

        {/* Content Wrapper */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Header Description Title */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Activities</h2>
              <p className="text-xs text-gray-500 mt-0.5">Manage your tasks, follow-ups, and calendar events.</p>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                <span className="text-gray-400 font-medium">TYPE:</span>
                <select className="bg-transparent font-semibold text-gray-700 focus:outline-none cursor-pointer">
                  <option>All Activities</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                <span className="text-gray-400 font-medium">STATUS:</span>
                <select className="bg-transparent font-semibold text-gray-700 focus:outline-none cursor-pointer">
                  <option>Open</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5">
                <span className="text-gray-400 font-medium">PRIORITY:</span>
                <select className="bg-transparent font-semibold text-gray-700 focus:outline-none cursor-pointer">
                  <option>Any</option>
                </select>
              </div>

              <button className="text-teal-700 hover:text-teal-800 font-medium px-2 py-1.5">Clear all filters</button>
            </div>
          </div>

          {/* --- ACTIVITIES GRID LAYOUT --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activitiesData.map((activity) => (
              <div key={activity.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden group">
                
                {/* Upper Details Row */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg border shrink-0 ${getActivityIconStyle(activity.type)}`}>
                        {getActivityIcon(activity.type)}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-gray-900 group-hover:text-teal-700 transition-colors leading-snug">{activity.title}</h4>
                        <p className="text-[11px] font-medium text-gray-400 mt-0.5">{activity.associatedWith}</p>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-50"><MoreVertical size={16} /></button>
                  </div>

                  {/* Body description content text */}
                  <p className="text-xs text-gray-600 mt-4 leading-relaxed line-clamp-3">
                    {activity.description}
                  </p>

                  {/* Dynamic Inner Badges tags segment block */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {activity.badges.map((badge, bIdx) => (
                      <span key={bIdx} className={`text-[9px] font-bold tracking-wider px-2 py-0.5 rounded ${getBadgeStyle(badge)}`}>
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Lower Card Action Base Footer Bar panel */}
                <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img className="h-6 w-6 rounded-full object-cover border border-gray-100" src={activity.assigneeAvatar} alt={activity.assigneeName} />
                    <span className="text-[11px] font-medium text-gray-500">{activity.assigneeName}</span>
                  </div>
                  <div className={`text-[10px] font-bold tracking-tight px-2 py-1 rounded-md ${getStatusTextVariantStyle(activity.statusVariant)}`}>
                    {activity.statusText}
                  </div>
                </div>

              </div>
            ))}

            {/* --- CREATE NEW ACTIVITY BOX DASHDOTTED PLACEHOLDER --- */}
            <button className="border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 hover:bg-gray-50 hover:border-gray-300 transition-all p-5 flex flex-col items-center justify-center min-h-[220px] group text-center">
              <div className="h-10 w-10 rounded-full border-2 border-dashed border-gray-300 text-gray-400 flex items-center justify-center group-hover:scale-110 group-hover:border-teal-600 group-hover:text-teal-600 transition-transform">
                <Plus size={20} />
              </div>
              <span className="text-sm font-bold text-gray-700 mt-3 group-hover:text-teal-700 transition-colors">New Activity</span>
              <p className="text-[11px] text-gray-400 mt-0.5 max-w-[180px]">Quickly add a call, meeting, or task</p>
            </button>
          </div>

        </div>

        {/* --- FLOATING FLOATING ACTION BUTTON BUTTON --- */}
        <button className="absolute bottom-6 right-6 h-12 w-12 rounded-full bg-[#115E59] text-white flex items-center justify-center shadow-lg hover:bg-[#134E4A] hover:scale-105 transition-all">
          <Plus size={22} />
        </button>

      </main>
    </div>
  );
}

// --- Helper Components & Style Providers ---

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon}
      <span className="text-xs">{label}</span>
    </a>
  );
}

function getActivityIcon(type: ActivityCard['type']) {
  switch (type) {
    case 'Call': return <Phone size={14} />;
    case 'Document': return <FileSignature size={14} />;
    case 'Email': return <MailWarning size={14} />;
    case 'Meeting': return <Users2 size={14} />;
    case 'Task': return <CheckCircle2 size={14} />;
  }
}

function getActivityIconStyle(type: ActivityCard['type']) {
  switch (type) {
    case 'Call': return 'bg-blue-50 text-blue-600 border-blue-100';
    case 'Document': return 'bg-amber-50 text-amber-600 border-amber-100';
    case 'Email': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
    case 'Meeting': return 'bg-purple-50 text-purple-600 border-purple-100';
    case 'Task': return 'bg-teal-50 text-teal-600 border-teal-100';
  }
}

function getBadgeStyle(badge: string) {
  switch (badge) {
    case 'IN PROGRESS': return 'bg-blue-50 text-blue-700 border border-blue-100';
    case 'HIGH PRIORITY': return 'bg-red-50 text-red-700 border border-red-100';
    case 'CRITICAL': return 'bg-amber-50 text-amber-700 border border-amber-100';
    case 'UPCOMING': return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
    default: return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
}

function getStatusTextVariantStyle(variant: ActivityCard['statusVariant']) {
  switch (variant) {
    case 'progress': return 'bg-gray-50 text-gray-500 border border-gray-100';
    case 'overdue': return 'bg-red-50 text-red-600 font-semibold border border-red-100';
    case 'upcoming': return 'bg-indigo-50/50 text-indigo-600';
    default: return 'bg-gray-50 text-gray-400';
  }
}