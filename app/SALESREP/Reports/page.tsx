'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Settings, 
  Plus, 
  Filter, 
  LayoutGrid, 
  List, 
  FileSpreadsheet,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function HorizonGrowthWorkspace() {
  const [currentTab, setCurrentTab] = useState<'expansion' | 'contracts'>('expansion');

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans antialiased text-slate-800">
      
      {/* Container flush with screen - removed padding, borders, and shadows */}
      <div className="w-full h-full bg-slate-50 flex overflow-hidden">
        
        {/* --- GLOBAL REUSABLE SIDEBAR NAVIGATION --- */}
        <Sidebar 
          activeItem={currentTab === 'contracts' ? 'Contracts' : 'Renewals & Growth'} 
          onNavigate={(label) => {
            if (label === 'Contracts') setCurrentTab('contracts');
            if (label === 'Renewals & Growth') setCurrentTab('expansion');
          }} 
        />

        {/* --- MAIN DISPLAY CANVAS --- */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* TOP BAR ACTION HEADER */}
          <header className="h-12 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
            <div className="relative w-72">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
              <input 
                type="text" 
                placeholder="Search contracts, customers, or ops..."
                className="w-full pl-8 pr-3 py-1 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none placeholder:text-slate-400"
              />
            </div>
            <div className="flex items-center space-x-3">
              <button className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md hover:bg-slate-800 transition-colors inline-flex items-center space-x-1">
                <Plus size={11} strokeWidth={2.5} />
                <span>Quick Action</span>
              </button>
              <Settings size={14} className="text-slate-400 hover:text-slate-600 cursor-pointer" />
              <div className="w-6 h-6 rounded-full bg-slate-300 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
          </header>

          {/* SCREEN DISPATCHER */}
          <div className="flex-1 overflow-y-auto p-6">
            {currentTab === 'expansion' ? (
              
              /* ================= PAGE TAB 1: EXPANSION POTENTIAL SCREEN ================= */
              <div className="space-y-5 max-w-5xl mx-auto">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-base font-bold text-slate-900 tracking-tight">Expansion Potential</h1>
                    <p className="text-[11px] text-slate-400 font-medium">Identify and track high-value upsell opportunities across your portfolio.</p>
                  </div>
                  <div className="flex items-center space-x-1.5 bg-slate-100 p-0.5 rounded-md border border-slate-200 text-[10px] font-bold">
                    <button className="inline-flex items-center space-x-1 px-2 py-1 bg-white rounded shadow-sm text-slate-800"><Filter size={11} /> <span>Filter</span></button>
                    <button className="inline-flex items-center space-x-1 px-2 py-1 text-slate-500"><LayoutGrid size={11} /> <span>Board</span></button>
                    <button className="inline-flex items-center space-x-1 px-2 py-1 text-slate-500"><List size={11} /> <span>List</span></button>
                  </div>
                </div>

                {/* Top Statistics Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Pipeline</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-black text-slate-900">$1.24M</span>
                      <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded">+12% vs last quarter</span>
                    </div>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Lead Probability</span>
                    <div className="flex items-baseline space-x-2">
                      <span className="text-lg font-black text-slate-900">8 Accounts</span>
                      <span className="text-[10px] text-slate-500 font-medium">Representing $310k in potential ARR</span>
                    </div>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Ready to act?</span>
                      <span className="text-[11px] text-slate-500 font-medium mt-0.5 block">You have 3 accounts approaching license limits this month.</span>
                    </div>
                    <button className="text-[10px] font-bold text-blue-600 hover:underline shrink-0 pl-2">Review Usage Alerts →</button>
                  </div>
                </div>

                {/* Opportunity Recommendation Stream Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  
                  {/* Card 1: Acme Corp */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[260px]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 rounded bg-slate-900 text-white font-black text-[9px] flex items-center justify-center">AC</div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 leading-tight">Acme Corp</h4>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase">Enterprise Tier</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase block">Recommendation</span>
                        <h5 className="text-xs font-bold text-slate-900 mt-0.5">Upgrade to Unlimited Seats</h5>
                        <span className="text-base font-black text-slate-900 block mt-1">+$24,000</span>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 text-[10px] font-medium text-slate-500 space-y-1">
                        <span className="font-bold text-slate-700 block">Why now?</span>
                        <p className="leading-normal">Account reached 95% of current license limit; high engagement scores (85/100).</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-bold py-1.5 rounded-lg transition-colors">
                      Create Opportunity
                    </button>
                  </div>

                  {/* Card 2: GlobalTech */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[260px]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 rounded bg-amber-600 text-white font-black text-[9px] flex items-center justify-center">GT</div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 leading-tight">GlobalTech</h4>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase">Professional Tier</span>
                          </div>
                        </div>
                        <span className="bg-amber-50 text-amber-700 font-bold border border-amber-100 rounded text-[8px] px-1 uppercase tracking-wide">90D Window</span>
                      </div>

                      <div className="pt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase block">Recommendation</span>
                        <h5 className="text-xs font-bold text-slate-900 mt-0.5">Add Advanced Analytics Add-on</h5>
                        <span className="text-base font-black text-slate-900 block mt-1">+$12,500</span>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 text-[10px] font-medium text-slate-500 space-y-1">
                        <span className="font-bold text-slate-700 block">Why now?</span>
                        <p className="leading-normal">Frequent updates reported regarding dashboard constraints noted by executive sponsor teams.</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-bold py-1.5 rounded-lg transition-colors">
                      Create Opportunity
                    </button>
                  </div>

                  {/* Card 3: Nexus Industries */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[260px]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 rounded bg-indigo-600 text-white font-black text-[9px] flex items-center justify-center">NI</div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 leading-tight">Nexus Industries</h4>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase">Growth Tier</span>
                          </div>
                        </div>
                        <span className="bg-blue-50 text-blue-700 font-bold border border-blue-100 rounded text-[8px] px-1 uppercase tracking-wide">High Int</span>
                      </div>

                      <div className="pt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase block">Recommendation</span>
                        <h5 className="text-xs font-bold text-slate-900 mt-0.5">Cross-sell Marketing Module</h5>
                        <span className="text-base font-black text-slate-900 block mt-1">+$35,000</span>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 text-[10px] font-medium text-slate-500 space-y-1">
                        <span className="font-bold text-slate-700 block">Why now?</span>
                        <p className="leading-normal">Recent company expansion expanded marketing teams. System setup matches setup profiles.</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold py-1.5 rounded-lg transition-colors">
                      Create Opportunity
                    </button>
                  </div>

                  {/* Card 4: Stark Logistics */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[260px]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-5 h-5 rounded bg-slate-800 text-white font-black text-[9px] flex items-center justify-center">SL</div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900 leading-tight">Stark Logistics</h4>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase">Starter Tier</span>
                          </div>
                        </div>
                        <span className="bg-slate-100 text-slate-600 font-bold border border-slate-200 rounded text-[8px] px-1 uppercase tracking-wide">Usage Limit</span>
                      </div>

                      <div className="pt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase block">Recommendation</span>
                        <h5 className="text-xs font-bold text-slate-900 mt-0.5">Upgrade to Professional Tier</h5>
                        <span className="text-base font-black text-slate-900 block mt-1">+$5,000</span>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-2.5 border border-slate-100 text-[10px] font-medium text-slate-500 space-y-1">
                        <span className="font-bold text-slate-700 block">Why now?</span>
                        <p className="leading-normal">Approaching API request limits. Budget considerations flagged during regular QBR meetings.</p>
                      </div>
                    </div>
                    <button className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-bold py-1.5 rounded-lg transition-colors">
                      Create Opportunity
                    </button>
                  </div>

                </div>
              </div>

            ) : (
              
              /* ================= PAGE TAB 2: CONTRACTS MANAGEMENT SYSTEM ================= */
              <div className="space-y-5 max-w-5xl mx-auto">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-base font-bold text-slate-900 tracking-tight">Contracts Management</h1>
                    <p className="text-[11px] text-slate-400 font-medium">Monitor and manage all active, pending, and expired customer agreements.</p>
                  </div>
                  <button className="inline-flex items-center space-x-1 bg-white border border-slate-200 text-slate-700 text-xs font-medium px-2.5 py-1.5 rounded-md hover:bg-slate-50 transition-colors">
                    <FileSpreadsheet size={13} />
                    <span>Export CSV</span>
                  </button>
                </div>

                {/* Contracts Top Info Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Active ARR</span>
                    <span className="text-lg font-black text-slate-900 mt-0.5 block">$12.4M</span>
                    <span className="text-[10px] text-emerald-600 font-semibold block mt-1">✓ 94% Retention Target Met</span>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Pending Renewals (30 Days)</span>
                    <span className="text-lg font-black text-slate-900 mt-0.5 block">42 Contracts</span>
                    <span className="text-[10px] text-slate-400 font-medium block mt-1">Total value estimated at $840k</span>
                  </div>
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Quick Filters</span>
                    <div className="flex items-center space-x-2">
                      <select className="bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-700 py-1 px-1.5 focus:outline-none">
                        <option>This Quarter</option>
                      </select>
                      <select className="bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-700 py-1 px-1.5 focus:outline-none">
                        <option>Billing Cycle</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Directory Table Grid */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-[11px]">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-400 font-bold bg-slate-50/60 uppercase tracking-wider">
                          <th className="py-2.5 px-4">Customer</th>
                          <th className="py-2.5 px-4">Status</th>
                          <th className="py-2.5 px-4">Start Date</th>
                          <th className="py-2.5 px-4">End Date</th>
                          <th className="py-2.5 px-4">ARR Value</th>
                          <th className="py-2.5 px-4">Cycle</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                        <tr className="hover:bg-slate-50/50">
                          <td className="py-3 px-4 font-bold text-slate-900">Acme Corp</td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">
                              <CheckCircle size={10} /> <span>Active</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-500">Jan 1, 2024</td>
                          <td className="py-3 px-4 text-slate-500">Dec 31, 2024</td>
                          <td className="py-3 px-4 font-bold">$125,000</td>
                          <td className="py-3 px-4 text-slate-400">Annual</td>
                        </tr>
                        <tr className="hover:bg-slate-50/50">
                          <td className="py-3 px-4 font-bold text-slate-900">Global Industries</td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded border border-amber-100">
                              <AlertCircle size={10} /> <span>Pending Renewal</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-500">Nov 15, 2023</td>
                          <td className="py-3 px-4 text-slate-500">Nov 14, 2024</td>
                          <td className="py-3 px-4 font-bold">$180,000</td>
                          <td className="py-3 px-4 text-slate-400">Monthly</td>
                        </tr>
                        <tr className="hover:bg-slate-50/50">
                          <td className="py-3 px-4 font-bold text-slate-900">Nexus Blue</td>
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100">
                              <CheckCircle size={10} /> <span>Active</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-500">Jun 1, 2024</td>
                          <td className="py-3 px-4 text-slate-500">May 31, 2025</td>
                          <td className="py-3 px-4 font-bold">$45,000</td>
                          <td className="py-3 px-4 text-slate-400">Annual</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

            )}
          </div>

        </div>

      </div>
    </div>
  );
}