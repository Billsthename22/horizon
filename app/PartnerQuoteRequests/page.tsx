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
  Clock,
  AlertTriangle,
  Zap,
  TrendingUp,
  LayoutGrid,
  List
} from 'lucide-react';

// --- Types ---
interface QuoteRequest {
  linkedDeal: string;
  partnerName: string;
  status: 'Requested' | 'Received' | 'Expired';
  requestedAt: string;
  expectedBy: string;
  expectedByAlert?: boolean;
  receivedAt: string | '—';
  quoteAmount: string | '—';
  normalizedAmount: string;
}

// --- Mock Data ---
const quoteRequestsData: QuoteRequest[] = [
  { linkedDeal: 'DL-2023-891', partnerName: 'Nexus Logistics Ltd', status: 'Requested', requestedAt: 'Oct 24, 2023', expectedBy: 'Oct 28, 2023', expectedByAlert: true, receivedAt: '—', quoteAmount: '—', normalizedAmount: '0.00' },
  { linkedDeal: 'DL-2023-832', partnerName: 'Sterling Power Corp', status: 'Received', requestedAt: 'Oct 20, 2023', expectedBy: 'Oct 30, 2023', receivedAt: 'Oct 25, 2023', quoteAmount: '$14,250.00', normalizedAmount: '11,252,500.00' },
  { linkedDeal: 'DL-2023-815', partnerName: 'Global Freight Systems', status: 'Expired', requestedAt: 'Oct 13, 2023', expectedBy: 'Oct 14, 2023', receivedAt: '—', quoteAmount: '—', normalizedAmount: '0.00' },
  { linkedDeal: 'DL-2023-911', partnerName: 'Alpha Construction', status: 'Requested', requestedAt: 'Oct 28, 2023', expectedBy: 'Nov 02, 2023', receivedAt: '—', quoteAmount: '—', normalizedAmount: '0.00' },
  { linkedDeal: 'DL-2023-772', partnerName: 'Horizon Infrastructure', status: 'Received', requestedAt: 'Sep 20, 2023', expectedBy: 'Sep 23, 2023', receivedAt: 'Sep 22, 2023', quoteAmount: '€42,000.00', normalizedAmount: '38,120,900.00' },
];

