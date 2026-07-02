'use client';

import React, { useState } from 'react';

import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  ChevronRight,
  AlertTriangle,
  ArrowUpRight,
  Calendar,
  Search,
  Settings,
  CircleHelp
} from 'lucide-react';

export default function ProjectHorizonDashboard() {
  // State hook safely managed inside the functional component body
  const [activeNav, setActiveNav] = useState('Dashboard');

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans antialiased text-slate-800">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- MAIN MAIN PANEL --- */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Header Panel */}
        <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search accounts, contacts..." 
              className="w-full pl-10 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-slate-500 hover:text-slate-700"><CircleHelp size={18} /></button>
            <button className="text-slate-500 hover:text-slate-700"><Settings size={18} /></button>
            <button className="bg-slate-900 text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-slate-800 transition-colors">
              Quick Action
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Inner Panel Content */}
        <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
          
          {/* Dashboard Context Title */}
          <div>
            <h1 className="text-xl font-bold text-slate-900">Project Horizon Dashboard</h1>
            <p className="text-xs text-slate-500 mt-0.5">Overview of your assigned portfolio health and upcoming actions.</p>
          </div>

          {/* Strategic KPI Summary Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <KpiCard label="Customers Assigned" value="42" />
            <KpiCard label="Accounts At Risk" value="3" highlightColor="text-red-600" alertBubble />
            <KpiCard label="Renewals Due (90D)" value="8" />
            <KpiCard label="Active Onboardings" value="12" />
            <KpiCard label="Avg Health Score" value="84" suffix="/ 100" subtext="● Good" />
            <KpiCard label="Renew Pipeline" value="$240k" />
          </div>

          {/* Secondary Layer Blocks: Health Summary, Critical Accounts, Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Portfolio Health Summary Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Portfolio Health</h3>
              
              <div className="flex-1 flex flex-col items-center justify-center py-6">
                <div className="w-28 h-28 rounded-full border-[10px] border-slate-100 relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-[10px] border-emerald-500 border-t-transparent border-r-transparent rotate-45"></div>
                  <div className="absolute inset-0 rounded-full border-[10px] border-amber-500 border-b-transparent border-l-transparent -rotate-45"></div>
                  <div className="text-center">
                    <span className="block text-2xl font-bold text-slate-800">42</span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 text-center border-t border-slate-100 pt-4 text-xs font-semibold">
                <div>
                  <span className="block text-emerald-600 text-sm">32</span>
                  <span className="text-[10px] text-slate-400 font-normal">● Healthy</span>
                </div>
                <div className="border-x border-slate-100">
                  <span className="block text-amber-600 text-sm">7</span>
                  <span className="text-[10px] text-slate-400 font-normal">● Warning</span>
                </div>
                <div>
                  <span className="block text-red-600 text-sm">3</span>
                  <span className="text-[10px] text-slate-400 font-normal">● Critical</span>
                </div>
              </div>
            </div>

            {/* Critical Risk Accounts Feed Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <AlertTriangle size={14} className="text-amber-500" />
                  <span>Critical Accounts</span>
                </h3>
                <button className="text-xs text-blue-600 font-medium hover:underline">View All</button>
              </div>

              <div className="space-y-2 flex-1 overflow-y-auto pr-1">
                <CriticalAccountRow name="Acme Corp" reason="Renewal in 14 days" score="34" relativeTime="2 days ago" actionText="Log Call" />
                <CriticalAccountRow name="Global Tech" reason="Usage Drop (-30%)" score="51" relativeTime="5 days ago" actionText="Schedule Review" />
                <CriticalAccountRow name="Stark Ind." reason="Support Escalation" score="45" relativeTime="Today" actionText="Check Ticket" />
              </div>
            </div>

            {/* Live Milestone Customer Timeline Feed Block */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Customer Timeline</h3>
              
              <div className="relative pl-6 space-y-4 flex-1 before:absolute before:bottom-2 before:top-2 before:left-2 before:w-0.5 before:bg-slate-100">
                <TimelineNode 
                  title="Email Sent" 
                  subtitle="Follow-up sent to Cyberdyne systems regarding integration status." 
                  time="10:42 AM" 
                  badge="Cyberdyne" 
                  color="bg-blue-500" 
                />
                <TimelineNode 
                  title="Health Drop" 
                  subtitle="Global Tech health metric reduced from warning down to critical." 
                  time="9:15 AM" 
                  badge="Global Tech" 
                  color="bg-red-500" 
                />
              </div>
            </div>

          </div>

          {/* Kanban Process Block: Active Onboardings workflow tracking layout */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Onboarding</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Kanban Track Column 1 */}
              <div className="bg-slate-50/70 p-3 rounded-lg border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1 pb-1">
                  <span>PLANNING (2)</span>
                </div>
                <KanbanCard clientName="Oceanic Airlines" metric="$120,000 ARR" badgeText="Kickoff Due" badgeColor="bg-amber-100 text-amber-800" />
                <KanbanCard clientName="Initech" metric="$45,000 ARR" />
              </div>

              {/* Kanban Track Column 2 */}
              <div className="bg-slate-50/70 p-3 rounded-lg border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1 pb-1">
                  <span>KICKOFF (1)</span>
                </div>
                <KanbanCard clientName="Umbrella Corp" metric="$310,000 ARR" />
              </div>

              {/* Kanban Track Column 3 */}
              <div className="bg-slate-50/70 p-3 rounded-lg border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500 px-1 pb-1">
                  <span>IMPLEMENTATION (2)</span>
                </div>
                <KanbanCard clientName="Tyrell Corp" metric="$85,000 ARR" progress={75} />
                <KanbanCard clientName="Weyland-Yutani" metric="$520,000 ARR" progress={40} />
              </div>
            </div>
          </div>

          {/* Data Tables Block: Upcoming Renewals (90 Days) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Upcoming Renewals (90 Days)</h3>
              <button className="text-xs text-blue-600 font-medium hover:underline flex items-center space-x-0.5">
                <span>View Full Pipeline</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-semibold bg-slate-50/50">
                    <th className="py-2.5 px-4">Customer</th>
                    <th className="py-2.5 px-4">ARR</th>
                    <th className="py-2.5 px-4">Health</th>
                    <th className="py-2.5 px-4">Renewal Date</th>
                    <th className="py-2.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <TableRow name="Wayne Enterprises" arr="$120,000" health="82" date="Oct 15, 2024" status="Negotiating" statusStyle="bg-blue-50 text-blue-700 border-blue-200" />
                  <TableRow name="Ocp" arr="$45,000" health="52" date="Nov 02, 2024" status="At Risk" statusStyle="bg-red-50 text-red-700 border-red-200" />
                  <TableRow name="Cyberdyne" arr="$210,000" health="91" date="Dec 10, 2024" status="Committed" statusStyle="bg-emerald-50 text-emerald-700 border-emerald-200" />
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

{/* --- ISOLATED DASHBOARD SUB-COMPONENTS --- */}

function KpiCard({ label, value, highlightColor = 'text-slate-900', suffix = '', subtext = '', alertBubble = false }: { label: string; value: string; highlightColor?: string; suffix?: string; subtext?: string; alertBubble?: boolean }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between relative overflow-hidden">
      {alertBubble && (
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
      )}
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider line-clamp-1">{label}</span>
      <div className="mt-2 flex items-baseline space-x-0.5">
        <span className={`text-xl font-bold tracking-tight ${highlightColor}`}>{value}</span>
        {suffix && <span className="text-[11px] text-slate-400 font-medium ml-0.5">{suffix}</span>}
      </div>
      {subtext && <p className="text-[10px] font-semibold text-emerald-600 mt-1">{subtext}</p>}
    </div>
  );
}

