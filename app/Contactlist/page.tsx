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
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Star,
  AlertCircle,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

// --- Types ---
interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  noCompany?: boolean;
  jobTitle: string;
  phone: string;
  lastVerified: string;
  lastVerifiedAlert?: boolean;
  isPrimary: boolean;
  status: 'Customer' | 'Lead' | 'Active' | 'Inactive';
}

// --- Mock Data ---
const contactsData: Contact[] = [
  { id: '1', name: 'Marcus Aurelius', email: 'marcus.a@stoicenterprises.com', company: 'Stoic Enterprises', jobTitle: 'Chief Strategy Officer', phone: '+1 (555) 302-2142', lastVerified: '2 days ago', isPrimary: true, status: 'Customer' },
  { id: '2', name: 'Lydia Vance', email: 'l.vance@freelance.io', company: 'No Company', noCompany: true, jobTitle: 'Independent Consultant', phone: '+1 (555) 123-4567', lastVerified: '184 days ago', lastVerifiedAlert: true, isPrimary: false, status: 'Lead' },
  { id: '3', name: 'Julian Thorne', email: 'j.thorne@globalit.com', company: 'Global IT Solutions', jobTitle: 'Senior Project Manager', phone: '+1 (555) 704-3128', lastVerified: '10 days ago', isPrimary: true, status: 'Active' },
  { id: '4', name: 'Sarah Jenkins', email: 's.jenkins@innovative.media', company: 'Innovative Media', jobTitle: 'Creative Director', phone: '+1 (555) 890-2104', lastVerified: '45 days ago', isPrimary: false, status: 'Active' },
  { id: '5', name: 'Robert Chen', email: 'robert@pacificlogistics.com', company: 'Pacific Logistics', jobTitle: 'VP Operations', phone: '+1 (555) 234-5789', lastVerified: '89 days ago', isPrimary: false, status: 'Inactive' },
];

