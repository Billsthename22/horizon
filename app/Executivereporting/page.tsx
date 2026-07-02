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
  Search,
  Download,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';

// --- Mock Data ---
const dealVelocityData = [
  { accountName: 'Global Dynamics Inc', currentStage: 'Negotiation', daysInStage: '42 days', status: 'Stalled', velocity: 'slow' },
  { accountName: 'Vortex Systems', currentStage: 'Proposal', daysInStage: '12 days', status: 'Normal', velocity: 'normal' },
  { accountName: 'Blue Horizon Corp', currentStage: 'Discovery', daysInStage: '3 days', status: 'Normal', velocity: 'normal' },
  { accountName: 'Quantum Leap LLC', currentStage: 'Closing', daysInStage: '4 days', status: 'Fast', velocity: 'fast' },
];

const partnerPerformanceData = [
  { name: 'Apex Consulting Group', revenue: '$4,250,000', percentage: 85 },
  { name: 'Stratosphere Partners', revenue: '$3,120,000', percentage: 65 },
  { name: 'Global Reach Inc', revenue: '$2,840,000', percentage: 58 },
  { name: 'TechBridge Solutions', revenue: '$1,950,000', percentage: 40 },
];

export default function ExecutiveReporting() {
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
            <SidebarLink icon={<Handshake size={18} />} label="Partners" />
            <SidebarLink icon={<FileText size={18} />} label="Quote Requests" />
            <SidebarLink icon={<Package size={18} />} label="Products" />
            <SidebarLink icon={<Calendar size={18} />} label="Activities" />
            <SidebarLink icon={<Folder size={18} />} label="Documents" />
            <SidebarLink icon={<Mail size={18} />} label="Email" />
            <SidebarLink icon={<BarChart3 size={18} />} label="Reports" active />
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
              <p className="text-sm font-medium text-white">Alexander Pierre</p>
              <p className="text-xs text-gray-500">VP OF SALES</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search reports or data..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-medium">Reports / Executive Reporting</span>
            <img className="h-7 w-7 rounded-full border border-gray-200" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="Avatar" />
          </div>
        </header>

        {/* Content View Area */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Header Actions */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Executive Reporting</h2>
              <p className="text-xs text-gray-500 mt-0.5">Real-time performance analytics for Q3 Fiscal Year 2026.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center border border-gray-200 bg-white rounded-lg p-0.5 text-xs font-semibold overflow-hidden">
                <button className="px-3 py-1.5 bg-gray-100 text-gray-800 rounded shadow-sm">Q3 2026</button>
                <button className="px-3 py-1.5 text-gray-500 hover:text-gray-800">YTD</button>
              </div>
              <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
                <Download size={14} />
                Export to CSV
              </button>
            </div>
          </div>

          {/* --- TOP HIGH LEVEL KPI STATS --- */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Pipeline Value" value="$42.8M" change="+14%" isPositive />
            <StatCard title="Quota Attainment" value="92.4%" change="+4.2%" isPositive />
            <StatCard title="Average Deal Size" value="$184K" change="-2.1%" isPositive={false} />
            <StatCard title="Active Partners" value="142" change="+12" isPositive textOnlyChange />
          </div>

          {/* --- MAIN CHARTS SECTION ROW --- */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Pipeline Stage Distribution Graphic Wireframe Card */}
            <div className="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Pipeline Stage Distribution</h3>
                <button className="text-gray-400 hover:text-gray-600"><Settings size={14} /></button>
              </div>
              
              {/* Simulated Funnel/Bar Bar Distribution Visualization chart blocks */}
              <div className="grid grid-cols-6 gap-3 items-end h-44 px-2 text-center">
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-600/10 hover:bg-teal-600/20 rounded-t-md h-40 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">PROSPECTING</span>
                </div>
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-600/30 hover:bg-teal-600/40 rounded-t-md h-32 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">QUALIFICATION</span>
                </div>
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-600/50 hover:bg-teal-600/60 rounded-t-md h-24 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">DISCOVERY</span>
                </div>
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-600/70 hover:bg-teal-600/80 rounded-t-md h-20 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">PROPOSAL</span>
                </div>
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-600/90 hover:bg-teal-600 rounded-t-md h-12 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">NEGOTIATION</span>
                </div>
                <div className="space-y-2 flex flex-col items-center">
                  <div className="w-full bg-teal-700 hover:bg-teal-800 rounded-t-md h-6 transition-all"></div>
                  <span className="text-[10px] text-gray-400 font-medium truncate w-full block">CLOSING</span>
                </div>
              </div>
            </div>

            {/* Win/Loss Radial Ring Simulation Gauge Card */}
            <div className="lg:col-span-4 bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex flex-col justify-between">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">Win / Loss Ratio</h3>
              
              <div className="flex flex-col items-center justify-center py-4 relative">
                {/* Simulated circle indicator layout */}
                <div className="w-28 h-28 rounded-full border-8 border-gray-100 flex items-center justify-center relative border-t-emerald-500 border-r-emerald-500">
                  <span className="text-2xl font-black text-gray-900 tracking-tight">68%</span>
                </div>
                <span className="text-[10px] text-gray-400 font-bold tracking-wider uppercase mt-3">WIN RATE</span>
              </div>

              {/* Legend Bottom Row values */}
              <div className="flex items-center justify-around border-t border-gray-100 pt-3 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-gray-500">Won: <strong className="text-gray-900">124</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                  <span className="text-gray-500">Lost: <strong className="text-gray-900">58</strong></span>
                </div>
              </div>
            </div>

          </div>

          {/* --- LOWER TABLES / BREAKDOWN INSIGHTS GRID --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Deal Velocity Tracking Table Grid block container */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
                <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Deal Velocity Analysis</h3>
                <span className="text-[9px] font-bold bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100 uppercase tracking-wider">ATTENTION REQUIRED</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-200 text-[10px] font-bold text-gray-400 bg-gray-50/20 uppercase tracking-wider">
                      <th className="p-3">Account Name</th>
                      <th className="p-3">Current Stage</th>
                      <th className="p-3">Days in Stage</th>
                      <th className="p-3">Velocity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    {dealVelocityData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-gray-50/50">
                        <td className="p-3 text-gray-900 font-bold">{row.accountName}</td>
                        <td className="p-3 text-gray-600">{row.currentStage}</td>
                        <td className={`p-3 ${row.velocity === 'slow' ? 'text-red-600 font-semibold flex items-center gap-1' : 'text-gray-500'}`}>
                          {row.daysInStage} {row.velocity === 'slow' && <AlertCircle size={12} />}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            row.velocity === 'slow' ? 'bg-red-50 text-red-700' : 
                            row.velocity === 'fast' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Partner Performance Lead Contribution Matrix Table block component */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col justify-between">
              <div>
                <div className="p-4 border-b border-gray-200 bg-gray-50/50">
                  <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Partner Performance</h3>
                </div>
                
                <div className="p-4 space-y-4">
                  {partnerPerformanceData.map((partner, pIdx) => (
                    <div key={pIdx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-gray-900">{partner.name}</span>
                        <span className="text-gray-500 font-semibold">{partner.revenue}</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-teal-600 h-2 rounded-full" style={{ width: `${partner.percentage}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3 border-t border-gray-100 bg-gray-50/30 text-center">
                <button className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center justify-center gap-1 mx-auto">
                  View All 142 Partners <ChevronRight size={14} />
                </button>
              </div>
            </div>

          </div>

          {/* --- DEEP BLUE AI DRIVEN FORWARD METRIC PROJECTOR PROMO CARD --- */}
          <div className="bg-[#0B192C] text-white rounded-xl p-6 relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1 relative z-10">
              <span className="text-[10px] tracking-widest font-black text-blue-400 uppercase bg-blue-900/40 px-2 py-0.5 rounded border border-blue-800/60 inline-block">AI PREDICTION MODEL</span>
              <h4 className="text-base font-bold tracking-tight">Q4 Projected Growth +22%</h4>
              <p className="text-xs text-gray-400 max-w-2xl leading-relaxed">
                Based on historical pipeline velocity and current partner lead conversion rates, Project Horizon is on track to exceed year-end targets by <span className="text-white font-semibold">$1.4M</span> if closing velocity remains stable.
              </p>
            </div>
            
            <div className="shrink-0 text-right relative z-10">
              <div className="text-2xl font-black text-emerald-400 tracking-tight flex items-center gap-1 md:justify-end">
                $124.5M <ArrowUpRight size={20} />
              </div>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">EST. ANNUAL REVENUE</span>
            </div>
          </div>

          {/* Data Freshness Indicator Anchor Bar */}
          <div className="pt-2 text-center">
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
              DATA FRESHNESS • Last updated: Today, 10:39 AM (WAT)
            </span>
          </div>

        </div>
      </main>
    </div>
  );
}

// --- Inner Core Modular UI Subcomponents ---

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
  change: string;
  isPositive: boolean;
  textOnlyChange?: boolean;
}

function StatCard({ title, value, change, isPositive, textOnlyChange }: StatCardProps) {
  return (
    <div className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{title}</span>
      <div className="flex items-end justify-between mt-3">
        <div className="text-2xl font-black tracking-tight text-gray-900">{value}</div>
        
        {textOnlyChange ? (
          <span className="text-[10px] font-bold text-gray-400">
            {change} new
          </span>
        ) : (
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5 ${
            isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
          }`}>
            {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {change}
          </span>
        )}
      </div>
    </div>
  );
}