function CriticalAccountRow({ name, reason, score, relativeTime, actionText }: { name: string; reason: string; score: string; relativeTime: string; actionText: string }) {
  return (
    <div className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50/50 transition-colors">
      <div className="space-y-0.5">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-800">{name}</span>
          <span className="bg-red-50 text-red-700 text-[9px] font-bold px-1.5 py-0.5 rounded border border-red-100">
            {score}
          </span>
        </div>
        <p className="text-[10px] text-slate-400 font-medium">{reason}</p>
      </div>
      <div className="text-right flex flex-col items-end space-y-1">
        <span className="text-[9px] text-slate-400">{relativeTime}</span>
        <button className="text-[10px] font-semibold text-blue-600 hover:underline flex items-center space-x-0.5">
          <span>{actionText}</span>
          <ArrowUpRight size={10} />
        </button>
      </div>
    </div>
  );
}

function TimelineNode({ title, subtitle, time, badge, color }: { title: string; subtitle: string; time: string; badge: string; color: string }) {
  return (
    <div className="relative text-xs space-y-1">
      <span className={`absolute -left-[22px] top-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ring-2 ring-offset-0 ring-slate-100 ${color}`}></span>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-slate-800">{title}</span>
        <span className="text-[10px] text-slate-400">{time}</span>
      </div>
      <p className="text-slate-500 text-[11px] leading-relaxed">{subtitle}</p>
      <span className="inline-block bg-slate-100 text-slate-600 text-[9px] font-medium px-1.5 py-0.5 rounded mt-1">
        {badge}
      </span>
    </div>
  );
}

function KanbanCard({ clientName, metric, badgeText = '', badgeColor = '', progress = null }: { clientName: string; metric: string; badgeText?: string; badgeColor?: string; progress?: number | null }) {
  return (
    <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-2 shadow-sm hover:shadow transition-shadow">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold text-slate-800">{clientName}</span>
      </div>
      <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
        <span>{metric}</span>
      </div>
      
      {progress !== null && (
        <div className="space-y-1 pt-1">
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="text-[9px] text-slate-400 block text-right">{progress}% Complete</span>
        </div>
      )}

      {badgeText && (
        <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded ${badgeColor}`}>
          {badgeText}
        </span>
      )}
    </div>
  );
}

function TableRow({ name, arr, health, date, status, statusStyle }: { name: string; arr: string; health: string; date: string; status: string; statusStyle: string }) {
  const healthNum = parseInt(health);
  const healthColor = healthNum > 80 ? 'text-emerald-600' : healthNum > 60 ? 'text-amber-500' : 'text-red-600';

  return (
    <tr className="hover:bg-slate-50/40 transition-colors">
      <td className="py-3 px-4 font-medium text-slate-900">{name}</td>
      <td className="py-3 px-4 text-slate-500">{arr}</td>
      <td className={`py-3 px-4 font-bold ${healthColor}`}>● {health}</td>
      <td className="py-3 px-4 text-slate-400 font-medium">
        <span className="inline-flex items-center space-x-1">
          <Calendar size={12} />
          <span>{date}</span>
        </span>
      </td>
      <td className="py-3 px-4 text-right">
        <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border ${statusStyle}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}