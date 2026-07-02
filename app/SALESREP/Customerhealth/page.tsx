'use client';

import React, { useState } from 'react';
import Sidebar from '@/app/SALESREP/Components/Sidebar';
import {
  Search,
  Plus,
  HelpCircle,
  Settings,
  MoreHorizontal,
  ChevronRight
} from 'lucide-react';

export default function CustomerHealthPage() {
  const [activeNav, setActiveNav] = useState('Customer Health');

  const risksData = [
    {
      id: 'AC',
      name: 'Acme Corp',
      type: 'Usage Drop',
      score: 45,
      typeStyle: 'bg-rose-50 border-rose-100 text-rose-700Dot',
      scoreStyle: 'text-rose-600 font-bold'
    },
    {
      id: 'GI',
      name: 'Global Ind.',
      type: 'Late Payment',
      score: 32,
      typeStyle: 'bg-orange-50 border-orange-100 text-orange-700Dot',
      scoreStyle: 'text-rose-600 font-bold'
    },
    {
      id: 'ST',
      name: 'Stark Tech',
      type: 'Support Volume',
      score: 68,
      typeStyle: 'bg-amber-50 border-amber-100 text-amber-700Dot',
      scoreStyle: 'text-amber-600 font-bold'
    }
  ];

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] text-[#1e293b] font-sans antialiased overflow-hidden select-none">
      
      {/* --- REUSABLE APPLICATION SIDEBAR --- */}
      <Sidebar activeItem={activeNav} onNavigate={(label) => setActiveNav(label)} />

      {/* --- MAIN PAGE CANVAS --- */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]">
        
        {/* TOP NAVBAR ARCHITECTURE */}
        <header className="h-14 border-b border-[#e2e8f0] px-8 flex items-center justify-between shrink-0 bg-white">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]" size={15} />
            <input
              type="text"
              placeholder="Search customers, metrics..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-[#f8fafc] border border-[#e2e8f0] rounded-md focus:outline-none placeholder:text-[#94a3b8] font-medium"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="bg-[#0f172a] text-white text-xs font-bold px-3 py-1.5 rounded-md hover:bg-[#1e293b] transition-colors inline-flex items-center space-x-1.5 shadow-sm">
              <Plus size={14} strokeWidth={2.5} />
              <span>Quick Action</span>
            </button>
            <button className="text-[#64748b] hover:text-[#0f172a] transition-colors">
              <HelpCircle size={18} />
            </button>
            <button className="text-[#64748b] hover:text-[#0f172a] transition-colors">
              <Settings size={18} />
            </button>
            <div className="w-px h-5 bg-[#e2e8f0]" />
            <div className="w-7 h-7 rounded-full bg-teal-800 overflow-hidden border border-[#cbd5e1] flex items-center justify-center text-white text-[10px] font-bold">
              SW
            </div>
          </div>
        </header>

        {/* --- MAIN WORKSPACE SCROLL CONTENT --- */}
        <main className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          
          {/* Header Title Space */}
          <div>
            <h1 className="text-xl font-bold text-[#0f172a] tracking-tight">Customer Health</h1>
            <p className="text-xs text-[#64748b] font-medium mt-1">Monitor overall portfolio health and identify at-risk accounts.</p>
          </div>

          {/* TWO COLUMN GRID LAYOUT */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* LEFT AREA: Health Distribution + Trend charts */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Card 1: Health Distribution */}
              <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-sm relative">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-bold text-[#0f172a]">Health Distribution</h3>
                  <button className="text-[#94a3b8] hover:text-[#475569]">
                    <MoreHorizontal size={16} />
                  </button>
                </div>

                {/* Simulated Bar Graph Layout */}
                <div className="flex items-end h-48 w-full border-b border-[#f1f5f9] pb-2 relative">
                  {/* Y-Axis Labels */}
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-[#94a3b8] font-bold pr-2 -translate-x-1">
                    <span>100%</span>
                    <span>75%</span>
                    <span>50%</span>
                    <span>25%</span>
                    <span>0%</span>
                  </div>

                  {/* Graph Data Bars container */}
                  <div className="flex-1 flex justify-around items-end h-full pl-12 pr-4 z-10">
                    <div className="flex flex-col items-center space-y-2 w-16">
                      <div className="w-10 bg-[#22c55e] rounded-md h-36 transition-all hover:opacity-90" />
                      <span className="text-[10px] text-[#64748b] font-bold">Healthy</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-16">
                      <div className="w-10 bg-[#f59e0b] rounded-md h-10 transition-all hover:opacity-90" />
                      <span className="text-[10px] text-[#64748b] font-bold">Caution</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-16">
                      <div className="w-10 bg-[#dc2626] rounded-md h-4 transition-all hover:opacity-90" />
                      <span className="text-[10px] text-[#64748b] font-bold">At Risk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Portfolio Health Trend */}
              <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-bold text-[#0f172a]">Portfolio Health Trend</h3>
                  <span className="bg-[#f1f5f9] text-[#475569] text-[10px] font-bold px-2 py-1 rounded-md">Last 30 Days</span>
                </div>

                {/* Simulated Line Curve Container */}
                <div className="relative h-44 w-full">
                  <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-[10px] text-[#94a3b8] font-bold">
                    <span>90</span>
                    <span>80</span>
                    <span>70</span>
                  </div>

                  {/* SVG Bezier Area */}
                  <div className="w-full h-full pl-8 pb-4">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 500 120" preserveAspectRatio="none">
                      {/* Grid Lines */}
                      <line x1="0" y1="0" x2="500" y2="0" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="60" x2="500" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                      <line x1="0" y1="120" x2="500" y2="120" stroke="#f8fafc" strokeWidth="1" />
                      
                      {/* Gradient Fill under path */}
                      <defs>
                        <linearGradient id="gradientTrend" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M 0 100 Q 125 75, 250 90 T 500 20 L 500 120 L 0 120 Z" 
                        fill="url(#gradientTrend)" 
                      />

                      {/* Line Stroke */}
                      <path 
                        d="M 0 100 Q 125 75, 250 90 T 500 20" 
                        fill="none" 
                        stroke="#1d4ed8" 
                        strokeWidth="3.5" 
                        strokeLinecap="round"
                      />

                      {/* Endpoint indicator circle */}
                      <circle cx="500" cy="20" r="5" fill="#1d4ed8" />
                    </svg>

                    {/* X-Axis Week Labels */}
                    <div className="flex justify-between text-[10px] text-[#94a3b8] font-bold mt-2">
                      <span>Week 1</span>
                      <span>Week 2</span>
                      <span>Week 3</span>
                      <span>Week 4</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT AREA: Risk Factor Breakdown Progress Bars */}
            <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-sm flex flex-col justify-between h-full">
              <div>
                <h3 className="text-sm font-bold text-[#0f172a] mb-5">Risk Factor Breakdown</h3>
                
                <div className="space-y-5">
                  {/* Item 1 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#475569]">
                      <span>Usage Drop</span>
                      <span className="text-[#0f172a]">42%</span>
                    </div>
                    <div className="w-full bg-[#f1f5f9] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#dc2626] h-full rounded-full" style={{ width: '42%' }} />
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#475569]">
                      <span>Support Volume</span>
                      <span className="text-[#0f172a]">28%</span>
                    </div>
                    <div className="w-full bg-[#f1f5f9] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '28%' }} />
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#475569]">
                      <span>Late Payment</span>
                      <span className="text-[#0f172a]">15%</span>
                    </div>
                    <div className="w-full bg-[#f1f5f9] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#dc2626] h-full rounded-full" style={{ width: '15%' }} />
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#475569]">
                      <span>Exec Sponsor Left</span>
                      <span className="text-[#0f172a]">10%</span>
                    </div>
                    <div className="w-full bg-[#f1f5f9] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#f59e0b] h-full rounded-full" style={{ width: '10%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 invisible">Footer Offset</div>
            </div>

          </div>

          {/* LOWER FULL-WIDTH COMPONENT: Top Risks Data Grid */}
          <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-sm p-5">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-[#0f172a]">Top Risks</h3>
              <button className="text-xs font-bold text-[#2563eb] hover:underline">View All</button>
            </div>

            {/* Custom Table Framing */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#f1f5f9] text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider">
                    <th className="pb-3 font-bold w-1/3">Customer Name</th>
                    <th className="pb-3 font-bold w-1/3 text-center">Risk Type</th>
                    <th className="pb-3 font-bold w-1/6 text-right">Health Score</th>
                    <th className="pb-3 font-bold w-1/12 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9]">
                  {risksData.map((item, index) => (
                    <tr key={index} className="hover:bg-[#f8fafc]/60 transition-colors group">
                      {/* Name Pillar */}
                      <td className="py-3.5 flex items-center space-x-3">
                        <div className="w-6 h-6 rounded bg-[#f1f5f9] text-[10px] font-extrabold text-[#475569] flex items-center justify-center border border-[#e2e8f0]">
                          {item.id}
                        </div>
                        <span className="text-xs font-bold text-[#0f172a]">{item.name}</span>
                      </td>

                      {/* Tag Pill */}
                      <td className="py-3.5 text-center">
                        <span className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100 ${
                          item.type === 'Support Volume' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-rose-50 text-rose-700'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            item.type === 'Support Volume' ? 'bg-amber-500' : 'bg-rose-500'
                          }`} />
                          {item.type}
                        </span>
                      </td>

                      {/* Score Indicator */}
                      <td className="py-3.5 text-right">
                        <span className={item.scoreStyle}>{item.score}</span>
                      </td>

                      {/* Action Chevron */}
                      <td className="py-3.5 text-right pr-2 text-[#94a3b8] group-hover:text-[#475569]">
                        <button className="focus:outline-none">
                          <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

    </div>
  );
}