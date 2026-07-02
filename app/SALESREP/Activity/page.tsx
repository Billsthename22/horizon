'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Plus,
  HelpCircle,
  Settings,
  ChevronDown,
  Video,
  Mail,
  AlertTriangle
} from 'lucide-react';

export default function GlobalActivityFeedPage() {
  const [activeNav, setActiveNav] = useState('Activities');
  const [customerFilter, setCustomerFilter] = useState('All Customers');
  const [activityFilter, setActivityFilter] = useState('All Activity Types');

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] text-[#1e293b] font-sans antialiased overflow-hidden select-none">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- CENTRAL SCREEN CANVAS CONTAINER --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* TOP LEVEL BAR ARCHITECTURE */}
        <header className="h-14 border-b border-[#e2e8f0] px-8 flex items-center justify-between shrink-0 bg-white">
          {/* Main Integrated Workspace Input Bar */}
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={15} />
            <input 
              type="text" 
              placeholder="Search activities, customers, or users..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-[#f8fafc] border border-[#e2e8f0] rounded-md focus:outline-none focus:border-[#cbd5e1] placeholder:text-[#94a3b8] font-medium"
            />
          </div>
          
          {/* Right utility tool modules */}
          <div className="flex items-center space-x-4">
            <button className="text-[#64748b] hover:text-[#0f172a] transition-colors">
              <HelpCircle size={18} />
            </button>
            <button className="text-[#64748b] hover:text-[#0f172a] transition-colors">
              <Settings size={18} />
            </button>
            
            <button className="bg-[#0f172a] text-white text-xs font-bold px-3 py-1.5 rounded-md hover:bg-[#1e293b] transition-colors inline-flex items-center space-x-1.5 shadow-sm">
              <Plus size={14} strokeWidth={2.5} />
              <span>Quick Action</span>
            </button>

            <div className="w-px h-5 bg-[#e2e8f0]" />
            
            {/* User Operator Avatar Context */}
            <div className="w-7 h-7 rounded-full bg-[#f1f5f9] overflow-hidden border border-[#cbd5e1] shadow-inner cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80" 
                alt="CSM Lead Account User" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </header>

        {/* --- GLOBAL TIMELINE SCROLLSPACE --- */}
        <main className="flex-1 overflow-y-auto bg-white px-8 py-6">
          <div className="max-w-4xl w-full mx-auto space-y-6">
            
            {/* COMPONENT ENTRY HEADING ACTION SPACE */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-2">
              <div>
                <h1 className="text-xl font-bold text-[#0f172a] tracking-tight">Global Activity Feed</h1>
                <p className="text-xs text-[#64748b] font-medium mt-1">Real-time overview of all customer interactions.</p>
              </div>

              {/* Filtering Controls */}
              <div className="flex space-x-2">
                {/* Customer Dropdown */}
                <div className="relative">
                  <select 
                    value={customerFilter}
                    onChange={(e) => setCustomerFilter(e.target.value)}
                    className="appearance-none bg-white border border-[#e2e8f0] rounded-md pl-3 pr-8 py-1.5 text-xs font-bold text-[#334155] hover:bg-[#f8fafc] focus:outline-none cursor-pointer shadow-sm min-w-[120px]"
                  >
                    <option>All Customers</option>
                  </select>
                  <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] pointer-events-none" />
                </div>

                {/* Activity Types Dropdown */}
                <div className="relative">
                  <select 
                    value={activityFilter}
                    onChange={(e) => setActivityFilter(e.target.value)}
                    className="appearance-none bg-white border border-[#e2e8f0] rounded-md pl-3 pr-8 py-1.5 text-xs font-bold text-[#334155] hover:bg-[#f8fafc] focus:outline-none cursor-pointer shadow-sm min-w-[130px]"
                  >
                    <option>All Activity Types</option>
                  </select>
                  <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] pointer-events-none" />
                </div>
              </div>
            </div>

            {/* TIMELINE FRAME REPLICATED DIRECTLY FROM THE INTERFACE */}
            <div className="border border-[#e2e8f0] bg-white rounded-xl shadow-sm overflow-hidden">
              
              {/* Date Anchor Segment Bar */}
              <div className="bg-[#f8fafc] px-4 py-2 border-b border-[#e2e8f0] text-[10px] font-extrabold uppercase tracking-wider text-[#64748b]">
                Today, Oct 24
              </div>

              {/* Row Matrix Core Stack */}
              <div className="divide-y divide-[#e2e8f0]">
                
                {/* Row Item 1: Video/Meeting Event */}
                <div className="p-4 hover:bg-[#f8fafc]/50 transition-colors flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#e0f2fe] border border-[#bae6fd] flex items-center justify-center text-[#0284c7] shrink-0">
                    <Video size={15} strokeWidth={2.2} />
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-[#0f172a]">
                        Meeting Held <span className="text-[#cbd5e1] font-normal mx-1">•</span> <span className="text-[#475569] font-semibold hover:underline cursor-pointer">Acme Corp</span>
                      </h4>
                      <span className="text-[11px] text-[#64748b] font-medium tracking-tight">10:30 AM</span>
                    </div>
                    <p className="text-[#475569] font-normal leading-relaxed mt-1">
                      Q3 Quarterly Business Review completed. Discussed renewal terms and product adoption metrics. Client expressed satisfaction with recent feature updates.
                    </p>
                    {/* Event Executive Assignee Card */}
                    <div className="flex items-center space-x-2 mt-3">
                      <div className="w-5 h-5 rounded-full bg-[#cbd5e1] overflow-hidden border border-[#e2e8f0]">
                        <img 
                          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=40&q=80" 
                          alt="Sarah Jenkins Profile" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#475569]">Sarah Jenkins</span>
                    </div>
                  </div>
                </div>

                {/* Row Item 2: Mail Event Log */}
                <div className="p-4 hover:bg-[#f8fafc]/50 transition-colors flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#f1f5f9] border border-[#e2e8f0] flex items-center justify-center text-[#475569] shrink-0">
                    <Mail size={15} strokeWidth={2.2} />
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-[#0f172a]">
                        Email Sent <span className="text-[#cbd5e1] font-normal mx-1">•</span> <span className="text-[#475569] font-semibold hover:underline cursor-pointer">Globex</span>
                      </h4>
                      <span className="text-[11px] text-[#64748b] font-medium tracking-tight">09:15 AM</span>
                    </div>
                    <p className="text-[#475569] font-normal leading-relaxed mt-1">
                      Sent onboarding follow-up sequence. Attached getting started guides and scheduled training webinar link.
                    </p>
                    {/* Event Executive Assignee Card */}
                    <div className="flex items-center space-x-2 mt-3">
                      <div className="w-5 h-5 rounded-full bg-[#cbd5e1] overflow-hidden border border-[#e2e8f0]">
                        <img 
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&q=80" 
                          alt="Mike Chen Profile" 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      <span className="text-[11px] font-bold text-[#475569]">Mike Chen</span>
                    </div>
                  </div>
                </div>

                {/* Row Item 3: Alert Ticket Escalation */}
                <div className="p-4 hover:bg-[#f8fafc]/50 transition-colors flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#fef2f2] border border-[#fee2e2] flex items-center justify-center text-[#ef4444] shrink-0">
                    <AlertTriangle size={15} strokeWidth={2.2} />
                  </div>
                  <div className="flex-1 text-xs">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-[#0f172a]">
                        Support Ticket Opened <span className="text-[#cbd5e1] font-normal mx-1">•</span> <span className="text-[#475569] font-semibold hover:underline cursor-pointer">Initech</span>
                      </h4>
                      <span className="text-[11px] text-[#64748b] font-medium tracking-tight">08:42 AM</span>
                    </div>
                    <p className="text-[#475569] font-normal leading-relaxed mt-1">
                      High priority ticket #8942: API authentication failure during peak load. Escalated to tier 3 engineering team.
                    </p>
                    {/* Event Executive Assignee Card */}
                    <div className="flex items-center space-x-2 mt-3">
                      <div className="w-5 h-5 rounded-full bg-[#f1f5f9] flex items-center justify-center text-[9px] font-extrabold text-[#64748b] border border-[#e2e8f0]">
                        SA
                      </div>
                      <span className="text-[11px] font-bold text-[#64748b]">System Automated</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* BOTTOM EXPLICIT RELOAD RUNTIME BUTTON */}
            <div className="flex justify-center pt-2">
              <button className="bg-white border border-[#e2e8f0] text-[#334155] hover:text-[#0f172a] text-xs font-bold px-4 py-2 rounded-lg shadow-sm hover:bg-[#f8fafc] active:scale-[0.98] transition-all">
                Load Older Activities
              </button>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}