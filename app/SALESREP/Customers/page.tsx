'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Settings, 
  CircleHelp,
  SlidersHorizontal,
  Download,
  Plus,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  ArrowLeft,
  Calendar,
  ExternalLink,
  MessageSquare,
  FileSignature,
  AlertCircle,
  CheckCircle2,
  ChevronRightSquare
} from 'lucide-react';

interface CustomerData {
  companyName: string;
  industryInfo: string;
  healthScore: number;
  healthState: 'Healthy' | 'Warning' | 'Critical';
  contactName: string;
  contactRole: string;
  phaseText: string;
  progressValue: number;
  renewalDateStr: string;
  daysRemainingText: string;
  arrValueStr: string;
  summaryText: string;
}

const MOCK_CUSTOMERS: Record<string, CustomerData> = {
  "Acme Corp": {
    companyName: "Acme Corp",
    industryInfo: "SaaS • North America",
    healthScore: 82,
    healthState: "Healthy",
    contactName: "Jane Doe",
    contactRole: "Customer Success Manager",
    phaseText: "Completed",
    progressValue: 100,
    renewalDateStr: "Dec 12",
    daysRemainingText: "94 days left",
    arrValueStr: "$120,000",
    summaryText: "Acme Corp is a leading provider of innovative widget solutions for the manufacturing sector. They have been a customer since Q2 2021 and are highly engaged with our core product suite. Their primary objective is to scale their internal operations using our API integrations to reduce manual data entry by 40% over the next fiscal year."
  },
  "Globex Inc": {
    companyName: "Globex Inc",
    industryInfo: "Fintech • EMEA",
    healthScore: 58,
    healthState: "Warning",
    contactName: "John Smith",
    contactRole: "Account Executive",
    phaseText: "Phase 2",
    progressValue: 65,
    renewalDateStr: "Dec 01",
    daysRemainingText: "92 days left",
    arrValueStr: "$250,000",
    summaryText: "Globex Inc specializes in international payment clearing infrastructures. They recently completed automated data migration milestones but are currently flagging high drop-offs in platform usage telemetry over the trailing 30 days."
  }
};

