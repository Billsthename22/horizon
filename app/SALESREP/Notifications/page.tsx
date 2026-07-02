'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Settings, 
  Plus, 
  Check, 
  AlertCircle,
  Clock,
  Flag,
  Calendar,
  Layers,
  FileText,
  RefreshCw,
  Terminal
} from 'lucide-react';

export default function NotificationsCenter() {
  const [activeNav, setActiveNav] = useState('Notifications');

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- CENTRAL VIEW CANVAS --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* INTERACTIVE WORKSPACE SEARCH HUB HEADER */}
        <header className="h-12 border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
            <input 
              type="text" 
              placeholder="Search notifications, alerts, logs..."
              className="w-full pl-8 pr-3 py-1 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none placeholder:text-slate-400 font-medium"
            />
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md hover:bg-slate-800 transition-colors inline-flex items-center space-x-1 shadow-sm">
              <Plus size={12} strokeWidth={2.5} />
              <span>Quick Action</span>
            </button>
            <div className="w-px h-4 bg-slate-200 mx-1" />
            <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=60&q=80" 
                alt="User Avatar" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </header>

        {/* NOTIFICATIONS DASHBOARD LAYOUT GRID */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-5">
            
            {/* COMPONENT CONTENT INTRO HEADER */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight">Notifications Center</h1>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Manage your alerts, updates, and system messages.</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="bg-white border border-slate-200 rounded-md text-slate-700 text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-50 transition-colors inline-flex items-center space-x-1 shadow-sm">
                  <Settings size={12} className="text-slate-500" />
                  <span>Settings</span>
                </button>
                <button className="bg-white border border-slate-200 rounded-md text-slate-700 text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-50 transition-colors inline-flex items-center space-x-1 shadow-sm">
                  <Check size={12} className="text-slate-500" />
                  <span>Mark all as read</span>
                </button>
              </div>
            </div>

            {/* TWO-COLUMN SPLIT FEED STRUCTURE */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
              
              {/* LEFT & CENTER PANEL: NOTIFICATION CATEGORIES FEED */}
              <div className="md:col-span-2 space-y-6">
                
                {/* SECTION 1: CRITICAL ACTIONS */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-wider text-red-500 px-0.5">
                    <span>● Critical Actions</span>
                    <span className="bg-red-50 text-red-600 px-1.5 py-0.2 rounded border border-red-100 text-[9px] font-extrabold">2 New</span>
                  </div>

                  {/* Critical Action Alert 1: Health Score Drop */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all relative">
                    <span className="absolute right-4 top-4 text-[10px] font-bold text-slate-400">2h ago</span>
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                        <AlertCircle size={14} />
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 tracking-tight">Health Score Drop: Acme Corp</h4>
                          <p className="text-[11px] text-slate-500 font-medium mt-1 leading-normal max-w-md">
                            Acme Corp's health score dropped below 40. Immediate review required for upcoming QBR.
                          </p>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="bg-slate-100 border border-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded text-[9px] inline-flex items-center space-x-1">
                            <Layers size={10} className="text-slate-400" />
                            <span>Acme Corp</span>
                          </span>
                          <span className="bg-red-50 border border-red-100 text-red-700 font-bold px-2 py-0.5 rounded text-[9px] inline-flex items-center space-x-1 uppercase tracking-wide">
                            <Flag size={9} strokeWidth={2.5} />
                            <span>High Priority</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Critical Action Alert 2: Overdue Renewal */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all relative">
                    <span className="absolute right-4 top-4 text-[10px] font-bold text-slate-400">5h ago</span>
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                        <Clock size={14} />
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 tracking-tight">Overdue Renewal: TechLogix</h4>
                          <p className="text-[11px] text-slate-500 font-medium mt-1 leading-normal max-w-md">
                            Contract renewal for TechLogix is 3 days overdue. Assigned to Account Executive.
                          </p>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <span className="bg-slate-100 border border-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded text-[9px] inline-flex items-center space-x-1">
                            <FileText size={10} className="text-slate-400" />
                            <span>Contract #8492</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: RECENT UPDATES */}
                <div className="space-y-2.5">
                  <div className="flex items-center text-[10px] font-bold uppercase tracking-wider text-blue-600 px-0.5">
                    <span>● Recent Updates</span>
                  </div>

                  {/* Recent Update 1: Milestone Reached */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all relative">
                    <span className="absolute right-4 top-4 text-[10px] font-bold text-slate-400">Yesterday</span>
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 shrink-0 mt-0.5">
                        <Check size={14} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 tracking-tight">Milestone Reached: GlobalNet</h4>
                        <p className="text-[11px] text-slate-500 font-medium mt-1 leading-normal max-w-md">
                          GlobalNet completed Phase 2 Onboarding successfully.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recent Update 2: QBR Scheduled */}
                  <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all relative">
                    <span className="absolute right-4 top-4 text-[10px] font-bold text-slate-400">Oct 24</span>
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 mt-0.5">
                        <Calendar size={14} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900 tracking-tight">QBR Scheduled: Zenith Corp</h4>
                        <p className="text-[11px] text-slate-500 font-medium mt-1 leading-normal max-w-md">
                          QBR meeting confirmed for Nov 15th at 10:00 AM EST.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT SIDEBAR PANEL: FILTERS & INFRASTRUCTURE LOGS */}
              <div className="space-y-4">
                
                {/* CONTROL FILTER BLOCK BOX */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight">Filters</h3>
                  <div className="space-y-2.5 text-[11px] font-bold text-slate-600">
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-slate-900 focus:ring-0 accent-slate-900 w-3.5 h-3.5" />
                        <span className="group-hover:text-slate-900 transition-colors">All Notifications</span>
                      </div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-slate-900 focus:ring-0 accent-slate-900 w-3.5 h-3.5" />
                        <span className="group-hover:text-slate-900 transition-colors text-red-600">Critical Actions</span>
                      </div>
                      <span className="bg-red-50 text-red-600 px-1 py-0.2 text-[9px] rounded-full font-extrabold border border-red-100">2</span>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-slate-900 focus:ring-0 accent-slate-900 w-3.5 h-3.5" />
                        <span className="group-hover:text-slate-900 transition-colors">Updates & Milestones</span>
                      </div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer group">
                      <div className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-slate-900 focus:ring-0 accent-slate-900 w-3.5 h-3.5" />
                        <span className="group-hover:text-slate-900 transition-colors">System Messages</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* INFRASTRUCTURE LOGS BLOCK BOX */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight inline-flex items-center space-x-1.5">
                    <Terminal size={13} className="text-slate-400" />
                    <span>System Updates</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {/* Log Card 1 */}
                    <div className="flex items-start space-x-2.5">
                      <div className="w-5 h-5 rounded bg-slate-50 border border-slate-200 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                        <RefreshCw size={10} />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight">CRM Sync Completed</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">Salesforce data synchronized successfully.</p>
                        <span className="text-[9px] font-bold text-slate-400 block mt-1 uppercase tracking-tight">Today, 04:30 AM</span>
                      </div>
                    </div>

                    {/* Log Card 2 */}
                    <div className="flex items-start space-x-2.5 border-t border-slate-100 pt-3">
                      <div className="w-5 h-5 rounded bg-slate-50 border border-slate-200 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                        <Settings size={10} />
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight">Platform Release v2.4</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">New reporting features are now live and available.</p>
                        <span className="text-[9px] font-bold text-slate-400 block mt-1 uppercase tracking-tight">Oct 20, 2024</span>
                      </div>
                    </div>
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