export default function ContactsPage() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111827] font-sans antialiased">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-[#0B192C] text-gray-400 flex flex-col justify-between border-r border-gray-800">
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
            <SidebarLink icon={<Users size={18} />} label="Contacts" active />
            <SidebarLink icon={<Handshake size={18} />} label="Partners" />
            <SidebarLink icon={<FileText size={18} />} label="Quote Requests" />
            <SidebarLink icon={<Package size={18} />} label="Products" />
            <SidebarLink icon={<Calendar size={18} />} label="Activities" />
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
              <p className="text-xs text-gray-500">REGIONAL LEAD</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search contacts, deals, or companies..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-medium">Dashboard / Contacts</span>
            <img className="h-7 w-7 rounded-full border border-gray-200" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar" />
          </div>
        </header>

        {/* Content Container */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Header Action Section */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Contacts</h2>
              <p className="text-sm text-gray-500 mt-0.5">Manage your customer relationships and contact intelligence.</p>
            </div>
            <button className="bg-[#115E59] hover:bg-[#134E4A] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm transition-colors">
              <Plus size={16} />
              Add Contact
            </button>
          </div>

          {/* --- STATS CARDS GRID --- */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Contacts" value="12,482" subtitle="+12% from last month" trendUp />
            <StatCard title="Added This Month" value="412" subtitle="Target: 500 contacts" progressBar={82} />
            <StatCard title="Stale Details" value="86" subtitle="Require verification > 90d" alertIcon bgAlert />
            <StatCard title="Without Company" value="24" subtitle="Critical: Orphaned records" alertIcon bgCritical />
          </div>

          {/* --- FILTER & TABLE WRAPPER --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            
            {/* Filters Bar */}
            <div className="p-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 bg-gray-50/50">
              <div className="flex items-center gap-3 flex-1 min-w-[240px]">
                <div className="relative w-full max-w-xs">
                  <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                  <input type="text" placeholder="Search by name, email, or job title..." className="w-full bg-white pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-teal-500" />
                </div>
                <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none">
                  <option>All Companies</option>
                </select>
                <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none">
                  <option>Status: All</option>
                </select>
                <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none">
                  <option>Region: Global</option>
                </select>
              </div>
              <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                <SlidersHorizontal size={14} />
                More Filters
              </button>
            </div>

            {/* Contacts Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase bg-gray-50/70">
                    <th className="p-4 w-10"><input type="checkbox" className="rounded border-gray-300 text-teal-600 focus:ring-teal-500" /></th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Job Title</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Last Verified</th>
                    <th className="p-4 text-center">Primary</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {contactsData.map((contact) => (
                    <tr key={contact.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-4"><input type="checkbox" className="rounded border-gray-300 text-teal-600 focus:ring-teal-500" /></td>
                      <td className="p-4 font-medium text-teal-700 hover:underline cursor-pointer">{contact.name}</td>
                      <td className="p-4 text-gray-500">{contact.email}</td>
                      <td className="p-4">
                        {contact.noCompany ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700">
                            <AlertCircle size={12} /> No Company
                          </span>
                        ) : contact.company}
                      </td>
                      <td className="p-4 text-gray-600">{contact.jobTitle}</td>
                      <td className="p-4 text-gray-500 whitespace-nowrap">{contact.phone}</td>
                      <td className={`p-4 ${contact.lastVerifiedAlert ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                        {contact.lastVerified}
                      </td>
                      <td className="p-4 text-center">
                        {contact.isPrimary && <Star size={16} className="fill-amber-400 text-amber-400 mx-auto" />}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusClasses(contact.status)}`}>
                          {contact.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500 bg-gray-50/30">
              <div>Showing <span className="font-medium text-gray-700">1-5</span> of <span className="font-medium text-gray-700">12,482</span> contacts</div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled><ChevronLeft size={16} /></button>
                <button className="px-3 py-1 border border-teal-600 bg-teal-50 text-teal-700 rounded font-medium">1</button>
                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">2</button>
                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">3</button>
                <span className="px-1">...</span>
                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">2,497</button>
                <button className="p-1.5 border border-gray-200 rounded hover:bg-gray-50"><ChevronRight size={16} /></button>
              </div>
            </div>
          </div>

          {/* --- BOTTOM INSIGHTS CARDS --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Relationship Insight */}
            <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-5 flex gap-4">
              <div className="p-2.5 bg-emerald-100/80 rounded-lg text-emerald-700 h-10 w-10 flex items-center justify-center shrink-0">
                <TrendingUp size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-emerald-900">Relationship Insight</h4>
                <p className="text-sm text-emerald-800/90 mt-1 leading-relaxed">
                  Based on recent activity, <span className="font-semibold">12 contacts</span> at Stoic Enterprises haven't been contacted in 30 days. Consider scheduling a follow-up to maintain account health.
                </p>
                <button className="mt-3 text-xs font-semibold text-emerald-700 underline hover:text-emerald-800">View account report →</button>
              </div>
            </div>

            {/* Data Cleanup Needed */}
            <div className="bg-blue-50/40 border border-blue-100 rounded-xl p-5 flex gap-4">
              <div className="p-2.5 bg-blue-100/80 rounded-lg text-blue-700 h-10 w-10 flex items-center justify-center shrink-0">
                <RefreshCw size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-blue-900">Data Cleanup Needed</h4>
                <p className="text-sm text-blue-800/90 mt-1 leading-relaxed">
                  We found 24 orphaned contact records. Assigning these to a company improves reporting accuracy and ensures proper lead routing.
                </p>
                <button className="mt-3 text-xs font-semibold text-blue-700 underline hover:text-blue-800">Run bulk assignment →</button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

// --- Helper UI Components ---

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon}
      <span>{label}</span>
    </a>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  trendUp?: boolean;
  progressBar?: number;
  alertIcon?: boolean;
  bgAlert?: boolean;
  bgCritical?: boolean;
}

function StatCard({ title, value, subtitle, trendUp, progressBar, alertIcon, bgAlert, bgCritical }: StatCardProps) {
  let cardBg = "bg-white border-gray-200";
  if (bgAlert) cardBg = "bg-amber-50/30 border-amber-200";
  if (bgCritical) cardBg = "bg-red-50/30 border-red-200";

  return (
    <div className={`p-5 rounded-xl border shadow-sm ${cardBg}`}>
      <div className="flex justify-between items-start">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</span>
        {alertIcon && (
          <span className={`p-1 rounded-md ${bgCritical ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
            <AlertCircle size={14} />
          </span>
        )}
        {trendUp && (
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
            ↑ 12%
          </span>
        )}
      </div>
      <div className="text-3xl font-bold tracking-tight mt-2 text-gray-900">{value}</div>
      
      {progressBar ? (
        <div className="mt-3">
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: `${progressBar}%` }}></div>
          </div>
          <p className="text-xs text-gray-500 mt-1.5">{subtitle}</p>
        </div>
      ) : (
        <p className="text-xs text-gray-500 mt-2">{subtitle}</p>
      )}
    </div>
  );
}

function getStatusClasses(status: Contact['status']) {
  switch (status) {
    case 'Customer': return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
    case 'Lead': return 'bg-blue-50 text-blue-700 border border-blue-200';
    case 'Active': return 'bg-teal-50 text-teal-700 border border-teal-200';
    case 'Inactive': return 'bg-gray-100 text-gray-600 border border-gray-200';
  }
}