export default function CustomerWorkspaceManager() {
  const [activeNav, setActiveNav] = useState('Customers');
  const [selectedHealth, setSelectedHealth] = useState('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedRenewal, setSelectedRenewal] = useState('Any');
  const [activeCustomer, setActiveCustomer] = useState<string | null>(null);

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans antialiased text-slate-800">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- MAIN DISPLAY CANVAS --- */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Top Header */}
        <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder={activeCustomer ? `Search within ${activeCustomer}...` : "Search customers..."}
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

        {activeCustomer && MOCK_CUSTOMERS[activeCustomer] ? (
          
          /* ================= VIEW 1: CUSTOMER DETAILS PAGE ================= */
          <div className="p-8 max-w-7xl w-full mx-auto space-y-5 animate-in fade-in duration-100">
            
            {/* Nav Back Header */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setActiveCustomer(null)}
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors group"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>SuccessWorkspace</span>
              </button>
            </div>

            {/* Account Strategic Matrix Header Plate */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-bold text-slate-900">{MOCK_CUSTOMERS[activeCustomer].companyName}</h1>
                  <span className="bg-slate-100 border border-slate-200 text-slate-500 text-[10px] font-semibold px-1.5 py-0.5 rounded">
                    Enterprise
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-400">
                  <span className="flex items-center space-x-1.5">
                    <span className="text-emerald-500 text-sm">●</span>
                    <span className="text-slate-500">Health</span>
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-emerald-100">Good</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1 text-slate-500">
                    <Calendar size={13} className="mr-0.5" />
                    <span>Renewal</span>
                    <span className="text-slate-800 font-semibold ml-0.5">
                      {MOCK_CUSTOMERS[activeCustomer].renewalDateStr} ({MOCK_CUSTOMERS[activeCustomer].daysRemainingText})
                    </span>
                  </span>
                  <span>•</span>
                  <span className="text-slate-500">
                    ARR <span className="text-slate-800 font-bold ml-0.5">{MOCK_CUSTOMERS[activeCustomer].arrValueStr}</span>
                  </span>
                </div>
              </div>

              {/* Action Toolbar Header */}
              <div className="flex flex-wrap items-center gap-2">
                <button className="inline-flex items-center space-x-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                  <ExternalLink size={13} />
                  <span>Schedule Meeting</span>
                </button>
                <button className="inline-flex items-center space-x-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                  <MessageSquare size={13} />
                  <span>Log Activity</span>
                </button>
                <button className="inline-flex items-center space-x-1 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors">
                  <FileSignature size={13} />
                  <span>Create Renewal</span>
                </button>
              </div>
            </div>

            {/* Split Details Dynamic Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Blocks Column (2/3 Width) */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Executive Segment Briefing */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company Summary</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {MOCK_CUSTOMERS[activeCustomer].summaryText}
                  </p>
                </div>

                {/* Licenses & Entitlement Utilization */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Products Owned</h3>
                    <button className="text-[11px] text-blue-600 font-bold hover:underline">Manage Entitlements</button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border border-slate-200/60 rounded-xl p-4 bg-slate-50/30 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">Horizon Core</h4>
                          <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Active • 500 Licenses</span>
                        </div>
                        <span className="text-xs font-bold text-blue-600">82% Utilization</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full rounded-full" style={{ width: '82%' }}></div>
                      </div>
                    </div>

                    <div className="border border-slate-200/60 rounded-xl p-4 bg-slate-50/30 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">API Access</h4>
                          <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">Active • Enterprise Tier</span>
                        </div>
                        <span className="text-xs font-bold text-blue-600">45% Utilization</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subscription Legal Contract Boundaries */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Contract</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1 text-xs">
                    <div>
                      <span className="block text-[10px] font-medium text-slate-400 uppercase tracking-tight">Start Date</span>
                      <span className="text-xs font-bold text-slate-800 mt-1 block">Jan 1, 2024</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-400 uppercase tracking-tight">End Date</span>
                      <span className="text-xs font-bold text-slate-800 mt-1 block">Dec 31, 2024</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-400 uppercase tracking-tight">Billing Cycle</span>
                      <span className="text-xs font-bold text-slate-800 mt-1 block">Annual</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-medium text-slate-400 uppercase tracking-tight">Payment Term</span>
                      <span className="text-xs font-bold text-slate-800 mt-1 block">Net 30</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Context Panels Column (1/3 Width) */}
              <div className="space-y-6">
                
                {/* Strategic Relationship Stakeholders */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Relationship Team</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 pb-2.5 border-b border-slate-100">
                      <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs">JD</div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">{MOCK_CUSTOMERS[activeCustomer].contactName}</span>
                        <span className="block text-[10px] text-slate-400 font-medium">{MOCK_CUSTOMERS[activeCustomer].contactRole}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs">SM</div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Sam Miller</span>
                        <span className="block text-[10px] text-slate-400 font-medium">Account Executive</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-1 text-[10px] font-medium text-slate-400 border-t border-slate-100">
                    Last activity: 2 days ago
                  </div>
                </div>

                {/* Open Critical Escalations / Action Items */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                      <AlertCircle size={13} className="text-amber-500" />
                      <span>Open Issues</span>
                    </h3>
                    <span className="bg-slate-100 text-slate-600 font-bold text-[10px] px-1.5 py-0.5 rounded">2 Total</span>
                  </div>

                  <div className="space-y-2 pt-1 text-xs">
                    <div className="p-2 border border-slate-100 bg-slate-50/50 rounded-lg space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">API Rate Limiting</span>
                        <span className="text-[9px] bg-red-50 text-red-600 border border-red-100 px-1 rounded font-bold">HIGH</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">Customer experiencing 429s during peak sync intervals.</p>
                    </div>

                    <div className="p-2 border border-slate-100 bg-slate-50/50 rounded-lg space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-800">SSO Configuration</span>
                        <span className="text-[9px] bg-slate-100 text-slate-600 border border-slate-200 px-1 rounded font-bold">LOW</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">Need assistance updating SAML cert configurations.</p>
                    </div>
                  </div>
                </div>

                {/* Immediate Next Milestone Target */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 shadow-sm">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Next Milestone</h3>
                  <div className="flex items-start space-x-3 pt-1 text-xs">
                    <CheckCircle2 size={16} className="text-blue-500 mt-0.5 shrink-0" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800 leading-tight">Phase 2 Rollout</h4>
                      <p className="text-[11px] text-slate-400 font-medium">Expected Nov 15</p>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed pt-1">Expand platform adoption to the European division approx. 200 new seats.</p>
                      <button className="text-[10px] text-blue-600 font-bold hover:underline flex items-center space-x-0.5 pt-1">
                        <span>View Project Plan</span>
                        <ChevronRightSquare size={10} className="ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        ) : (
          
          /* ================= VIEW 2: PRIMARY MASTER CUSTOMER DIRECTORY ================= */
          <div className="p-8 max-w-7xl w-full mx-auto space-y-6 animate-in fade-in duration-100">
            
            {/* Header Directory Info Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">Customers</h1>
                <p className="text-xs text-slate-500 mt-0.5">Manage and monitor your portfolio health.</p>
              </div>
              <div className="flex items-center space-x-2 self-end sm:self-auto">
                <button className="inline-flex items-center space-x-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                  <Download size={14} />
                  <span>Export</span>
                </button>
                <button className="inline-flex items-center space-x-1.5 bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                  <Plus size={14} />
                  <span>Add Customer</span>
                </button>
              </div>
            </div>

            {/* Structured Filters Ribbon */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center space-x-1.5 text-slate-400 text-xs font-semibold uppercase tracking-wider pr-2 border-r border-slate-200 h-5">
                  <SlidersHorizontal size={12} />
                  <span>Filters</span>
                </div>

                <div className="flex items-center space-x-2">
                  <label className="text-xs font-medium text-slate-400">Health:</label>
                  <select 
                    value={selectedHealth} 
                    onChange={(e) => setSelectedHealth(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-700 py-1 px-2.5 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All</option>
                    <option value="Healthy">Healthy</option>
                    <option value="Warning">Warning</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <label className="text-xs font-medium text-slate-400">Industry:</label>
                  <select 
                    value={selectedIndustry} 
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-700 py-1 px-2.5 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All</option>
                    <option value="SaaS">SaaS</option>
                    <option value="Fintech">Fintech</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <label className="text-xs font-medium text-slate-400">Renewal:</label>
                  <select 
                    value={selectedRenewal} 
                    onChange={(e) => setSelectedRenewal(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-md text-xs font-medium text-slate-700 py-1 px-2.5 focus:outline-none cursor-pointer"
                  >
                    <option value="Any">Any Window</option>
                    <option value="90D">Next 90 Days</option>
                  </select>
                </div>
              </div>

              <button 
                onClick={() => { setSelectedHealth('All'); setSelectedIndustry('All'); setSelectedRenewal('Any'); }}
                className="text-xs text-slate-400 hover:text-slate-600 font-medium transition-colors"
              >
                Clear All
              </button>
            </div>

            {/* Main Directory Table Component */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-semibold bg-slate-50/70">
                      <th className="py-3 px-6 w-80">Company</th>
                      <th className="py-3 px-6 w-36">Health</th>
                      <th className="py-3 px-6 w-44">Primary Contact</th>
                      <th className="py-3 px-6 w-48">Implementation</th>
                      <th className="py-3 px-6 w-40">Renewal Date</th>
                      <th className="py-3 px-6 w-32">ARR</th>
                      <th className="py-3 px-6 text-center w-20">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    
                    <CustomerDirectoryRow 
                      {...MOCK_CUSTOMERS["Acme Corp"]}
                      onSelect={() => setActiveCustomer("Acme Corp")}
                    />

                    <CustomerDirectoryRow 
                      {...MOCK_CUSTOMERS["Globex Inc"]}
                      onSelect={() => setActiveCustomer("Globex Inc")}
                    />

                  </tbody>
                </table>
              </div>

              <div className="bg-slate-50/50 px-6 py-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">Showing 1 to 2 of 42 customers</span>
                <div className="flex items-center space-x-1">
                  <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-400 hover:bg-slate-50 disabled:opacity-50 transition-colors" disabled>
                    <ChevronLeft size={14} />
                  </button>
                  <button className="p-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition-colors">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}

{/* --- ISOLATED UTILITY STRUCTURAL SUB-COMPONENTS --- */}

interface CustomerRowProps extends CustomerData {
  onSelect: () => void;
}

function CustomerDirectoryRow({
  companyName,
  industryInfo,
  healthScore,
  healthState,
  contactName,
  contactRole,
  phaseText,
  progressValue,
  renewalDateStr,
  daysRemainingText,
  arrValueStr,
  onSelect
}: CustomerRowProps) {
  
  const healthStyles = {
    Healthy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Warning: 'bg-amber-50 text-amber-700 border-amber-200',
    Critical: 'bg-red-50 text-red-700 border-red-200'
  };

  const progressBarColors = progressValue === 100 ? 'bg-emerald-500' : 'bg-blue-600';

  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      
      <td className="py-4 px-6">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 rounded bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
            {companyName.charAt(0)}
          </div>
          <div>
            <button 
              onClick={onSelect}
              className="block text-xs font-bold text-slate-900 hover:text-blue-600 hover:underline text-left transition-colors"
            >
              {companyName}
            </button>
            <span className="block text-[10px] text-slate-400 font-medium mt-0.5">{industryInfo}</span>
          </div>
        </div>
      </td>

      <td className="py-4 px-6">
        <span className={`inline-flex items-center space-x-1 text-[10px] font-bold px-2 py-0.5 rounded border ${healthStyles[healthState]}`}>
          <span>●</span>
          <span>{healthState} ({healthScore})</span>
        </span>
      </td>

      <td className="py-4 px-6">
        <div>
          <span className="block font-semibold text-slate-800">{contactName}</span>
          <span className="block text-[10px] text-slate-400 mt-0.5">{contactRole}</span>
        </div>
      </td>

      <td className="py-4 px-6">
        <div className="w-36 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-medium text-slate-500">
            <span>{phaseText}</span>
            <span>{progressValue}%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${progressBarColors}`} style={{ width: `${progressValue}%` }}></div>
          </div>
        </div>
      </td>

      <td className="py-4 px-6">
        <div>
          <span className="block font-semibold text-slate-800">{renewalDateStr}</span>
          <span className="block text-[10px] text-slate-400 font-medium mt-0.5">{daysRemainingText}</span>
        </div>
      </td>

      <td className="py-4 px-6 font-bold text-slate-900">
        {arrValueStr}
      </td>

      <td className="py-4 px-6 text-center">
        <button className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-slate-100 transition-colors">
          <MoreHorizontal size={14} />
        </button>
      </td>

    </tr>   
  );
}