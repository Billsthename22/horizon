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
  Save,
  RotateCcw,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Globe,
  Coins
} from 'lucide-react';

// --- Types ---
interface PipelineStage {
  id: string;
  name: string;
  probability: number;
  slaLimit: string;
}

interface StageMapping {
  legacyValue: string;
  currentTargetStage: string;
  validationRule: string;
  status: 'valid' | 'warning';
}

// --- Mock Data ---
const pipelineStagesData: PipelineStage[] = [
  { id: '1', name: 'Lead Inbound', probability: 10, slaLimit: '24 Hours' },
  { id: '2', name: 'Qualified Prospect', probability: 35, slaLimit: '48 Hours' },
  { id: '3', name: 'Proposal Sent', probability: 65, slaLimit: '72 Hours' },
];

const legacyMappingsData: StageMapping[] = [
  { legacyValue: 'OLD_PROSPECT', currentTargetStage: 'Lead Inbound', validationRule: 'Mandatory Email, Phone', status: 'valid' },
  { legacyValue: 'MEETING_HELD', currentTargetStage: 'Qualified Prospect', validationRule: 'Notes > 50 chars', status: 'valid' },
  { legacyValue: 'QUOTE_WAITING', currentTargetStage: 'Proposal Sent', validationRule: 'None', status: 'warning' },
];

export default function SystemSettings() {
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
            <SidebarLink icon={<BarChart3 size={18} />} label="Reports" />
            <SidebarLink icon={<Settings size={18} />} label="Settings" active />
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          <SidebarLink icon={<HelpCircle size={18} />} label="Help Center" />
          <SidebarLink icon={<LifeBuoy size={18} />} label="Support" />
          <div className="flex items-center gap-3 pt-2">
            <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Admin Profile" />
            <div>
              <p className="text-sm font-medium text-white">System Admin</p>
              <p className="text-xs text-gray-500">GLOBAL CONSOLE</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN WORKSPACE --- */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search system settings..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors">
              <RotateCcw size={14} />
              Discard Changes
            </button>
            <button className="bg-[#115E59] hover:bg-[#134E4A] text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors">
              <Save size={14} />
              Save Configuration
            </button>
          </div>
        </header>

        {/* Configurations Body Content Wrapper */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Component Introduction Info Title */}
          <div>
            <h2 className="text-xl font-bold text-gray-900">System Settings</h2>
            <p className="text-xs text-gray-500 mt-0.5">Global platform initialization parameters and core CRM workflow orchestration engine.</p>
          </div>

          {/* --- SECTION 1: GLOBAL SYSTEM CONFIGURATION BLOCK --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <Globe size={16} className="text-teal-700" />
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">System Configuration</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Default Currency Selection Dropdown Field */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide flex items-center gap-1">
                  <Coins size={12} /> Default Currency
                </label>
                <select className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs font-medium text-gray-800 focus:ring-1 focus:ring-teal-600 focus:border-teal-600 focus:outline-none cursor-pointer shadow-sm">
                  <option>USD - United States Dollar</option>
                  <option>EUR - Euro</option>
                  <option>GBP - British Pound</option>
                </select>
              </div>

              {/* Timezone Configuration Input Element Selector Option */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">System Timezone</label>
                <select className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs font-medium text-gray-800 focus:ring-1 focus:ring-teal-600 focus:border-teal-600 focus:outline-none cursor-pointer shadow-sm">
                  <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                  <option>(GMT+01:00) West African Time (WAT)</option>
                  <option>(GMT+00:00) Greenwich Mean Time (GMT)</option>
                </select>
              </div>

              {/* Standard Date Presentation Formats Component Wrapper Selector */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Date Format</label>
                <select className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs font-medium text-gray-800 focus:ring-1 focus:ring-teal-600 focus:border-teal-600 focus:outline-none cursor-pointer shadow-sm">
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          {/* --- SECTION 2: PIPELINE CONFIGURATION BUILDER STEPS --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-teal-600 animate-pulse"></div>
                <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Pipeline Configuration</h3>
              </div>
              <button className="text-xs font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 px-2 py-1 hover:bg-teal-50 rounded transition-colors">
                <Plus size={14} /> Add New Stage
              </button>
            </div>

            {/* Pipeline Step Parameters Fields Grid dynamic render */}
            <div className="space-y-3">
              {pipelineStagesData.map((stage) => (
                <div key={stage.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-gray-50/50 p-3 rounded-lg border border-gray-100 group hover:border-gray-300 transition-colors">
                  
                  {/* Name field input parameters configurations */}
                  <div className="md:col-span-5 space-y-1">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Stage Name</span>
                    <input type="text" defaultValue={stage.name} className="w-full bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-teal-600" />
                  </div>

                  {/* Operational Probability target coefficient value weights percentages input field wrapper box */}
                  <div className="md:col-span-3 space-y-1">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Probability</span>
                    <div className="relative flex items-center">
                      <input type="number" defaultValue={stage.probability} className="w-full bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs font-bold text-teal-700 focus:outline-none focus:border-teal-600" />
                      <span className="absolute right-2.5 text-xs font-bold text-gray-400">%</span>
                    </div>
                  </div>

                  {/* Core Service SLA metrics configurations inputs variables properties fields */}
                  <div className="md:col-span-3 space-y-1">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">SLA Limit</span>
                    <input type="text" defaultValue={stage.slaLimit} className="w-full bg-white border border-gray-200 rounded px-2.5 py-1.5 text-xs font-medium text-gray-600 focus:outline-none focus:border-teal-600" />
                  </div>

                  {/* Control modifier actionable controls panel block items elements */}
                  <div className="md:col-span-1 flex justify-end items-center gap-1 pt-4 md:pt-0">
                    <button className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors"><Edit2 size={12} /></button>
                    <button className="p-1 text-gray-400 hover:text-red-600 rounded hover:bg-red-50 transition-colors"><Trash2 size={12} /></button>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* --- SECTION 3: LEGACY SYSTEM STAGE DATA COMPATIBILITY ROUTINE MAPS --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50/40">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Legacy Stage Mapping</h3>
              <span className="text-[9px] font-bold bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100 uppercase tracking-wider">V2.0 Compatibility</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-[10px] font-bold text-gray-400 uppercase bg-gray-50/70 tracking-wider">
                    <th className="p-3.5">Legacy Value</th>
                    <th className="p-3.5">Current Target Stage</th>
                    <th className="p-3.5">Validation Rule</th>
                    <th className="p-3.5 w-24">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {legacyMappingsData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-3.5 font-mono text-gray-500 font-bold">{row.legacyValue}</td>
                      <td className="p-3.5 text-gray-900 font-semibold">
                        <span className="inline-block bg-teal-50 text-teal-800 text-[11px] px-2 py-0.5 rounded font-bold border border-teal-100/50">
                          {row.currentTargetStage}
                        </span>
                      </td>
                      <td className="p-3.5 text-gray-600 text-[11px]">{row.validationRule}</td>
                      <td className="p-3.5">
                        {row.status === 'valid' ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 font-bold text-[10px]">
                            <CheckCircle2 size={12} /> Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-500 font-bold text-[10px]">
                            <XCircle size={12} /> Missing Link
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

// --- Sidebar Navigation Element Module Helper Link Wrapper ---
function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon}
      <span className="text-xs">{label}</span>
    </a>
  );
}