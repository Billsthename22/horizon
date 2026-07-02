'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import { 
  Search, 
  User, 
  Settings, 
  Plus, 
  MapPin, 
  Globe, 
  Edit2, 
  Eye, 
  Mail, 
  MessageSquare,
  Users2,
  Bell,
  BarChart3
} from 'lucide-react';

export default function ProfileSettingsCenter() {
  const [activeNav, setActiveNav] = useState('Profile');

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 antialiased overflow-hidden">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- CENTRAL VIEW CANVAS --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        
        {/* INTERACTIVE WORKSPACE HEADER */}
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

        {/* MAIN PROFILE CONTENTS */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50/50">
          <div className="max-w-5xl mx-auto space-y-6">
            
            {/* HERO PROFILE HEADER */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-center justify-between relative overflow-hidden">
              <div className="flex items-center space-x-5">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-slate-200 shrink-0 shadow-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
                    alt="Alex Rivers Portrait" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="space-y-1.5">
                  <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">Alex Rivers</h1>
                  <p className="text-xs text-slate-500 font-semibold">Senior Customer Success Manager</p>
                  <div className="flex items-center space-x-2 pt-0.5">
                    <span className="bg-blue-50 border border-blue-100 text-blue-600 px-2 py-0.5 rounded text-[9px] font-bold inline-flex items-center space-x-1 uppercase tracking-wide">
                      <MapPin size={10} />
                      <span>New York, USA</span>
                    </span>
                    <span className="bg-slate-100 border border-slate-200 text-slate-600 px-2 py-0.5 rounded text-[9px] font-bold inline-flex items-center space-x-1 uppercase tracking-wide">
                      <Globe size={10} />
                      <span>EST (UTC-5)</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <button className="bg-white border border-slate-200 rounded-md text-slate-700 text-[10px] font-bold px-2.5 py-1.5 hover:bg-slate-50 transition-colors inline-flex items-center space-x-1 shadow-sm">
                <Edit2 size={11} className="text-slate-500" />
                <span>Edit Profile</span>
              </button>
            </div>

            {/* TWO-COLUMN METRIC AND CONFIG GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              
              {/* LEFT & CENTER MAIN REGION */}
              <div className="md:col-span-2 space-y-6">
                
                {/* MY PORTFOLIO SUMMARY REGION */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-0.5">
                    <h2 className="text-xs font-bold text-slate-900 tracking-tight uppercase inline-flex items-center space-x-1.5">
                      <BarChart3 size={14} className="text-blue-500" />
                      <span>My Portfolio Summary</span>
                    </h2>
                    <button className="text-[10px] font-bold text-blue-600 hover:underline">View Details</button>
                  </div>

                  {/* 4-GRID PORTFOLIO CARDS */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm text-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Total ARR</span>
                      <span className="text-base font-extrabold text-slate-900 block mt-1.5 tracking-tight">$4.2M</span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm text-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Accounts</span>
                      <span className="text-base font-extrabold text-slate-900 block mt-1.5 tracking-tight">32</span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm text-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Avg Health</span>
                      <span className="text-base font-extrabold text-green-600 block mt-1.5 tracking-tight">● 88</span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm text-center">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Upcoming Renewals</span>
                      <span className="text-base font-extrabold text-slate-900 block mt-1.5 tracking-tight">
                        4 <span className="text-[10px] text-slate-400 font-semibold">/ 90d</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* PERSONAL INFORMATION EDITING FORM PANEL */}
                <div className="space-y-3">
                  <h2 className="text-xs font-bold text-slate-900 tracking-tight uppercase inline-flex items-center space-x-1.5 px-0.5">
                    <User size={14} className="text-blue-500" />
                    <span>Personal Information</span>
                  </h2>

                  <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name Fields Group */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Full Name</label>
                        <input 
                          type="text" 
                          defaultValue="Alex Rivers" 
                          className="w-full text-xs font-medium border border-slate-200 bg-slate-50/50 rounded-lg px-3 py-2 focus:outline-none focus:border-slate-300 text-slate-700" 
                        />
                      </div>

                      {/* Email Input */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Address</label>
                        <input 
                          type="email" 
                          defaultValue="arivers@successworkspace.com" 
                          className="w-full text-xs font-medium border border-slate-200 bg-slate-50/50 rounded-lg px-3 py-2 focus:outline-none focus:border-slate-300 text-slate-700" 
                        />
                      </div>

                      {/* Role Position Title */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Role / Title</label>
                        <input 
                          type="text" 
                          defaultValue="Senior Customer Success Manager" 
                          className="w-full text-xs font-medium border border-slate-200 bg-slate-50/50 rounded-lg px-3 py-2 focus:outline-none focus:border-slate-300 text-slate-700" 
                        />
                      </div>

                      {/* Phone Contact Block */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Phone Number</label>
                        <input 
                          type="text" 
                          defaultValue="+1 (555) 000-0000" 
                          className="w-full text-xs font-medium border border-slate-200 bg-slate-50/50 rounded-lg px-3 py-2 focus:outline-none focus:border-slate-300 text-slate-700" 
                        />
                      </div>

                    </div>

                    {/* CTA Actions Bar */}
                    <div className="flex justify-end pt-2 border-t border-slate-100">
                      <button className="bg-slate-900 text-white text-[10px] font-bold px-4 py-2 rounded-lg hover:bg-slate-800 shadow-sm transition-colors">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT SIDEBAR MODULE CONFIGURATIONS */}
              <div className="space-y-5">
                
                {/* PREFERENCE NOTIFICATION TOGGLES BAR BLOCK */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight inline-flex items-center space-x-1.5">
                    <Bell size={13} className="text-blue-500" />
                    <span>Notifications</span>
                  </h3>

                  <div className="space-y-3.5">
                    {/* Choice Row 1 */}
                    <div className="flex items-start justify-between space-x-4">
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight">Account Health Drops</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">When an account score falls below 60</p>
                      </div>
                      <div className="flex items-center space-x-1 shrink-0">
                        <button className="p-1 rounded text-slate-300 hover:text-slate-600 transition-colors"><Eye size={13} /></button>
                        <button className="p-1 rounded text-blue-600 bg-blue-50 border border-blue-100"><Mail size={13} /></button>
                      </div>
                    </div>

                    {/* Choice Row 2 */}
                    <div className="flex items-start justify-between space-x-4 border-t border-slate-100 pt-3">
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight">Upcoming Renewals</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">30 days before contract ends</p>
                      </div>
                      <div className="flex items-center space-x-1 shrink-0">
                        <button className="p-1 rounded text-blue-600 bg-blue-50 border border-blue-100"><Eye size={13} /></button>
                        <button className="p-1 rounded text-slate-300 hover:text-slate-600 transition-colors"><Mail size={13} /></button>
                      </div>
                    </div>

                    {/* Choice Row 3 */}
                    <div className="flex items-start justify-between space-x-4 border-t border-slate-100 pt-3">
                      <div>
                        <h4 className="text-[11px] font-bold text-slate-800 leading-tight">Mentions & Messages</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">When team tags you</p>
                      </div>
                      <div className="flex items-center space-x-1 shrink-0">
                        <button className="p-1 rounded text-blue-600 bg-blue-50 border border-blue-100"><Eye size={13} /></button>
                        <button className="p-1 rounded text-slate-300 hover:text-slate-600 transition-colors"><Mail size={13} /></button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* TEAM AVAILABILITY STATUS BLOCK LIST */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm space-y-3.5">
                  <h3 className="text-xs font-bold text-slate-900 tracking-tight inline-flex items-center space-x-1.5">
                    <Users2 size={13} className="text-blue-500" />
                    <span>Team Availability</span>
                  </h3>

                  <div className="space-y-3">
                    
                    {/* User Node 1 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-200">
                          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=50&q=80" alt="Sarah Jenkins" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-800 leading-none">Sarah Jenkins</h4>
                          <span className="text-[9px] text-slate-400 font-semibold mt-0.5 block">CS Director</span>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600 p-1"><MessageSquare size={12} /></button>
                    </div>

                    {/* User Node 2 */}
                    <div className="flex items-center justify-between border-t border-slate-50 pt-2.5">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-200">
                          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=50&q=80" alt="David Chen" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-800 leading-none">David Chen</h4>
                          <span className="text-[9px] text-slate-400 font-semibold mt-0.5 block">CSM</span>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600 p-1"><MessageSquare size={12} /></button>
                    </div>

                    {/* User Node 3 */}
                    <div className="flex items-center justify-between border-t border-slate-50 pt-2.5">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-slate-200">
                          <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=50&q=80" alt="Elena Lopez" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-[11px] font-bold text-slate-800 leading-none">Elena Lopez</h4>
                          <span className="text-[9px] text-slate-400 font-semibold mt-0.5 block">Onboarding Spec.</span>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600 p-1"><MessageSquare size={12} /></button>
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