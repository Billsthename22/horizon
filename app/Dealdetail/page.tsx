'use client'
import React, { useState } from 'react';

export default function DealDetail() {
  const [activeTab, setActiveTab] = useState('Overview');

  // Related documents mock list reflecting file-type banners from design
  const documents = [
    { id: 1, name: 'MSA_Nexus_2023.pdf', type: 'PDF', info: 'LEGAL • 1.2MB', color: 'border-red-200 bg-red-50 text-red-600' },
    { id: 2, name: 'Requirement s.docx', type: 'DOCX', info: 'DRAFT • 450KB', color: 'border-blue-200 bg-blue-50 text-blue-600' },
    { id: 3, name: 'Pricing_Model_V2.xlsx', type: 'XLSX', info: 'PROPOSAL • 890KB', color: 'border-emerald-200 bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      
      {/* 1. Aside - Sidebar Shell Container */}
      <aside className="w-64 bg-[#0A1931] text-slate-300 flex flex-col justify-between p-4 flex-shrink-0">
        <div>
          {/* Logo brand area */}
          <div className="mb-8 px-2">
            <h1 className="text-white font-bold text-lg tracking-wide">Project Horizon</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Ouranos CRM</p>
          </div>

          {/* Navigation Links with Deals Active */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Dashboard</a>
            <a href="#" className="flex items-center gap-3 bg-blue-600/30 text-white px-3 py-2 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
              Deals
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Companies</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Contacts</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Partners</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Quote Requests</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Products</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Activities</a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">Documents</a>
          </nav>
        </div>

        {/* Support Utilities */}
        <div className="pt-4 border-t border-slate-800 space-y-2 text-[11px] text-slate-400 px-2">
          <a href="#" className="block hover:text-white">Help Center</a>
          <a href="#" className="block hover:text-white">Settings</a>
        </div>
      </aside>

      {/* Main Content Area Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Header - Top Navigation Bar Layout */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-8 flex-shrink-0">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </span>
            <input 
              type="text" 
              placeholder="Search for deals, companies..." 
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-slate-900">Alex Sterling</p>
              <p className="text-[9px] text-slate-400 font-medium uppercase">Lead Account Manager</p>
            </div>
            <div className="w-7 h-7 bg-slate-700 rounded-full" />
          </div>
        </header>

        {/* Dashboard Work Area Main view */}
        <main className="p-8 space-y-6 max-w-[1400px] w-full mx-auto">
          
          {/* Breadcrumb row & Quick Status Controls Layout */}
          <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Deals</span>
                <span>&gt;</span>
                <span className="text-slate-500 font-bold">D-9842</span>
              </div>
              <div className="flex items-center flex-wrap gap-2 mt-1">
                <h2 className="text-xl font-bold text-slate-900">Q3 Enterprise Expansion - Nexus Systems</h2>
                <span className="bg-blue-50 text-blue-700 font-bold text-[9px] px-1.5 py-0.5 border border-blue-100 rounded uppercase tracking-wide">Negotiation</span>
                <span className="bg-slate-100 text-slate-600 font-bold text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wide">Open</span>
              </div>
            </div>

            {/* Stage Action Controls Block */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <button className="px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 rounded text-xs font-bold text-slate-700 transition-colors flex items-center gap-1">
                👥 Reassign
              </button>
              <button className="px-3 py-1.5 border border-slate-200 bg-white hover:bg-slate-50 rounded text-xs font-bold text-slate-700 transition-colors">Mark Lost</button>
              <button className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded transition-colors">Mark Won</button>
              <button className="px-3 py-1.5 bg-[#0A1931] hover:bg-[#122b52] text-white font-bold text-xs rounded flex items-center gap-1 transition-colors">
                Transition Stage <span>▾</span>
              </button>
            </div>
          </div>

          {/* Core Pipeline Metric Variables Parameters Card Grid */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 text-xs">
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Deal Value</span>
              <p className="text-xl font-bold text-emerald-600 mt-1">$450,000</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Weighted: $315,000 (70%)</p>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Company</span>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="w-5 h-5 bg-indigo-950 text-white font-bold text-[9px] rounded flex items-center justify-center">NS</div>
                <div>
                  <p className="font-bold text-slate-900 leading-none text-[11px]">Nexus Systems Inc.</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">Global Technology</p>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Key Contact</span>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="w-5 h-5 bg-slate-300 rounded-full" />
                <div>
                  <p className="font-bold text-slate-900 leading-none text-[11px]">Sarah Chen</p>
                  <p className="text-[9px] text-slate-400 mt-0.5">VP Operations</p>
                </div>
              </div>
            </div>

            <div className="border-l border-slate-100 pl-4">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pipeline</span>
              <span className="inline-block mt-1 bg-purple-50 text-purple-700 border border-purple-100 font-bold text-[9px] px-1.5 rounded uppercase tracking-wider">Enterprise Q3</span>
              <div className="mt-1 text-[10px] text-slate-500 font-medium">
                Days in Stage: <span className="text-red-600 font-bold">⚠️ 24 Days</span>
              </div>
              <p className="text-[10px] text-slate-400">Exp. Close: <span className="font-bold text-slate-700">Oct 12, 2023</span></p>
            </div>

            <div className="border-l border-slate-100 pl-4">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Parameters</span>
              <p className="mt-1 font-semibold text-slate-700 text-[11px]">Owner: <span className="font-normal text-slate-500">Alex Sterling</span></p>
              <p className="text-[11px] font-semibold text-slate-700">Source: <span className="font-normal text-slate-500">Direct Referral</span></p>
              <p className="text-[10px] text-slate-400 mt-0.5">Created: Aug 14, 2023</p>
            </div>
          </div>

          {/* Sub-tab Navigation Panel links section row */}
          <div className="border-b border-slate-200 flex items-center gap-6 text-xs font-bold text-slate-400">
            {['Overview', 'Activities', 'Stage History', 'Quotes (3)', 'Documents'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 transition-colors relative ${activeTab === tab ? 'text-slate-900 before:absolute before:bottom-0 before:left-0 before:right-0 before:h-0.5 before:bg-blue-600' : 'hover:text-slate-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Split Content view for Active quote tables and stage history tracks */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left and Center Content Space panels stack */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Active Quotes Section Frame layout */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Active Quotes</h3>
                  <button className="text-blue-600 hover:text-blue-700 font-bold text-[11px]">+ Create Quote</button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600 min-w-[500px]">
                    <thead className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-2 rounded-l">Quote #</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2">Value</th>
                        <th className="px-4 py-2 rounded-r">Expiry</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      <tr>
                        <td className="px-4 py-3.5 font-bold text-slate-900">QT-2023-042</td>
                        <td className="px-4 py-3.5">
                          <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">Pending Signature</span>
                        </td>
                        <td className="px-4 py-3.5 font-bold text-slate-900">$450,000</td>
                        <td className="px-4 py-3.5">
                          <div className="text-slate-500">Sep 28, 2023</div>
                          <span className="bg-red-50 text-red-600 text-[8px] font-extrabold px-1 rounded uppercase tracking-wider mt-0.5 inline-block">Overdue</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3.5 font-bold text-slate-900">QT-2023-039</td>
                        <td className="px-4 py-3.5">
                          <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">Expired</span>
                        </td>
                        <td className="px-4 py-3.5 font-bold text-slate-900">$425,000</td>
                        <td className="px-4 py-3.5 text-slate-400">Sep 15, 2023</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Related Documents Grid container component */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Related Documents</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {documents.map((doc) => (
                    <div key={doc.id} className="border border-slate-200 rounded-lg p-3 flex flex-col justify-between hover:border-slate-300 transition-all bg-white cursor-pointer group">
                      <div className={`w-8 h-10 border rounded flex flex-col items-center justify-center font-black text-[9px] ${doc.color}`}>
                        {doc.type}
                      </div>
                      <div className="mt-4 min-w-0">
                        <p className="font-bold text-slate-800 text-[11px] truncate group-hover:text-blue-600 transition-colors">{doc.name}</p>
                        <p className="text-[9px] text-slate-400 mt-0.5 tracking-wide uppercase font-medium">{doc.info}</p>
                      </div>
                    </div>
                  ))}

                  {/* Upload new attachment utility panel */}
                  <div className="border border-dashed border-slate-200 rounded-lg p-3 bg-slate-50/50 flex flex-col items-center justify-center text-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-colors">
                    <span className="text-sm">📁</span>
                    <p className="text-[10px] font-bold text-slate-500 mt-1">Upload New</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column Layout Panel: Stage Milestone History Tracking Feed */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4 h-fit">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Stage History</h3>
              
              <div className="space-y-5 relative before:absolute before:inset-y-1 before:left-2 before:w-0.5 before:bg-slate-100">
                
                {/* Milestone 1: Current Active Stage point */}
                <div className="relative pl-6 space-y-1">
                  <span className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-50 border border-white" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-900 text-[13px]">Negotiation</p>
                    <p className="text-slate-400 text-[10px] mt-0.5 font-medium">Entered Sep 10 • 24 days total</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 p-2 rounded text-[10px] text-slate-500 leading-normal mt-1">
                    &ldquo;Awaiting feedback from legal on Clause 4.2&rdquo;
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="relative pl-6 space-y-0.5">
                  <span className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white border border-white" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-700">Proposal Sent</p>
                    <p className="text-slate-400 text-[10px] font-medium">Entered Aug 28 • 13 days total</p>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="relative pl-6 space-y-0.5">
                  <span className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white border border-white" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-700">Discovery Call</p>
                    <p className="text-slate-400 text-[10px] font-medium">Entered Aug 15 • 13 days total</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}