export default function PartnerQuoteRequests() {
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
            <SidebarLink icon={<Users size={18} />} label="Contacts" />
            <SidebarLink icon={<Handshake size={18} />} label="Partners" />
            <SidebarLink icon={<FileText size={18} />} label="Quote Requests" active />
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
            <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="User Profile" />
            <div>
              <p className="text-sm font-medium text-white">Marcus K. Chan</p>
              <p className="text-xs text-gray-500">REGIONAL ADMIN</p>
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
            <input type="text" placeholder="Search for quotes, partners, or deals..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-medium">Partners / Quote Requests</span>
            <button className="bg-[#115E59] hover:bg-[#134E4A] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
              <Plus size={14} />
              Create New Request
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Header Action Section */}
          <div>
            <h2 className="text-xl font-bold text-gray-900">Quote Requests</h2>
            <p className="text-xs text-gray-500 mt-0.5">Manage and track outstanding partner quotations across all active deals.</p>
          </div>

          {/* --- STATS CARDS GRID --- */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Requests" value="128" subtitle="+12% vs last month" trendUp />
            <StatCard title="Pending (Requested)" value="42" subtitle="Awaiting partner response" icon={<Clock size={16} className="text-amber-600" />} bgAlert />
            <StatCard title="Overdue Quotes" value="18" subtitle="Critical follow-up required" icon={<AlertTriangle size={16} className="text-red-600" />} bgCritical />
            <StatCard title="Avg. Response Time" value="4.2 days" subtitle="-0.8d from last week" trendUp textGreen />
          </div>

          {/* --- FILTER & TABLE WRAPPER --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            
            {/* Table Control/Filter Bar */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-end gap-2 bg-gray-50/50">
              <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-white">
                <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded"><LayoutGrid size={16} /></button>
                <button className="p-1.5 bg-gray-100 text-gray-700 rounded shadow-inner"><List size={16} /></button>
              </div>
              <button className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50">
                <SlidersHorizontal size={14} />
                Filter
              </button>
            </div>

            {/* Quote Requests Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] font-semibold text-gray-500 uppercase bg-gray-50/70 tracking-wider">
                    <th className="p-4">Linked Deal</th>
                    <th className="p-4">Partner Name</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Requested At</th>
                    <th className="p-4">Expected By</th>
                    <th className="p-4">Received At</th>
                    <th className="p-4">Quote Amount</th>
                    <th className="p-4 text-right">Normalized (NGN)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {quoteRequestsData.map((quote, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-4 font-medium text-emerald-700 hover:underline cursor-pointer whitespace-nowrap">{quote.linkedDeal}</td>
                      <td className="p-4 font-medium text-gray-900">{quote.partnerName}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${getStatusClasses(quote.status)}`}>
                          <span className={`w-1 h-1 rounded-full ${getStatusDotClass(quote.status)}`}></span>
                          {quote.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-500 whitespace-nowrap">{quote.requestedAt}</td>
                      <td className={`p-4 whitespace-nowrap ${quote.expectedByAlert ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                        {quote.expectedBy}
                      </td>
                      <td className="p-4 text-gray-500 whitespace-nowrap">{quote.receivedAt}</td>
                      <td className="p-4 font-medium text-gray-900 whitespace-nowrap">{quote.quoteAmount}</td>
                      <td className="p-4 text-right text-gray-600 font-mono font-medium">{quote.normalizedAmount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500 bg-gray-50/30">
              <div>Showing <span className="font-medium text-gray-700">5</span> of <span className="font-medium text-gray-700">128</span> requests</div>
              <div className="flex items-center gap-1">
                <button className="p-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled><ChevronLeft size={14} /></button>
                <button className="px-2 py-0.5 border border-teal-600 bg-teal-50 text-teal-700 rounded font-medium">1</button>
                <button className="px-2 py-0.5 border border-gray-200 rounded hover:bg-gray-50">2</button>
                <button className="px-2 py-0.5 border border-gray-200 rounded hover:bg-gray-50">3</button>
                <span className="px-1">...</span>
                <button className="px-2 py-0.5 border border-gray-200 rounded hover:bg-gray-50">26</button>
                <button className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronRight size={14} /></button>
              </div>
            </div>
          </div>

          {/* --- BOTTOM DASHBOARD INSIGHTS --- */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Vendor Efficiency Tip */}
            <div className="md:col-span-7 bg-gray-50 border border-gray-200 rounded-xl p-5 flex gap-4">
              <div className="p-2.5 bg-teal-50 text-teal-700 border border-teal-100 rounded-full h-10 w-10 flex items-center justify-center shrink-0">
                <TrendingUp size={18} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">Vendor Efficiency Tip</h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Sterling Power Corp responds <span className="font-semibold text-gray-900">2x faster</span> than the average partner. Consider routing high-priority electrical quotes to them to reduce overall deal cycle time.
                </p>
                <button className="mt-2.5 text-xs font-semibold text-teal-700 hover:text-teal-800 transition-colors">View Partner Insights →</button>
              </div>
            </div>

            {/* Automate Requests Promo Card */}
            <div className="md:col-span-5 bg-[#0B192C] text-white rounded-xl p-5 relative overflow-hidden flex flex-col justify-between">
              {/* Background Accent Icon decoration */}
              <div className="absolute right-[-10px] top-[-10px] text-gray-800 opacity-20 pointer-events-none">
                <Zap size={120} />
              </div>
              
              <div className="relative z-10">
                <h4 className="font-bold text-sm">Automate Requests</h4>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
                  Tired of manual follow-ups? Enable auto-reminders for partners who haven't responded within 48 hours of your request.
                </p>
              </div>
              
              <div className="mt-4 relative z-10">
                <button className="bg-white hover:bg-gray-100 text-[#0B192C] px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm transition-colors">
                  Enable Auto-Follow
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

// --- Helper Layout Elements ---

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon}
      <span className="text-xs">{label}</span>
    </a>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  trendUp?: boolean;
  textGreen?: boolean;
  icon?: React.ReactNode;
  bgAlert?: boolean;
  bgCritical?: boolean;
}

function StatCard({ title, value, subtitle, trendUp, textGreen, icon, bgAlert, bgCritical }: StatCardProps) {
  let cardBg = "bg-white border-gray-200";
  if (bgAlert) cardBg = "bg-amber-50/30 border-amber-200";
  if (bgCritical) cardBg = "bg-red-50/30 border-red-200";

  return (
    <div className={`p-4 rounded-xl border shadow-sm ${cardBg}`}>
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{title}</span>
        {icon && <span className="p-1 rounded bg-white border border-gray-100">{icon}</span>}
        {trendUp && !textGreen && (
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
            ↑ 12% vs last month
          </span>
        )}
      </div>
      <div className={`text-2xl font-bold tracking-tight mt-1.5 ${textGreen ? 'text-emerald-600' : 'text-gray-900'}`}>
        {value}
      </div>
      {!trendUp && <p className="text-[10px] text-gray-500 mt-1">{subtitle}</p>}
      {trendUp && textGreen && <p className="text-[10px] text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}

function getStatusClasses(status: QuoteRequest['status']) {
  switch (status) {
    case 'Requested': return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Received': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Expired': return 'bg-red-50 text-red-700 border-red-200';
  }
}

function getStatusDotClass(status: QuoteRequest['status']) {
  switch (status) {
    case 'Requested': return 'bg-amber-500';
    case 'Received': return 'bg-emerald-500';
    case 'Expired': return 'bg-red-500';
  }
}