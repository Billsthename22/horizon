'use client'
import React from 'react';

export default function CompanyDetail() {
  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      
      {/* 1. Aside - SideNavBar */}
      <aside className="w-64 bg-[#0A1931] text-slate-300 flex flex-col justify-between p-4 flex-shrink-0">
        <div>
          {/* Logo brand area */}
          <div className="mb-8 px-2">
            <h1 className="text-white font-bold text-lg tracking-wide">Project Horizon</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Ouranos CRM</p>
          </div>

          {/* Navigation Links (Companies Selected) */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Deals
            </a>
            <a href="#" className="flex items-center gap-3 bg-blue-600/30 text-white px-3 py-2 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
              Companies
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Contacts
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Partners
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Quote Requests
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Products
            </a>
          </nav>
        </div>

        {/* Create New Shortcut button inside Sidebar bottom */}
        <div className="space-y-4">
          <button className="w-full bg-[#A3E635]/20 hover:bg-[#A3E635]/30 text-[#A3E635] text-xs font-bold py-2 px-3 rounded transition-colors text-center">
            + Create New
          </button>
          <div className="border-t border-slate-800 pt-3 space-y-1 text-[11px] text-slate-400 px-2">
            <a href="#" className="block hover:text-white">Help Center</a>
            <a href="#" className="block hover:text-white">Support</a>
          </div>
        </div>
      </aside>

      {/* Main Content Area Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Controls Bar */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="hover:underline cursor-pointer">Companies</span>
            <span>&gt;</span>
            <span className="text-slate-800 font-bold">Acme Corp</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="text-slate-400 hover:text-slate-600 relative">
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </button>
            {/* Account Owner Avatar & Info */}
            <div className="flex items-center gap-2 text-right">
              <div>
                <p className="text-xs font-bold text-slate-900">Alex Sterling</p>
                <p className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Account Manager</p>
              </div>
              <div className="w-7 h-7 bg-slate-300 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#1e293b]" />
              </div>
            </div>
          </div>
        </header>

        {/* Panel Main Profile Content */}
        <main className="p-8 space-y-6 max-w-[1200px] w-full mx-auto">
          
          {/* Company Title Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-2xl font-bold text-slate-900">Acme Corp</h2>
                <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-100">Enterprise</span>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">Technology</span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                742 Evergreen Terrace, San Francisco, CA 94105
              </p>
            </div>
            
            {/* Context Action Elements */}
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 border border-slate-200 bg-white rounded-md text-xs font-bold shadow-sm text-slate-700 hover:bg-slate-50 flex items-center gap-1">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
                Edit
              </button>
              <button className="px-3 py-1.5 border border-red-200 bg-red-50 text-red-600 rounded-md text-xs font-bold shadow-sm hover:bg-red-100/70 flex items-center gap-1">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                Soft Delete
              </button>
            </div>
          </div>

          {/* Central Grid Split: Info Cards Left vs Key Stats Right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Core Info Summary parameters block */}
            <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-xs">
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Website</span>
                <a href="https://www.acmecorp.com" target="_blank" rel="noreferrer" className="mt-1 block font-semibold text-blue-600 hover:underline">www.acmecorp.com</a>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</span>
                <span className="mt-1 block font-medium text-slate-800">+1 (555) 902-1034</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email</span>
                <span className="mt-1 block font-medium text-slate-800">billing@acmecorp.com</span>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Region</span>
                <span className="mt-1 block font-medium text-slate-800">North America (West)</span>
              </div>
              <div className="sm:col-span-2">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Address</span>
                <span className="mt-1 block font-medium text-slate-800 leading-relaxed">
                  742 Evergreen Terrace, Suite 400<br />San Francisco, CA 94105
                </span>
              </div>
            </div>

            {/* Metrics Breakdown right block column */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
              {/* Contacts Count Box */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xl font-bold text-slate-900">12</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Contacts</p>
                </div>
                <div className="p-2 bg-slate-50 border border-slate-100 rounded-lg text-slate-400">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                </div>
              </div>
              {/* Active Deals Box */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xl font-bold text-slate-900">3</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Active Deals</p>
                </div>
                <div className="p-2 bg-blue-50 border border-blue-100 rounded-lg text-blue-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2zm9 0v-4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2z"/></svg>
                </div>
              </div>
              {/* Pipeline Value Box */}
              <div className="col-span-2 lg:col-span-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xl font-bold text-slate-900">$1.2M</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Pipeline Value</p>
                </div>
                <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  +12% vs LY
                </span>
              </div>
            </div>
          </div>

          {/* Tab Selection Filter List */}
          <div className="border-b border-slate-200 flex gap-6 text-xs font-medium">
            <button className="pb-3 text-slate-400 hover:text-slate-600">Overview</button>
            <button className="pb-3 border-b-2 border-slate-800 text-slate-900 font-bold">Contacts</button>
            <button className="pb-3 text-slate-400 hover:text-slate-600">Deals</button>
            <button className="pb-3 text-slate-400 hover:text-slate-600">Activities</button>
            <button className="pb-3 text-slate-400 hover:text-slate-600">Documents</button>
          </div>

          {/* Sub-table Component list view */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Job Title</th>
                  <th className="px-6 py-3 text-center">Is Primary</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {/* Row 1 */}
                <tr className="hover:bg-slate-50/50">
                  <td className="px-6 py-3.5 font-bold text-slate-900">Sarah Jenkins</td>
                  <td className="px-6 py-3.5 text-slate-500">s.jenkins@acmecorp.com</td>
                  <td className="px-6 py-3.5">CTO</td>
                  <td className="px-6 py-3.5 text-center">
                    <span className="text-emerald-500 text-sm">★</span>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded-full">Active</span>
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="hover:bg-slate-50/50">
                  <td className="px-6 py-3.5 font-bold text-slate-900">Marcus Thorne</td>
                  <td className="px-6 py-3.5 text-slate-500">m.thorne@acmecorp.com</td>
                  <td className="px-6 py-3.5">VP Engineering</td>
                  <td className="px-6 py-3.5 text-center">
                    <span className="text-slate-200 text-sm">☆</span>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded-full">Active</span>
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="hover:bg-slate-50/50">
                  <td className="px-6 py-3.5 font-bold text-slate-900">Linda Zhao</td>
                  <td className="px-6 py-3.5 text-slate-500">l.zhao@acmecorp.com</td>
                  <td className="px-6 py-3.5">Purchasing Manager</td>
                  <td className="px-6 py-3.5 text-center">
                    <span className="text-slate-200 text-sm">☆</span>
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-0.5 rounded-full">Away</span>
                  </td>
                </tr>
              </tbody>
            </table>
            
            {/* Table Pagination Footer bar */}
            <div className="bg-slate-50 border-t border-slate-100 px-6 py-2.5 flex items-center justify-between text-[11px] text-slate-400">
              <span>Showing 3 of 12 contacts</span>
              <div className="flex gap-2">
                <button className="px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-600 disabled:opacity-50" disabled>&lt;</button>
                <button className="px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-600">&gt;</button>
              </div>
            </div>
          </div>

          {/* 3. Danger Zone Block Area */}
          <div className="bg-red-50/40 rounded-xl border border-red-200 p-5 space-y-3">
            <div className="flex items-center gap-2 text-red-700 font-bold text-xs">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              <span>Danger Zone</span>
            </div>
            <p className="text-xs text-slate-500 leading-normal">
              Deleting a company is permanent and will remove all associated metadata. This action cannot be undone.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 items-center text-xs">
              <button className="px-3 py-1.5 bg-white border border-red-200 text-red-600 rounded-md font-bold shadow-sm hover:bg-red-50 transition-colors">
                Delete Company
              </button>
              <span className="text-[11px] text-red-500 font-medium flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500"></span>
                Cannot delete: 3 active deals exist.
              </span>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}