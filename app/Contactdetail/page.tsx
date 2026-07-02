'use client'
import React, { useState } from 'react';

export default function ContactDetail() {
  const [primaryContactToggle, setPrimaryContactToggle] = useState(true);
  const [activityNote, setActivityNote] = useState('');

  const handleLogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging activity:', activityNote);
    setActivityNote('');
  };

  return (
    <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-slate-800 overflow-hidden">
      
      {/* 1. Aside - Sidebar Navigation Shell */}
      <aside className="w-64 bg-[#0A1931] text-slate-300 flex flex-col justify-between p-4 flex-shrink-0">
        <div>
          {/* Logo brand area */}
          <div className="mb-8 px-2">
            <h1 className="text-white font-bold text-lg tracking-wide">Project Horizon</h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Ouranos CRM</p>
          </div>

          {/* Navigation Links (Contacts Selected) */}
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Deals
            </a>
            <a href="#" className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-2 rounded-md text-xs font-medium transition-colors">
              Companies
            </a>
            <a href="#" className="flex items-center gap-3 bg-blue-600/30 text-white px-3 py-2 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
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

        {/* Sidebar Footer Support Block */}
        <div className="pt-4 border-t border-slate-800 space-y-2 text-[11px] text-slate-400 px-2">
          <a href="#" className="flex items-center gap-2 hover:text-white transition-colors">
            <span>Settings</span>
          </a>
        </div>
      </aside>

      {/* Main Content Workspace Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Header - Top Navigation Bar */}
        <header className="bg-white border-b border-slate-200 h-14 flex items-center justify-between px-8 flex-shrink-0">
          {/* Breadcrumbs Search input bar mockup */}
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2.5 text-slate-400">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            </span>
            <input 
              type="text" 
              placeholder="Search for contacts, deals, or companies..." 
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-4 ml-4">
            <button className="text-slate-400 hover:text-slate-600 relative">
              <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
            </button>
            <div className="w-7 h-7 bg-slate-300 rounded-full overflow-hidden" />
          </div>
        </header>

        {/* Profile Details Workspace Content Canvas */}
        <main className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-[1400px] w-full mx-auto">
          
          {/* Left Column Stack: Core Profile Parameters & Activity Logging */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Back Button and Title Summary Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button className="p-1 border border-slate-200 bg-white rounded hover:bg-slate-50 text-slate-600 text-xs font-bold transition-colors">
                  &larr;
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-slate-900">Alexander Thorne</h2>
                    <span className="bg-teal-50 text-teal-700 text-[9px] font-bold px-1.5 py-0.5 rounded border border-teal-100 uppercase tracking-wide">
                      Key Contact
                    </span>
                  </div>
                </div>
              </div>

              {/* Detail Header Utilities action row */}
              <div className="flex items-center gap-2">
                <button className="px-3 py-1.5 border border-slate-200 bg-white rounded text-xs font-bold shadow-sm text-slate-700 hover:bg-slate-50 flex items-center gap-1">
                  Edit Profile
                </button>
                <button className="px-3 py-1.5 border border-red-100 bg-red-50 text-red-600 rounded text-xs font-bold shadow-sm hover:bg-red-100/70">
                  Soft Delete
                </button>
              </div>
            </div>

            {/* Profile Meta Info Parameters Card Grid layout */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6">
              
              {/* Profile Large Initials Badge block */}
              <div className="w-16 h-16 bg-[#73C1B0]/20 text-[#2C6A5E] font-bold text-xl rounded-xl flex items-center justify-center flex-shrink-0">
                AT
              </div>

              {/* Core Information Data Columns */}
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Personal Information</span>
                  <p className="mt-1 font-bold text-slate-900 text-sm">Senior Project Director</p>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Linked Company</span>
                  <div className="mt-1 flex items-center gap-2 border border-slate-100 rounded p-1.5 bg-slate-50/50">
                    <div className="w-5 h-5 bg-indigo-900 rounded text-white font-bold text-[9px] flex items-center justify-center">L</div>
                    <div className="min-w-0 text-[11px]">
                      <p className="font-bold text-slate-800 truncate leading-tight">Lumina Systems Inc.</p>
                      <p className="text-[9px] text-slate-400 truncate">Technology &amp; Infrastructure</p>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
                  <a href="mailto:alexander.thorne@lumina-systems.com" className="mt-1 block font-semibold text-blue-600 hover:underline">
                    alexander.thorne@lumina-systems.com
                  </a>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Region / Location</span>
                  <p className="mt-1 font-medium text-slate-800">North America (East)</p>
                </div>
                <div>
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mobile Phone</span>
                  <p className="mt-1 font-medium text-slate-800">+1 (555) 234-8901</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Created</span>
                    <p className="mt-1 font-medium text-slate-600">Jan 12, 2023</p>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Last Activity</span>
                    <p className="mt-1 font-medium text-slate-600">2 days ago</p>
                  </div>
                </div>

                {/* Toggle Input representation row */}
                <div className="sm:col-span-2 pt-2 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">Primary Contact Toggle</span>
                  <button 
                    onClick={() => setPrimaryContactToggle(!primaryContactToggle)}
                    className={`w-8 h-4 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${primaryContactToggle ? 'bg-emerald-500' : 'bg-slate-200'}`}
                  >
                    <div className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${primaryContactToggle ? 'translate-x-4' : 'translate-x-0'}`} />
                  </button>
                </div>
              </div>
            </div>

            {/* Activity History Logs Section Container */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Activity Log</h3>
                <div className="inline-flex rounded border border-slate-200 bg-white p-0.5 text-[10px] font-bold text-slate-400">
                  <button className="px-2 py-0.5 bg-slate-100 text-slate-800 rounded">All</button>
                  <button className="px-2 py-0.5 hover:text-slate-600">Calls</button>
                  <button className="px-2 py-0.5 hover:text-slate-600">Emails</button>
                </div>
              </div>

              {/* Feed List Items Stack */}
              <div className="space-y-4 relative before:absolute before:inset-y-1 before:left-2 before:w-0.5 before:bg-slate-100">
                
                {/* Log Entry 1 */}
                <div className="relative pl-6 space-y-1 text-xs">
                  <span className="absolute left-1 top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white ring-4 ring-emerald-50" />
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900">Outbound Call - Follow-up</span>
                    <span className="text-slate-400">Oct 24, 2023 · 14:30</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Discussed the Q4 roadmap integration. Alexander expressed concerns about hardware delivery timelines but remains optimistic about the software handoff.
                  </p>
                </div>

                {/* Log Entry 2 */}
                <div className="relative pl-6 space-y-1 text-xs">
                  <span className="absolute left-1 top-1 w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white ring-4 ring-blue-50" />
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900">Email Sent - Contract Revision v2</span>
                    <span className="text-slate-400">Oct 22, 2023 · 09:15</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Attached the updated service level agreement with the requested revisions to clause 4.2.
                  </p>
                </div>

                {/* Log Entry 3 */}
                <div className="relative pl-6 space-y-1 text-xs">
                  <span className="absolute left-1 top-1 w-2.5 h-2.5 rounded-full bg-purple-500 border-2 border-white ring-4 ring-purple-50" />
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-900">In-Person Meeting - Site Visit</span>
                    <span className="text-slate-400">Oct 18, 2023 · 11:00</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed">
                    Met at the downtown office for the technical walkthrough. Introduced him to our core engineering team leads.
                  </p>
                </div>
              </div>

              {/* Inline Action input for creating new quick entry logs */}
              <form onSubmit={handleLogActivity} className="pt-2 border-t border-slate-100 flex items-center gap-2">
                <input 
                  type="text" 
                  value={activityNote}
                  onChange={(e) => setActivityNote(e.target.value)}
                  placeholder="Type a note or activity update..." 
                  className="flex-1 bg-slate-50 border border-slate-200 rounded px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button type="submit" className="bg-[#76C7B7] hover:bg-[#63b5a5] text-slate-900 font-bold text-xs py-1.5 px-3 rounded transition-colors flex items-center gap-1">
                  <span>&gt;</span> Log
                </button>
              </form>
            </div>
          </div>

          {/* Right Column Stack: Active Deals Context, Map, & Taxonomy Tags */}
          <div className="space-y-6">
            
            {/* Active Deals Summary Panel */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Active Deals</h3>
              
              {/* Context Warning callout box matching design */}
              <div className="bg-red-50/50 border border-red-100 p-2.5 rounded text-[10px] text-red-700 flex items-start gap-1.5 leading-normal">
                <span className="font-bold text-xs leading-none">!</span>
                <p>
                  <strong className="font-bold">Attention:</strong> Alexander is a primary stakeholder in a deal with &ldquo;At Risk&rdquo; status (Global Expansion Ph. 1).
                </p>
              </div>

              {/* Linked Deal Card 1 */}
              <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/30 text-xs space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-slate-900 truncate">Global Expansion Ph. 1</h4>
                  <span className="text-[9px] bg-red-50 text-red-600 font-bold px-1 rounded uppercase tracking-wide flex-shrink-0">At Risk</span>
                </div>
                <div className="flex justify-between items-baseline text-[11px] text-slate-500">
                  <span>Value: $1,250,000</span>
                  <span className="text-[10px]">Due: Nov 15</span>
                </div>
              </div>

              {/* Linked Deal Card 2 */}
              <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/30 text-xs space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-slate-900 truncate">Cloud Infrastructure Upgrade</h4>
                  <span className="text-[9px] bg-emerald-50 text-emerald-700 font-bold px-1 rounded uppercase tracking-wide flex-shrink-0">On Track</span>
                </div>
                <div className="flex justify-between items-baseline text-[11px] text-slate-500">
                  <span>Value: $420,000</span>
                  <span className="text-[10px]">Due: Dec 01</span>
                </div>
              </div>

              <button className="w-full text-center py-2 border border-dashed border-slate-200 rounded text-xs font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-50 transition-colors">
                + Connect to Existing Deal
              </button>
            </div>

            {/* Mock Headquarters Map Container component */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="h-32 bg-slate-200 relative overflow-hidden flex items-center justify-center">
                {/* Simulated geographic map graphic treatment pattern overlay */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:12px_12px]" />
                <div className="absolute w-24 h-24 rounded-full border border-slate-300 animate-ping opacity-10" />
                {/* Map Center Location Marker pin */}
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full border-2 border-white shadow relative z-10" />
                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 backdrop-blur-xs text-white text-[9px] p-1.5 rounded font-medium truncate">
                  HEADQUARTERS: 2500 Innovation Way, Boston, MA
                </div>
              </div>
            </div>

            {/* Metadata Taxonomy Categorization Tags Block */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Tags</h3>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Decision Maker</span>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Technical</span>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded">Legacy Account</span>
                <button className="px-2 py-0.5 border border-dashed border-slate-200 rounded text-slate-400 hover:text-slate-600 font-normal">
                  +
                </button>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}