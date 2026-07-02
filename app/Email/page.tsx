'use client';

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  DollarSign, 
  Users, 
  Briefcase, 
  Handshake, 
  FileText, 
  Package, 
  Activity, 
  FileCode, 
  Mail, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  Bell, 
  Search, 
  X,
  Send,
  Save,
  CheckCircle2,
  Clock,
  AlertCircle,
  Filter
} from 'lucide-react';

// Explicit TypeScript Interface Definitions
interface RecipientTag {
  id: string;
  label: string;
  countText: string;
}

interface CampaignMetrics {
  totalRecipients: number;
  sentCount: number;
  pendingCount: number;
  failedCount: number;
}

export default function EmailCampaignPage() {
  // Navigation active states and layout data
  const [campaignName, setCampaignName] = useState('Q3 Product Update');
  const [campaignId] = useState('#EML-84920');
  const [subjectLine, setSubjectLine] = useState('Introducing our new enterprise features for Q3');
  const [selectedTemplate, setSelectedTemplate] = useState('Q3 Product Launch Update (Standard)');
  const [characterCount, setCharacterCount] = useState(46);
  
  // Tag Pills Matrix arrays matching image_df138e.png
  const [recipientTags, setRecipientTags] = useState<RecipientTag[]>([
    { id: 'tag-1', label: 'Enterprise Customers', countText: '4,205 contacts' },
    { id: 'tag-2', label: 'Active Trials Q3', countText: '892 contacts' }
  ]);

  const [metrics, setMetrics] = useState<CampaignMetrics | null>(null);
  const [currentStatus, setCurrentStatus] = useState<'queued' | 'sending' | 'completed'>('sending');

  useEffect(() => {
    // Pipeline initialization mapping directly to image_df138e.png specs
    setMetrics({
      totalRecipients: 5097,
      sentCount: 2040,
      pendingCount: 3057,
      failedCount: 12
    });
  }, []);

  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSubjectLine(e.target.value);
    setCharacterCount(e.target.value.length);
  };

  const removeRecipientTag = (id: string) => {
    setRecipientTags(prev => prev.filter(tag => tag.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-[#082348] antialiased font-sans flex relative selection:bg-[#82c8b5]/30">
      
      {/* ========================================================================= */}
      {/* PERSISTENT LEFT ASIDE SIDEBAR FRAMEWORK                                    */}
      {/* ========================================================================= */}
      <aside className="w-64 bg-[#f8f9fa] border-r border-[#e5e7eb] hidden lg:flex flex-col justify-between sticky top-0 h-screen shrink-0 z-30">
        <div className="flex flex-col overflow-y-auto flex-1">
          
          {/* Main Workspace Workspace Profile Branding Node */}
          <div className="px-6 py-5 border-b border-[#e5e7eb] flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center font-bold text-white text-[11px] tracking-wider">A</div>
            <div className="flex flex-col">
              <h2 className="font-extrabold tracking-tight text-xs text-[#082348] uppercase">Main Workspace</h2>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Enterprise Suite</span>
            </div>
          </div>

          {/* Application Primary View Control Stack */}
          <nav className="p-4 space-y-0.5 flex-1">
            {[
              { label: 'Dashboard', icon: LayoutDashboard },
              { label: 'Deals', icon: DollarSign },
              { label: 'Companies', icon: Users },
              { label: 'Contacts', icon: Briefcase },
              { label: 'Partners', icon: Handshake },
              { label: 'Quote Requests', icon: FileText },
              { label: 'Products', icon: Package },
              { label: 'Activities', icon: Activity },
              { label: 'Documents', icon: FileCode },
              { label: 'Email', icon: Mail, active: true },
              { label: 'Reports', icon: BarChart3 },
              { label: 'Settings', icon: Settings },
            ].map((item, idx) => (
              <button
                key={idx}
                className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all border border-transparent cursor-pointer
                  ${item.active 
                    ? 'bg-[#e5e7eb] text-[#082348] font-black' 
                    : 'text-[#182350]/80 hover:bg-[#e5e7eb]/40 hover:text-[#082348]'
                  }`}
              >
                <item.icon className={`w-4 h-4 shrink-0 ${item.active ? 'text-blue-600' : 'text-[#182350]/50'}`} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-[#e5e7eb] bg-[#f8f9fa]">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-[#182350]/70 hover:text-[#082348] uppercase tracking-wider rounded-lg transition-colors cursor-pointer">
            <Settings className="w-4 h-4 text-gray-400" />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* COCKPIT WORKSPACE CENTRAL HUB ENGINE                                       */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Horizontal Suite Header Control Bar */}
        <header className="w-full bg-[#f8f9fa] border-b border-[#e5e7eb] px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-sm text-[#082348] uppercase tracking-wider">Nexus CRM</h1>
            </div>
            
            <div className="flex items-center gap-2 bg-white border border-[#e5e7eb] px-3 py-1.5 rounded-lg max-w-sm w-full shadow-[0_2px_4px_rgba(8,35,72,0.01)]">
              <Search className="w-3.5 h-3.5 text-[#182350]/50" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent text-xs text-[#082348] font-medium w-full focus:outline-none placeholder-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-1.5 text-[#182350] hover:text-[#082348] rounded-lg transition-colors hover:bg-[#e5e7eb]/40 cursor-pointer">
              <Bell className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-[#182350] hover:text-[#082348] rounded-lg transition-colors hover:bg-[#e5e7eb]/40 cursor-pointer">
              <HelpCircle className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-[#182350] hover:text-[#082348] rounded-lg transition-colors hover:bg-[#e5e7eb]/40 cursor-pointer">
              <Settings className="w-4 h-4" />
            </button>

            <hr className="w-px h-4 bg-[#e5e7eb]" />

            <div className="w-7 h-7 rounded-full bg-[#082348] flex items-center justify-center text-[10px] font-bold text-white tracking-wider">
              E
            </div>
          </div>
        </header>

        {/* Workspace Dynamic Workspace Split Layout Configuration */}
        <main className="p-6 lg:p-8 space-y-6 flex-1 max-w-[1400px] w-full mx-auto">
          
          {/* Header Action Alignment Core Layer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e5e7eb] pb-5">
            <div>
              <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest block mb-0.5">Email Campaign</span>
              <h2 className="text-xl font-black text-[#082348] tracking-tight">{campaignName}</h2>
              <p className="text-[11px] text-gray-400 font-semibold uppercase mt-0.5">Campaign ID: <span className="text-[#082348] font-bold">{campaignId}</span></p>
            </div>
            
            {/* Action State Commits Triggers */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button className="text-xs bg-white hover:bg-[#f8f9fa] text-[#082348] font-bold px-4 py-2 rounded-lg border border-[#e5e7eb] shadow-sm transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 uppercase tracking-wider">
                <Save className="w-3.5 h-3.5 text-gray-400" />
                <span>Save Draft</span>
              </button>
              <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg border border-blue-700 shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center gap-1.5 uppercase tracking-wider">
                <Send className="w-3.5 h-3.5" />
                <span>Send Campaign</span>
              </button>
            </div>
          </div>

          {/* Secondary Structural Main Area Row Blocks Split */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Column Cluster Left Area: Form Configuration Block (2 Weights) */}
            <div className="lg:col-span-2 space-y-5">
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-[0_4px_12px_rgba(8,35,72,0.01)] space-y-5">
                <h3 className="text-xs font-black text-[#082348] uppercase tracking-widest border-b border-[#e5e7eb] pb-3">
                  Campaign Configuration
                </h3>

                {/* Input Text Form: Subject Line */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#082348] uppercase tracking-tight">Subject Line</label>
                    <span className="text-[10px] font-semibold text-gray-400">{characterCount}/100</span>
                  </div>
                  <input 
                    type="text" 
                    value={subjectLine} 
                    onChange={handleSubjectChange}
                    className="w-full bg-white border border-[#e5e7eb] rounded-lg px-3 py-2 text-xs font-medium text-[#082348] focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Enter email subject header message..."
                  />
                </div>

                {/* Dropdown Frame Element Selection Template */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#082348] uppercase tracking-tight">Email Template</label>
                  <div className="relative">
                    <select 
                      value={selectedTemplate}
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      className="w-full bg-white border border-[#e5e7eb] rounded-lg px-3 py-2 text-xs font-medium text-[#082348] appearance-none focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
                    >
                      <option>{selectedTemplate}</option>
                      <option>A/B Product Alternative Grid layout</option>
                      <option>Plain text engineering status brief</option>
                    </select>
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

                {/* Input Search Module Segment: Recipients Matrix Filters */}
                <div className="space-y-2 pt-1">
                  <label className="text-xs font-bold text-[#082348] uppercase tracking-tight block">Recipients</label>
                  
                  <div className="flex items-center gap-2 bg-[#f8f9fa] border border-[#e5e7eb] px-3 py-2 rounded-lg mb-3">
                    <Filter className="w-3.5 h-3.5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Filter tags, segments, or lists..." 
                      className="bg-transparent text-xs text-[#082348] font-medium w-full focus:outline-none placeholder-gray-400"
                    />
                  </div>

                  {/* Active Recipient Filter List Dynamic Token Rows */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {recipientTags.map((tag) => (
                      <div 
                        key={tag.id} 
                        className="flex items-center justify-between p-3 bg-white border border-[#e5e7eb] rounded-lg shadow-sm hover:border-gray-300 transition-colors group"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-md bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                            <Users className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-[#082348] tracking-tight">{tag.label}</span>
                            <span className="text-[10px] text-gray-400 font-medium">{tag.countText}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeRecipientTag(tag.id)}
                          className="p-1 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            </div>

            {/* Column Cluster Right Area: Progress Lifecycles & Analytics (1 Weight) */}
            <div className="space-y-5">
              
              {/* Campaign Deployment Sequential Status Timeline Tracker */}
              <div className="bg-white border border-[#e5e7eb] rounded-xl p-5 shadow-[0_4px_12px_rgba(8,35,72,0.01)] space-y-4">
                <h3 className="text-xs font-bold text-[#082348] uppercase tracking-widest">Campaign Status</h3>
                
                <div className="relative pl-6 space-y-5 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[#e5e7eb]">
                  
                  {/* Step Node 1: Queued State */}
                  <div className="relative flex gap-3 items-start">
                    <div className="absolute left-[-23px] top-0.5 bg-white rounded-full z-10 text-[#10B981]">
                      <CheckCircle2 className="w-4 h-4 bg-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#082348] flex items-center gap-1.5">
                        <span>Queued</span>
                      </h4>
                      <p className="text-[11px] text-gray-400 font-medium">Processed 5,097 recipients</p>
                    </div>
                  </div>

                  {/* Step Node 2: Sending (Active Stage) */}
                  <div className="relative flex gap-3 items-start">
                    <div className="absolute left-[-23px] top-0.5 bg-white rounded-full z-10 text-blue-600">
                      <div className="w-4 h-4 rounded-full border-2 border-blue-600 flex items-center justify-center bg-white">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-blue-600">Sending...</h4>
                      <p className="text-[11px] text-gray-400 font-medium">Batch 2 of 5 in progress</p>
                    </div>
                  </div>

                  {/* Step Node 3: Completed Staging */}
                  <div className="relative flex gap-3 items-start opacity-50">
                    <div className="absolute left-[-23px] top-0.5 bg-white rounded-full z-10 text-gray-300">
                      <Clock className="w-4 h-4 bg-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400">Completed</h4>
                      <p className="text-[11px] text-gray-400 font-medium">Awaiting execution</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Data Counter Matrix Blocks */}
              {metrics && (
                <div className="bg-white border border-[#e5e7eb] rounded-xl shadow-[0_4px_12px_rgba(8,35,72,0.01)] overflow-hidden divide-y divide-[#e5e7eb]">
                  
                  {/* Total Targets Segment Head */}
                  <div className="p-5 bg-white">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Total Recipients</span>
                    <div className="text-2xl font-black text-[#082348] tracking-tight">{metrics.totalRecipients.toLocaleString()}</div>
                  </div>

                  {/* Operational Success Transmission Splits */}
                  <div className="grid grid-cols-2 divide-x divide-[#e5e7eb]">
                    <div className="p-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Sent
                      </span>
                      <div className="text-base font-extrabold text-[#082348]">{metrics.sentCount.toLocaleString()}</div>
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-0.5 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-gray-300" /> Pending
                      </span>
                      <div className="text-base font-extrabold text-[#082348]">{metrics.pendingCount.toLocaleString()}</div>
                    </div>
                  </div>

                  {/* Error Drop Logs Alert Panel Section */}
                  <div className="p-4 bg-red-50 border-t border-red-100 flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block">Failed / Bounced</span>
                      <div className="text-base font-black text-red-700">{metrics.failedCount}</div>
                      <button className="text-[10px] font-bold text-red-600 hover:underline tracking-tight uppercase block pt-0.5">
                        Review bounce logs →
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>

          </div>
        </main>
      </div>

    </div>
  );
}