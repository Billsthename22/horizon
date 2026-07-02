'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Settings, 
  Plus, 
  Download,
  AlertTriangle, 
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

export default function ContractsManagement() {
  // Track state matching the dynamic navigation bar updates
  const [activeNav, setActiveNav] = useState('Contracts');

  // Raw contract directory dataset matching the layout records
  const contracts = [
    {
      name: 'Acme Corp',
      tier: 'Enterprise',
      id: 'CTX-2024-001',
      status: 'Active',
      startDate: 'Jan 1, 2023',
      endDate: 'Dec 31, 2025',
      arr: '$125,000',
      cycle: 'Annual'
    },
    {
      name: 'Global Logistics Inc.',
      tier: 'Mid-Market',
      id: 'CTX-2023-089',
      status: 'Pending Renewal',
      startDate: 'Nov 15, 2022',
      endDate: 'Nov 14, 2024',
      arr: '$80,000',
      cycle: 'Monthly'
    },
    {
      name: 'Nexus Flare',
      tier: 'Enterprise',
      id: 'CTX-2024-142',
      status: 'Active',
      startDate: 'Jun 1, 2023',
      endDate: 'May 31, 2026',
      arr: '$45,000',
      cycle: 'Annual'
    },
    {
      name: 'Starlight Media',
      tier: 'Growth',
      id: 'CTX-2021-003',
      status: 'Expired',
      startDate: 'Mar 10, 2021',
      endDate: 'Mar 09, 2024',
      arr: '$15,000',
      cycle: 'Monthly'
    }
  ];

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- CONTENT HUB PANEL --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* TOP INTERACTIVE CONTROL PANEL BAR */}
        <header className="h-12 border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
            <input 
              type="text" 
              placeholder="Search contracts, customers, or IDs..."
              className="w-full pl-8 pr-3 py-1 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-300 focus:bg-white transition-all placeholder:text-slate-400 font-medium"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md hover:bg-slate-800 transition-colors inline-flex items-center space-x-1 shadow-sm">
              <Plus size={12} strokeWidth={2.5} />
              <span>New Contract</span>
            </button>
            <div className="w-px h-4 bg-slate-200 mx-1" />
            <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80" 
                alt="CSM Avatar" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </header>

        {/* WORKSPACE CENTRAL DASHBOARD CANVASES */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-5">
            
            {/* WORKSPACE SECTION CONTEXTUAL BAR */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight">Contracts Management</h1>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Monitor and manage all active, pending, and expired customer agreements.</p>
              </div>
              <button className="bg-white border border-slate-200 rounded-md text-slate-700 text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-50 transition-colors inline-flex items-center space-x-1.5 shadow-sm">
                <Download size={12} className="text-slate-500" />
                <span>Export</span>
              </button>
            </div>

            {/* METRICS METRIC GRID ROW */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Metric Card 1 */}
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Total Active ARR</span>
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-black text-slate-900">$12.4M</span>
                  <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded-sm border border-emerald-100">+4.2% from last quarter</span>
                </div>
              </div>

              {/* Metric Card 2 */}
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-1 relative overflow-hidden">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Pending Renewals (90 Days)</span>
                <span className="text-lg font-black text-slate-900 block">42</span>
                <div className="text-[9px] font-bold text-amber-600 bg-amber-50 border border-amber-100 rounded px-1.5 py-0.5 inline-flex items-center space-x-1 mt-1">
                  <AlertTriangle size={10} />
                  <span>4 Action required (Lacking Owner)</span>
                </div>
              </div>

              {/* Quick Filters Group Box */}
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm space-y-2">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Quick Filters</span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <select className="w-full bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-700 py-1.5 pl-2 pr-6 focus:outline-none appearance-none cursor-pointer">
                      <option>All Statuses</option>
                      <option>Active</option>
                      <option>Pending</option>
                      <option>Expired</option>
                    </select>
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-[8px] pointer-events-none">▼</span>
                  </div>
                  <div className="relative">
                    <select className="w-full bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-700 py-1.5 pl-2 pr-6 focus:outline-none appearance-none cursor-pointer">
                      <option>Billing Cycle</option>
                      <option>Annual</option>
                      <option>Monthly</option>
                    </select>
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-[8px] pointer-events-none">▼</span>
                  </div>
                </div>
              </div>
            </div>

            {/* DIRECTORY DATATABLE COMPONENT CONTAINER */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold bg-slate-50/60 uppercase tracking-wider select-none text-[10px]">
                      <th className="py-2.5 px-4 font-bold">Customer</th>
                      <th className="py-2.5 px-4 font-bold">Status</th>
                      <th className="py-2.5 px-4 font-bold">Start Date</th>
                      <th className="py-2.5 px-4 font-bold">End Date</th>
                      <th className="py-2.5 px-4 font-bold">ARR</th>
                      <th className="py-2.5 px-4 font-bold">Cycle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {contracts.map((item, index) => (
                      <tr key={index} className="hover:bg-slate-50/40 transition-colors group cursor-pointer">
                        <td className="py-3 px-4">
                          <div>
                            <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors block">{item.name}</span>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-tight mt-0.5 block">{item.tier} • {item.id}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {item.status === 'Active' && (
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100 uppercase tracking-wide">
                              <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                              <span>Active</span>
                            </span>
                          )}
                          {item.status === 'Pending Renewal' && (
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded border border-amber-100 uppercase tracking-wide">
                              <span className="w-1 h-1 rounded-full bg-amber-500" />
                              <span>Pending Renewal</span>
                            </span>
                          )}
                          {item.status === 'Expired' && (
                            <span className="inline-flex items-center space-x-1 text-[9px] font-bold px-1.5 py-0.5 bg-rose-50 text-rose-700 rounded border border-rose-100 uppercase tracking-wide">
                              <span className="w-1 h-1 rounded-full bg-rose-400" />
                              <span>Expired</span>
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{item.startDate}</td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{item.endDate}</td>
                        <td className="py-3 px-4 font-black text-slate-900 whitespace-nowrap">{item.arr}</td>
                        <td className="py-3 px-4 text-slate-400 font-semibold whitespace-nowrap">{item.cycle}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* TABLE DATA FOOTER REGION */}
              <div className="h-10 border-t border-slate-200 px-4 flex items-center justify-between text-slate-400 font-bold bg-slate-50/40 text-[10px] select-none">
                <span>Showing 1-4 of 128 entries</span>
                <div className="flex items-center space-x-1">
                  <button className="p-1 text-slate-300 hover:text-slate-500 transition-colors cursor-not-allowed">
                    <ChevronLeft size={12} />
                  </button>
                  <button className="w-5 h-5 rounded bg-slate-900 text-white font-black flex items-center justify-center">1</button>
                  <button className="w-5 h-5 rounded hover:bg-slate-200/60 text-slate-600 transition-colors flex items-center justify-center">2</button>
                  <button className="w-5 h-5 rounded hover:bg-slate-200/60 text-slate-600 transition-colors flex items-center justify-center">3</button>
                  <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}