'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertTriangle,
  FolderMinus
} from 'lucide-react';

export default function OnboardingPipeline() {
  const [activeNav, setActiveNav] = useState('Onboarding');

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- CENTRAL VIEW CANVAS --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* INTERACTIVE WORKSPACE SEARCH HEADER */}
        <header className="h-12 border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
          <div className="relative w-72">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
            <input 
              type="text" 
              placeholder="Search..."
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

        {/* ONBOARDING PIPELINE CONTROL GRID */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50/50 flex flex-col">
          <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col space-y-5">
            
            {/* VIEW HEADER METRICS WRAPPER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight">Onboarding Pipeline</h1>
                <p className="text-[11px] text-slate-400 font-medium mt-0.5">Manage and track customer implementations.</p>
              </div>

              {/* STATS BUBBLE CHIPS */}
              <div className="flex items-center space-x-3">
                {/* Active Onboardings Chip */}
                <div className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 flex flex-col min-w-[110px] shadow-sm">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Active Onboardings</span>
                  <div className="flex items-baseline space-x-1.5 mt-0.5">
                    <span className="text-sm font-extrabold text-slate-900">24</span>
                    <span className="text-[9px] font-bold text-blue-600 inline-flex items-center">
                      <ArrowUpRight size={10} strokeWidth={2.5} className="mr-0.5" />
                      <span>12%</span>
                    </span>
                  </div>
                </div>

                {/* Avg Time to Value Chip */}
                <div className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 flex flex-col min-w-[110px] shadow-sm">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Avg Time to Value</span>
                  <div className="flex items-baseline space-x-1.5 mt-0.5">
                    <span className="text-sm font-extrabold text-slate-900">42d</span>
                    <span className="text-[9px] font-bold text-green-600 inline-flex items-center">
                      <ArrowDownRight size={10} strokeWidth={2.5} className="mr-0.5" />
                      <span>5d</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* KANBAN BOARD CONTAINER GRID */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 items-start overflow-hidden min-h-[480px]">
              
              {/* STAGE 1: PLANNING */}
              <div className="bg-slate-100/60 border border-slate-200/60 rounded-xl p-3 flex flex-col max-h-full overflow-y-auto space-y-2.5 h-full">
                <div className="flex items-center justify-between px-1 shrink-0">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    <h3 className="text-xs font-bold text-slate-700">Planning</h3>
                  </div>
                  <span className="bg-slate-200 text-slate-600 px-1.5 py-0.2 rounded text-[9px] font-bold">2</span>
                </div>

                {/* Account Card 1: Acme Corp */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 tracking-tight">Acme Corp</h4>
                      <span className="text-[10px] text-slate-400 font-semibold">Enterprise Plan</span>
                    </div>
                    <span className="bg-amber-50 border border-amber-100 text-amber-600 font-extrabold text-[9px] px-1.5 py-0.2 rounded uppercase tracking-wide">
                      Medium Risk
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>Progress</span>
                      <span className="text-slate-700">15%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '15%' }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded-full bg-emerald-600 text-white font-extrabold text-[8px] flex items-center justify-center">SJ</div>
                      <span className="text-[10px] font-bold text-slate-500">Sarah J.</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 inline-flex items-center space-x-0.5">
                      <Clock size={11} />
                      <span>60d left</span>
                    </span>
                  </div>
                </div>

                {/* Account Card 2: Globex Inc */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 tracking-tight">Globex Inc</h4>
                      <span className="text-[10px] text-slate-400 font-semibold">Pro Plan</span>
                    </div>
                    <span className="bg-green-50 border border-green-100 text-green-600 font-extrabold text-[9px] px-1.5 py-0.2 rounded uppercase tracking-wide">
                      Low Risk
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>Progress</span>
                      <span className="text-slate-700">5%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '5%' }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded-full bg-indigo-600 text-white font-extrabold text-[8px] flex items-center justify-center">MR</div>
                      <span className="text-[10px] font-bold text-slate-500">Mike R.</span>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 inline-flex items-center space-x-0.5">
                      <Clock size={11} />
                      <span>85d left</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* STAGE 2: KICKOFF */}
              <div className="bg-slate-100/60 border border-slate-200/60 rounded-xl p-3 flex flex-col max-h-full overflow-y-auto space-y-2.5 h-full">
                <div className="flex items-center justify-between px-1 shrink-0">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    <h3 className="text-xs font-bold text-slate-700">Kickoff</h3>
                  </div>
                  <span className="bg-slate-200 text-slate-600 px-1.5 py-0.2 rounded text-[9px] font-bold">1</span>
                </div>

                {/* Account Card 1: Initech */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 transition-all space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 tracking-tight">Initech</h4>
                      <span className="text-[10px] text-slate-400 font-semibold">Enterprise Plan</span>
                    </div>
                    <span className="bg-red-50 border border-red-100 text-red-600 font-extrabold text-[9px] px-1.5 py-0.2 rounded uppercase tracking-wide">
                      High Risk
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>Progress</span>
                      <span className="text-slate-700">25%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: '25%' }} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-4 h-4 rounded-full bg-purple-600 text-white font-extrabold text-[8px] flex items-center justify-center">AL</div>
                      <span className="text-[10px] font-bold text-slate-500">Amanda L.</span>
                    </div>
                    <span className="text-[10px] font-extrabold text-red-600 bg-red-50 px-1.5 py-0.5 rounded text-[9px] inline-flex items-center space-x-0.5 border border-red-100">
                      <AlertTriangle size={10} />
                      <span>12d left</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* STAGE 3: IMPLEMENTATION */}
              <div className="bg-slate-100/60 border border-slate-200/60 rounded-xl p-3 flex flex-col justify-center items-center text-center h-full border-dashed min-h-[260px]">
                <div className="self-start flex items-center space-x-1.5 px-1 pb-3 mb-auto w-full border-b border-slate-200/40 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <h3 className="text-xs font-bold text-slate-700">Implementation</h3>
                </div>
                
                <div className="my-auto py-10 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-slate-200/70 border border-slate-300/40 text-slate-400 flex items-center justify-center mx-auto">
                    <FolderMinus size={16} />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-400 tracking-tight">No active implementations</h5>
                    <p className="text-[9px] text-slate-400 font-medium max-w-[140px] mx-auto mt-0.5">Drag and drop client accounts to advance stages.</p>
                  </div>
                </div>
                <div className="mt-auto w-full invisible" />
              </div>

            </div>

          </div>
        </main>
      </div>
    </div>
  );
}