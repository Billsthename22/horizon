'use client'
import React from 'react';

export default function ExecutiveDashboard() {
  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      
      {/* 1. Aside - SideNavBar */}
      <aside className="w-64 bg-[#0A1931] text-slate-300 flex flex-col justify-between p-4 flex-shrink-0">
        <div>
          {/* Logo Brand area */}
          <div className="mb-8 px-2">
            <h1 className="text-white font-bold text-lg tracking-wide">Project Horizon</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Ouranos CRM</p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 bg-blue-600/30 text-white px-3 py-2 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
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
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              <span className="w-1.5 h-1.5 bg-transparent rounded-full"></span>
              Activities
            </a>
          </nav>
        </div>

        {/* Sidebar Footer Support */}
        <div className="border-t border-slate-800 pt-4 space-y-2 text-xs text-slate-400 px-2">
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            <span>Help Center</span>
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            <span>Support</span>
          </a>
        </div>
      </aside>

      {/* Main Container Canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* 2. Header - TopNavBar */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-base font-bold text-slate-900">Ouranos CRM</h2>
            <span className="text-xs text-slate-400">/</span>
            <span className="text-xs text-slate-500 font-medium">Dashboard</span>
          </div>
          
          {/* Top Bar Actions */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </span>
              <input 
                type="text" 
                placeholder="Search accounts, deals..." 
                className="w-64 pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            {/* Notification Bell Marker */}
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center relative cursor-pointer">
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              <svg className="h-4 w-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </div>
            {/* Minimalist Profile Picture Badge */}
            <div className="w-7 h-7 bg-slate-300 rounded-full overflow-hidden border border-slate-200">
              <div className="w-full h-full bg-[#1e293b]" />
            </div>
          </div>
        </header>

        {/* Main Dashboard Panel Body */}
        <main className="p-8 space-y-6 flex-1 max-w-[1400px] w-full mx-auto relative pb-24">
          
          {/* Top Performance Analytics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Metric 1 */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pipeline Value</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xl font-bold text-slate-900">$4.2M</span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  ↑ 12%
                </span>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Open Deals</p>
              <div className="mt-2">
                <span className="text-xl font-bold text-slate-900">142</span>
                <p className="text-[10px] text-slate-400 mt-0.5">Across 5 stages</p>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-white p-4 rounded-xl border border-red-100 bg-red-50/10 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Overdue Deals</p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="text-xl font-bold text-red-600">8</span>
                <svg className="h-3.5 w-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
            </div>

            {/* Metric 4 */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Win Rate</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-xl font-bold text-slate-900">34.2%</span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  ↑ 2.1%
                </span>
              </div>
            </div>
          </div>

          {/* Pipeline Snapshot Full Row Segment */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold text-slate-800">Pipeline Snapshot</h3>
              <span className="text-[10px] text-slate-400">Last updated: 5 mins ago</span>
            </div>
            {/* Custom Multi-stage Stacked Bar Component */}
            <div className="w-full h-8 flex rounded-md overflow-hidden text-[10px] text-white font-medium">
              <div className="bg-slate-200 text-slate-600 flex items-center px-2.5 w-[15%]">Discovery</div>
              <div className="bg-blue-300 text-blue-900 flex items-center px-2.5 w-[25%]">Proposal</div>
              <div className="bg-emerald-300 text-emerald-900 flex items-center px-2.5 w-[35%]">Negotiation</div>
              <div className="bg-indigo-900 flex items-center px-2.5 w-[15%]">Contracting</div>
              <div className="bg-emerald-700 flex items-center px-2.5 w-[10%]">Won</div>
            </div>
            {/* Color Map Legends Bar */}
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-300"></span>$340k</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-300"></span>$1.2M</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-300"></span>$1.5M</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-indigo-900"></span>$680k</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-700"></span>$480k</span>
              <a href="#" className="ml-auto text-blue-600 hover:underline font-medium">View Pipeline Details</a>
            </div>
          </div>

          {/* Dual Action Grid split: Urgent Alerts vs Sales Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Left Panel: Urgent Alerts */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-800">Urgent Alerts</h3>
                <span className="bg-red-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">Action Required</span>
              </div>

              {/* Alert Element 1 */}
              <div className="border border-slate-100 rounded-lg p-3 bg-slate-50/50 relative pl-4">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-l-lg"></div>
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-900">TechCorp License Expiry</h4>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Enterprise package expires in 3 days. Account at risk of churn.
                </p>
                <div className="mt-2 flex gap-3 text-[10px] font-bold">
                  <button className="text-red-600 hover:underline">Renew Now</button>
                  <button className="text-slate-400 hover:text-slate-600">Contact Admin</button>
                </div>
              </div>

              {/* Alert Element 2 */}
              <div className="border border-slate-100 rounded-lg p-3 bg-slate-50/50 relative pl-4">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500 rounded-l-lg"></div>
                <h4 className="text-xs font-bold text-slate-900">Quote Pending: Alpha Systems</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Draft saved 24h ago. Proposal deadline tomorrow.
                </p>
                <div className="mt-2">
                  <button className="text-teal-600 hover:underline text-[10px] font-bold">Finish Proposal</button>
                </div>
              </div>

              {/* Alert Element 3 */}
              <div className="border border-slate-100 rounded-lg p-3 bg-slate-50/50 relative pl-4">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-400 rounded-l-lg"></div>
                <h4 className="text-xs font-bold text-slate-900">New Partner Onboarding</h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Global Logistics Inc. has completed step 2/5.
                </p>
              </div>
            </div>

            {/* Right Panel: Sales Performance Trendline Representation */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs font-bold text-slate-800">Sales Performance</h3>
                <div className="flex gap-3 text-[9px] font-bold text-slate-400">
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>ACTUAL</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>TARGET</span>
                </div>
              </div>

              {/* Graphical Representation Canvas Area */}
              <div className="h-48 w-full border-b border-l border-slate-100 relative mt-4 flex flex-col justify-between px-2 text-[9px] text-slate-400 font-medium">
                {/* Simulated Grid Dotted lines */}
                <div className="absolute left-0 right-0 top-0 border-t border-dashed border-slate-100 pt-0.5">500k</div>
                <div className="absolute left-0 right-0 top-1/3 border-t border-dashed border-slate-100 pt-0.5">350k</div>
                <div className="absolute left-0 right-0 top-2/3 border-t border-dashed border-slate-100 pt-0.5">200k</div>
                
                {/* SVG Line matching chart slope from diagram */}
                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path 
                    d="M 5,75 Q 25,72 50,70 T 95,68" 
                    fill="none" 
                    stroke="#94a3b8" 
                    strokeWidth="1" 
                    strokeDasharray="2,2" 
                  />
                  <path 
                    d="M 5,78 C 25,60 45,65 65,40 T 95,30" 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="1.5" 
                  />
                </svg>

                <div className="mt-auto w-full flex justify-between text-[9px] text-slate-400 font-bold pt-2 uppercase">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Floating Action Button (FAB) */}
          <div className="fixed bottom-6 right-6 z-50">
            <button className="flex items-center gap-1.5 bg-[#76C7B7] hover:bg-[#63b5a5] text-slate-900 font-bold text-xs py-2 px-4 rounded-full shadow-lg transition-transform hover:scale-105">
              <span className="text-sm">+</span> New Deal
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}