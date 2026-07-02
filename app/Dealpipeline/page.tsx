'use client'
import React from 'react';

export default function DealsPipeline() {
  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      
      {/* 1. Aside - SideNavBar Anchor */}
      <aside className="w-64 bg-[#0A1931] text-slate-300 flex flex-col justify-between p-4 flex-shrink-0">
        <div>
          {/* Logo brand area */}
          <div className="mb-8 px-2">
            <h1 className="text-white font-bold text-lg tracking-wide">Project Horizon</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Ouranos CRM</p>
          </div>

          {/* Navigation Links (Deals Active) */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 bg-blue-600/30 text-white px-3 py-2 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
              Deals
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Companies
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Contacts
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Partners
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Quote Requests
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Products
            </a>
          </nav>
        </div>

        {/* User Account / Context Info block */}
        <div className="border-t border-slate-800 pt-4 flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-600 flex-shrink-0 overflow-hidden">
            <div className="w-full h-full bg-[#334155]" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">Marcus Thorne</p>
            <p className="text-[10px] text-slate-400 truncate">SR. ACCOUNT LEAD</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Controls Bar */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400">
            <span className="uppercase tracking-wider">Sales</span>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold uppercase tracking-wider">Deals Pipeline</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Component */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search deals, companies, or contacts..." 
                className="w-64 pl-8 pr-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            {/* Action Buttons */}
            <button className="p-1 text-slate-400 hover:text-slate-600">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </button>
            <button className="bg-[#76C7B7] hover:bg-[#63b5a5] text-slate-900 font-bold text-xs py-1.5 px-3 rounded flex items-center gap-1 transition-colors">
              <span>+</span> Create New
            </button>
          </div>
        </header>

        {/* Dashboard Canvas Wrapper */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          {/* Dashboard Title & Layout Selection Toggle */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Deals Pipeline</h2>
            <div className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 shadow-sm">
              <button className="px-2.5 py-1 text-xs text-slate-400 hover:text-slate-600 font-medium">List</button>
              <button className="px-2.5 py-1 text-xs bg-slate-100 text-slate-800 font-bold rounded">Kanban</button>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Pipeline Value</p>
              <p className="text-lg font-bold text-slate-900 mt-1">$14.2M</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Weighted Value</p>
              <p className="text-lg font-bold text-[#10B981] mt-1">$8.4M</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Deal Count</p>
              <p className="text-lg font-bold text-slate-900 mt-1">42 Active</p>
            </div>
          </div>

          {/* 3 Column Stage Kanban Board */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            
            {/* Column 1: Locate */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
                <span>Locate · 8 · $1.2M</span>
                <button className="text-slate-400 hover:text-slate-600">•••</button>
              </div>

              {/* Card 1 */}
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition-colors cursor-pointer">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">Cloud Migration Phase 1</h4>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Stellar Dynamics</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                  <span className="text-xs font-bold text-slate-700">$450,000</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-medium">Oct 12</span>
                    <div className="w-5 h-5 bg-teal-800 rounded-full border border-white" />
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition-colors cursor-pointer">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">Network Audit</h4>
                  <svg className="h-3.5 w-3.5 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Blue Horizon Tech</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-bold text-slate-700">$85,000</span>
                    <span className="text-[8px] bg-red-50 text-red-600 px-1 font-bold rounded tracking-wide uppercase">Overdue</span>
                  </div>
                  <div className="w-5 h-5 bg-slate-700 rounded-full border border-white" />
                </div>
              </div>
            </div>

            {/* Column 2: NDA */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
                <span>NDA · 3 · $0.8M</span>
                <button className="text-slate-400 hover:text-slate-600">•••</button>
              </div>

              {/* Card 1 */}
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition-colors cursor-pointer">
                <h4 className="text-xs font-bold text-slate-900 leading-tight">Global Security Rollout</h4>
                <p className="text-[11px] text-slate-400 font-medium">Aether Corp</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                  <span className="text-xs font-bold text-slate-700">$520,000</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-medium">Nov 05</span>
                    <div className="w-5 h-5 bg-amber-700 rounded-full border border-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Presentation */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
                <span>Presentation · 5 · $2.1M</span>
                <button className="text-slate-400 hover:text-slate-600">•••</button>
              </div>

              {/* Card 1 */}
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition-colors cursor-pointer">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">Infrastructure Upgrade</h4>
                  <svg className="h-3.5 w-3.5 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Titan Industries</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-bold text-slate-700">$1,200,000</span>
                    <span className="text-[8px] bg-red-50 text-red-600 px-1 font-bold rounded tracking-wide uppercase">Overdue</span>
                  </div>
                  <div className="w-5 h-5 bg-indigo-900 rounded-full border border-white" />
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm space-y-2 hover:border-slate-300 transition-colors cursor-pointer">
                <h4 className="text-xs font-bold text-slate-900 leading-tight">CRM Integration</h4>
                <p className="text-[11px] text-slate-400 font-medium">Vanguard Logistics</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-50">
                  <span className="text-xs font-bold text-slate-700">$320,000</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-medium">Oct 28</span>
                    <div className="w-5 h-5 bg-emerald-800 rounded-full border border-white" />
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}