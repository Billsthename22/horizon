'use client'
import React, { useState } from 'react';

export default function CompaniesList() {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data reflecting the exact rows and statistics visible in the design frame
  const companies = [
    { id: 1, name: 'Nebula Systems', initial: 'N', color: 'bg-indigo-900', industry: 'Software / SaaS', country: 'USA', tier: 'TIER 1', activeDeals: 12, contacts: 48, status: 'Active' },
    { id: 2, name: 'Astra Medical', initial: 'A', color: 'bg-blue-600', industry: 'Healthcare', country: 'Germany', tier: 'TIER 2', activeDeals: 0, contacts: 12, status: 'Inactive' },
    { id: 3, name: 'Fortuna Wealth', initial: 'F', color: 'bg-purple-600', industry: 'Finance', country: 'UK', tier: 'TIER 1', activeDeals: 5, contacts: 24, status: 'Active' },
    { id: 4, name: 'Vertex Logistics', initial: 'V', color: 'bg-red-600', industry: 'Supply Chain', country: 'Singapore', tier: 'TIER 3', activeDeals: 2, contacts: 9, status: 'Churned' },
    { id: 5, name: 'Zenith Retail', initial: 'Z', color: 'bg-emerald-700', industry: 'Consumer Goods', country: 'Canada', tier: 'TIER 1', activeDeals: 22, contacts: 112, status: 'Active' },
  ];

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

          {/* Navigation Links */}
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
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Activities
            </a>
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="space-y-3">
          <button className="w-full bg-[#A3E635]/15 hover:bg-[#A3E635]/25 text-[#A3E635] text-xs font-bold py-2 px-3 rounded transition-colors text-center">
            + Create New
          </button>
          <div className="border-t border-slate-800 pt-3 space-y-2 text-[11px] text-slate-400 px-2">
            <a href="#" className="block hover:text-white">Help Center</a>
            <a href="#" className="block hover:text-white">Settings</a>
          </div>
        </div>
      </aside>

      {/* Main Content Area Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Navigation Bar */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-8 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Minimalist Top Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </span>
              <input 
                type="text" 
                placeholder="Global search..." 
                className="w-64 pl-8 pr-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Marker */}
            <button className="text-slate-400 hover:text-slate-600 relative">
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </button>
            
            {/* User Meta Card */}
            <div className="flex items-center gap-2 text-right">
              <div>
                <p className="text-xs font-bold text-slate-900">Alex Chen</p>
                <p className="text-[9px] text-slate-400 font-medium uppercase tracking-wider">Account Manager</p>
              </div>
              <div className="w-7 h-7 bg-slate-300 rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#334155]" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content Container */}
        <main className="p-8 space-y-6 max-w-[1400px] w-full mx-auto">
          
          {/* Header Action Row */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Companies</h2>
              <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 mt-0.5">
                <span>CRM</span>
                <span>&gt;</span>
                <span className="text-slate-600 font-semibold">Companies List</span>
              </div>
            </div>
            <button className="bg-[#76C7B7] hover:bg-[#63b5a5] text-slate-900 font-bold text-xs py-1.5 px-3 rounded flex items-center gap-1 transition-colors">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              Add Company
            </button>
          </div>

          {/* Quick Stats Grid View */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Card 1: Total Companies */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Companies</p>
                <p className="text-xl font-bold text-slate-900 mt-1">1,284</p>
                <span className="text-[9px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full mt-2 inline-block">
                  ↗ 8% vs last month
                </span>
              </div>
              <div className="text-slate-300">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
            </div>

            {/* Card 2: Industry Distribution Segment Map */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <span>Industry Split</span>
                <svg className="h-3.5 w-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"/></svg>
              </div>
              <div className="space-y-1.5 pt-0.5">
                <div>
                  <div className="flex justify-between text-[10px] text-slate-600 font-medium mb-0.5">
                    <span>SaaS</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[45%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-slate-600 font-medium mb-0.5">
                    <span>Fintech</span>
                    <span>25%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full w-[25%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Active Deals Summary */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Deals</p>
                <p className="text-xl font-bold text-slate-900 mt-1">342</p>
                <span className="text-[9px] text-blue-600 bg-blue-50 px-1.5 py-0.5 font-bold rounded-full mt-2 inline-block">
                  $12.4M Pipeline Value
                </span>
              </div>
              <div className="text-slate-300">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
              </div>
            </div>

            {/* Card 4: Expiring Agreements */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Expiring Agreements</p>
                <p className="text-xl font-bold text-amber-600 mt-1">18</p>
                <p className="text-[9px] text-slate-400 mt-2 font-medium">Requiring review within 30 days</p>
              </div>
              <div className="text-amber-500 bg-amber-50 rounded p-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
            </div>
          </div>

          {/* Complex Filter Control Segment Row */}
          <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              {/* Search input field */}
              <div className="relative flex-1 max-w-xs min-w-[200px]">
                <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></svg>
                </span>
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by company name or industry..." 
                  className="w-full pl-8 pr-3 py-1 bg-white border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Selector dropdown filters matches figma tag list design */}
              <select className="border border-slate-200 rounded text-xs px-2 py-1 bg-white text-slate-600 focus:outline-none"><option>Industry: All</option></select>
              <select className="border border-slate-200 rounded text-xs px-2 py-1 bg-white text-slate-600 focus:outline-none"><option>Country: Global</option></select>
              <select className="border border-slate-200 rounded text-xs px-2 py-1 bg-white text-slate-600 focus:outline-none"><option>Tier: All</option></select>
              
              {/* Active Tag pill */}
              <span className="bg-teal-50 border border-teal-200 text-teal-700 text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
                Status: Active
                <button className="hover:text-teal-900 font-normal">×</button>
              </span>
              <button className="text-[11px] text-slate-400 hover:text-slate-600 font-semibold px-1">Clear all</button>
            </div>

            {/* Layout view controls */}
            <div className="flex items-center gap-2 border-l border-slate-100 pl-3 flex-shrink-0">
              <button className="p-1 border border-slate-200 rounded bg-slate-50 text-slate-600">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>
              </button>
              <button className="p-1 text-slate-400 hover:text-slate-600">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
              </button>
            </div>
          </div>

          {/* Core Table View Data List */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[800px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Name</th>
                    <th className="px-6 py-3.5">Industry</th>
                    <th className="px-6 py-3.5">Country</th>
                    <th className="px-6 py-3.5">Tier</th>
                    <th className="px-6 py-3.5 text-center">Active Deals</th>
                    <th className="px-6 py-3.5 text-center">Contacts</th>
                    <th className="px-6 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {companies.map((company) => (
                    <tr key={company.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer">
                      {/* Name with custom logo badge placeholder */}
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className={`w-7 h-7 ${company.color} text-white font-bold text-xs rounded flex items-center justify-center flex-shrink-0`}>
                          {company.initial}
                        </div>
                        <span className="font-bold text-slate-900 hover:text-blue-600 transition-colors">{company.name}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{company.industry}</td>
                      <td className="px-6 py-4 font-medium">{company.country}</td>
                      {/* Tier level tag indicator */}
                      <td className="px-6 py-4">
                        <span className="text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-1.5 py-0.5 rounded uppercase tracking-wider">
                          {company.tier}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center font-bold text-slate-900">{company.activeDeals}</td>
                      <td className="px-6 py-4 text-center font-medium text-slate-500">{company.contacts}</td>
                      {/* Status dynamic pill configuration selection */}
                      <td className="px-6 py-4">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          company.status === 'Active' ? 'bg-emerald-50 text-emerald-700' :
                          company.status === 'Inactive' ? 'bg-slate-100 text-slate-600' :
                          'bg-red-50 text-red-600'
                        }`}>
                          {company.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Pagination Controls Footer component */}
            <div className="bg-slate-50 border-t border-slate-100 px-6 py-3 flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>Showing 1 to 5 of 1,284 companies</span>
              <div className="flex items-center gap-1">
                <button className="p-1 px-2 border border-slate-200 rounded bg-white text-slate-400 hover:bg-slate-50" disabled>&lt;</button>
                <button className="p-1 px-2 border border-slate-300 rounded bg-slate-800 text-white font-bold">1</button>
                <button className="p-1 px-2 border border-slate-200 rounded bg-white text-slate-600 hover:bg-slate-50">2</button>
                <button className="p-1 px-2 border border-slate-200 rounded bg-white text-slate-600 hover:bg-slate-50">3</button>
                <span className="px-1">...</span>
                <button className="p-1 px-2 border border-slate-200 rounded bg-white text-slate-600 hover:bg-slate-50">257</button>
                <button className="p-1 px-2 border border-slate-200 rounded bg-white text-slate-600 hover:bg-slate-50">&gt;</button>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}