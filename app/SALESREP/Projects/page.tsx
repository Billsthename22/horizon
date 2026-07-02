'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Plus,
  Filter,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronRight,
  CalendarDays
} from 'lucide-react';

export default function ProjectsDashboard() {
  const [activeNav, setActiveNav] = useState('Projects');

  // Portfolio tracking dataset corresponding to the visual design
  const portfolioProjects = [
    { name: 'Phase 2 Implementation', customer: 'Acme Corp', status: 'On Track', statusColor: 'bg-blue-50 border-blue-100 text-blue-600', progress: 75, progressColor: 'bg-blue-500' },
    { name: 'Data Migration & Auth', customer: 'Globex Inc', status: 'At Risk', statusColor: 'bg-amber-50 border-amber-100 text-amber-600', progress: 40, progressColor: 'bg-amber-500' },
    { name: 'Enterprise Rollout', customer: 'Stark Industries', status: 'On Track', statusColor: 'bg-blue-50 border-blue-100 text-blue-600', progress: 90, progressColor: 'bg-blue-500' },
    { name: 'Custom API Integration', customer: 'Wayne Enterprises', status: 'Delayed', statusColor: 'bg-red-50 border-red-100 text-red-600', progress: 25, progressColor: 'bg-red-500' },
    { name: 'Q3 Workflow Optimization', customer: 'Initech', status: 'On Track', statusColor: 'bg-blue-50 border-blue-100 text-blue-600', progress: 15, progressColor: 'bg-blue-500' },
  ];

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
              placeholder="Search projects, customers..."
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

        {/* PROJECTS CONTROL PANEL CONTAINER */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-5">
            
            {/* VIEW TITLE INTRO HEAD */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight">Projects</h1>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Manage implementation and optimization portfolios.</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="bg-white border border-slate-200 rounded-md text-slate-700 text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-50 transition-colors inline-flex items-center space-x-1 shadow-sm">
                  <Filter size={12} className="text-slate-500" />
                  <span>Filter</span>
                </button>
                <button className="bg-slate-900 text-white border border-slate-900 rounded-md text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-800 transition-colors inline-flex items-center space-x-1 shadow-sm">
                  <Plus size={12} strokeWidth={2.5} />
                  <span>New Project</span>
                </button>
              </div>
            </div>

            {/* THE FOUR METRIC STRIP SUMMARY TILES */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Card 1: Total Active */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Total Active</span>
                  <div className="p-1 text-slate-400"><Rocket size={14} /></div>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900 block tracking-tight leading-none">42</span>
                  <span className="text-[9px] text-green-600 font-bold block mt-1">▲ +3 this quarter</span>
                </div>
              </div>

              {/* Card 2: On Track */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">On Track</span>
                  <div className="p-1 text-slate-400"><CheckCircle2 size={14} /></div>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900 block tracking-tight leading-none">31</span>
                  <span className="text-[9px] text-slate-400 font-semibold block mt-1">● 74% of portfolio</span>
                </div>
              </div>

              {/* Card 3: At Risk */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">At Risk</span>
                  <div className="p-1 text-slate-400"><AlertTriangle size={14} /></div>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900 block tracking-tight leading-none">8</span>
                  <span className="text-[9px] text-amber-600 font-bold block mt-1">Requires attention</span>
                </div>
              </div>

              {/* Card 4: Delayed */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col justify-between h-24">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Delayed</span>
                  <div className="p-1 text-slate-400"><Clock size={14} /></div>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-slate-900 block tracking-tight leading-none">3</span>
                  <span className="text-[9px] text-red-500 font-bold block mt-1">Escalated to management</span>
                </div>
              </div>

            </div>

            {/* TWO COLUMN GRID LAYOUT: FEED + MILESTONES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
              
              {/* LEFT & CENTER PANEL: PORTFOLIO DATA GRID LIST */}
              <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight">Project Portfolio</h3>
                  <button className="text-[10px] font-bold text-blue-600 hover:underline inline-flex items-center space-x-0.5">
                    <span>View All</span>
                    <ChevronRight size={12} />
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-2.5 px-4">Project Name</th>
                        <th className="py-2.5 px-4">Customer</th>
                        <th className="py-2.5 px-4">Health</th>
                        <th className="py-2.5 px-4 text-right">Progress</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                      {portfolioProjects.map((proj, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3 px-4 font-bold text-slate-900 max-w-[180px] truncate">{proj.name}</td>
                          <td className="py-3 px-4 text-slate-500">{proj.customer}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold border ${proj.statusColor}`}>
                              {proj.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-end space-x-2.5">
                              <div className="w-20 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div className={`h-full ${proj.progressColor}`} style={{ width: `${proj.progress}%` }} />
                              </div>
                              <span className="text-[10px] font-bold text-slate-500 w-6 text-right">{proj.progress}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* RIGHT ROW PANEL: CHRONOLOGICAL UPCOMING MILESTONES TIMELINE */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-4">
                <div className="flex items-center space-x-1.5 border-b border-slate-100 pb-3">
                  <CalendarDays size={14} className="text-slate-400" />
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight">Upcoming Milestones</h3>
                </div>

                {/* Vertical Timeline Track */}
                <div className="relative pl-4 border-l border-slate-200 space-y-5 ml-1.5 py-1">
                  
                  {/* Event 1 */}
                  <div className="relative">
                    {/* Ring Anchor Node */}
                    <div className="absolute -left-[20.5px] top-0.5 w-3 h-3 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center z-10" />
                    <div>
                      <span className="text-[9px] font-extrabold text-blue-600 bg-blue-50 border border-blue-100 px-1.5 py-0.2 rounded uppercase tracking-wide">Tomorrow</span>
                      <h4 className="text-[11px] font-bold text-slate-900 mt-1">Go-Live: Acme Corp</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-normal">Phase 2 Implementation rollout.</p>
                    </div>
                  </div>

                  {/* Event 2 */}
                  <div className="relative">
                    <div className="absolute -left-[20.5px] top-0.5 w-3 h-3 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center z-10" />
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Oct 24</span>
                      <h4 className="text-[11px] font-bold text-slate-900 mt-1">UAT Sign-off</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-normal">Stark Industries Enterprise Rollout.</p>
                    </div>
                  </div>

                  {/* Event 3 */}
                  <div className="relative">
                    <div className="absolute -left-[20.5px] top-0.5 w-3 h-3 rounded-full bg-white border-2 border-red-500 flex items-center justify-center z-10" />
                    <div>
                      <span className="text-[9px] font-extrabold text-red-600 bg-red-50 border border-red-100 px-1.5 py-0.2 rounded uppercase tracking-wide">Oct 28 (Revised)</span>
                      <h4 className="text-[11px] font-bold text-slate-900 mt-1">API Payload Review</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-normal">Wayne Enterprises pending blocker resolution.</p>
                    </div>
                  </div>

                  {/* Event 4 */}
                  <div className="relative">
                    <div className="absolute -left-[20.5px] top-0.5 w-3 h-3 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center z-10" />
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Nov 02</span>
                      <h4 className="text-[11px] font-bold text-slate-900 mt-1">Kickoff Call</h4>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5 leading-normal">Initech Q3 Workflow Optimization.</p>
                    </div>
                  </div>

                </div>

                {/* Footer Bottom Calendar CTA Action Button */}
                <div className="pt-2 border-t border-slate-100">
                  <button className="w-full text-center bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[10px] py-1.5 rounded-md border border-slate-200 transition-colors">
                    View Full Calendar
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