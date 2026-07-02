'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Building2, Globe, Phone, Mail, MapPin, User, Pencil, Trash2, 
  Search, Bell, ChevronRight, SlidersHorizontal, Plus, Network,
  LayoutDashboard, LineChart, Users, Handshake, FileText, Package,
  Calendar, FolderOpen, BarChart3, Settings, HelpCircle, LifeBuoy,
  ShieldCheck, FileSignature
} from 'lucide-react';

// --- TS Type Definitions matching API & Business Rules ---
interface HierarchyNode {
  id: string;
  name: string;
  type: "customer" | "partner" | "vendor"; // Spec: type="customer"
  children?: HierarchyNode[];
}

interface AncestorBreadcrumb {
  id: string;
  name: string;
}

interface Contact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  // Simulate user role evaluation ("admin" | "manager" | "employee")
  const [userRole] = useState<'admin' | 'manager' | 'employee'>('admin'); 
  const isAuthorizedToEdit = userRole === 'admin' || userRole === 'manager';

  // State Management
  const [activeTab, setActiveTab] = useState<'Overview' | 'Contacts' | 'Hierarchy' | 'Activities' | 'Deals' | 'Compliance' | 'Contracts'>('Overview');
  const [isDeleted, setIsDeleted] = useState(false);

  // --- API / Database Mock Data Sets ---
  
  // GET /api/v1/companies/{id}/ancestors
  const ancestors: AncestorBreadcrumb[] = [
    { id: '100', name: 'Global Umbrella Corp' },
    { id: '101', name: 'Acme Americas Holdings' },
  ];

  // GET /api/v1/companies/{id}/hierarchy
  const hierarchyTree: HierarchyNode = {
    id: params.id,
    name: 'Acme Corporation (Self)',
    type: 'customer',
    children: [
      {
        id: '201',
        name: 'Acme West Coast Hub',
        type: 'customer',
        children: [
          { id: '301', name: 'Acme Silicon Valley Branch', type: 'customer' },
          { id: '302', name: 'Acme Seattle Logistics', type: 'customer' }
        ]
      },
      {
        id: '202',
        name: 'Acme EMEA Infrastructure',
        type: 'customer'
      }
    ]
  };

  // GET /api/v1/contacts/?company={id}
  const linkedContacts: Contact[] = [
    { id: 'c1', name: 'John Doe', role: 'VP of Procurement', email: 'j.doe@acmecorp.example.com', phone: '+1 (555) 019-2111' },
    { id: 'c2', name: 'Jane Smith', role: 'Director of Technology', email: 'j.smith@acmecorp.example.com', phone: '+1 (555) 019-2222' },
  ];

  // Global Workspace Navigation Map
  const navigationItems = [
    { label: 'DASHBOARD', icon: LayoutDashboard, href: '#' },
    { label: 'DEALS', icon: LineChart, href: '#' },
    { label: 'COMPANIES', icon: Building2, href: '#', active: true },
    { label: 'CONTACTS', icon: Users, href: '#' },
    { label: 'PARTNERS', icon: Handshake, href: '#' },
    { label: 'QUOTE REQUESTS', icon: FileText, href: '#' },
    { label: 'PRODUCTS', icon: Package, href: '#' },
    { label: 'ACTIVITIES', icon: Calendar, href: '#' },
    { label: 'DOCUMENTS', icon: FolderOpen, href: '#' },
    { label: 'EMAIL', icon: Mail, href: '#' },
    { label: 'REPORTS', icon: BarChart3, href: '#' },
    { label: 'SETTINGS', icon: Settings, href: '#' },
  ];

  // Action Dispatchers
  const handleSoftDelete = () => {
    if (confirm("Are you sure you want to trigger a soft delete on this account? This will cascade visually down to contacts (is_deleted=true).")) {
      // DELETE /api/v1/companies/{id}/
      setIsDeleted(true);
    }
  };

  if (isDeleted) {
    return (
      <div className="min-h-screen bg-[#BFAFA6] flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 text-center max-w-sm">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-6 h-6" />
          </div>
          <h2 className="text-md font-bold text-gray-900 mb-1">404 - Record Not Found</h2>
          <p className="text-xs text-gray-500 mb-4">This record has been soft-deleted or does not exist.</p>
          <button onClick={() => setIsDeleted(false)} className="text-xs font-semibold text-blue-600 hover:underline">Restore (Debug Visual state)</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#BFAFA6] flex items-center justify-center p-4">
      
      {/* Workspace App Canvas Shell */}
      <div className="w-full max-w-[1440px] h-[900px] bg-[#F8FAFC] rounded-xl shadow-2xl flex overflow-hidden border border-gray-200">
        
        {/* SIDE BAR LAYOUT MODULE */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between shrink-0">
          <div>
            <div className="p-5 flex items-center gap-3 border-b border-gray-100">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">N</div>
              <div>
                <h2 className="text-xs font-bold tracking-wider text-gray-900 uppercase">Nexus Enterprise</h2>
                <p className="text-[10px] text-gray-500 font-medium tracking-wide">GLOBAL SALES OPS</p>
              </div>
            </div>

            <nav className="p-3 space-y-0.5">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 text-xs font-medium rounded-md transition-colors ${
                      item.active ? 'text-blue-600 bg-blue-50/50 border-r-2 border-blue-600 font-semibold' : 'text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${item.active ? 'text-blue-600' : 'text-gray-400'}`} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="p-3 border-t border-gray-100 space-y-0.5">
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              <HelpCircle className="w-4 h-4 text-gray-400" /> HELP CENTER
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50 rounded-md">
              <LifeBuoy className="w-4 h-4 text-gray-400" /> SUPPORT
            </Link>
          </div>
        </aside>

        {/* WORKSPACE MASTER VIEWPORTS */}
        <main className="flex-1 flex flex-col min-w-0">
          
          {/* Header Action Row */}
          <header className="h-14 bg-white border-b border-gray-200 px-8 flex items-center justify-between shrink-0">
            <div className="relative w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" placeholder="Search Nexus CRM..." className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none" />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-1 text-gray-400 hover:text-gray-600"><Bell className="w-5 h-5" /></button>
              <div className="w-7 h-7 rounded-full bg-gray-200 overflow-hidden relative">
                <Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Profile" fill className="object-cover" />
              </div>
            </div>
          </header>

          {/* Dynamic Scroll View Area */}
          <div className="flex-1 p-8 overflow-y-auto space-y-4">
            
            {/* ANCESTOR BREADCRUMBS ROW */}
            <nav className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              {ancestors.map((ancestor) => (
                <React.Fragment key={ancestor.id}>
                  <Link href={`/accounts/companies/${ancestor.id}`} className="hover:text-blue-600 transition-colors">
                    {ancestor.name}
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                </React.Fragment>
              ))}
              <span className="text-gray-900 font-semibold truncate">Acme Corporation</span>
            </nav>

            {/* COMPANY HEADER MODULE */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-14 h-14 bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center shadow-sm">
                  <Building2 className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Acme Corporation</h1>
                  <div className="flex gap-2 mt-2">
                    <span className="px-2.5 py-0.5 bg-gray-100 text-gray-600 rounded-md text-[10px] font-semibold uppercase tracking-wider">Technology</span>
                    <span className="px-2.5 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold uppercase tracking-wider border border-blue-100">Tier 1 Strategic</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                {isAuthorizedToEdit ? (
                  <>
                    <button 
                      onClick={() => alert('PATCH /api/v1/companies/{id}/ execution entry point')} 
                      className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit Fields
                    </button>
                    <button 
                      onClick={handleSoftDelete}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-lg text-xs font-semibold transition shadow-sm"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete Account
                    </button>
                  </>
                ) : (
                  <span className="text-[11px] text-gray-400 italic bg-gray-50 px-2.5 py-1 rounded-md border border-gray-100">Read-Only Access</span>
                )}
              </div>
            </div>

            {/* FULL TAB NAVIGATION STRUCTURE */}
            <div className="border-b border-gray-200">
              <nav className="flex gap-6 -mb-px">
                {(['Overview', 'Contacts', 'Hierarchy', 'Activities', 'Deals', 'Compliance', 'Contracts'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 text-xs font-semibold transition-colors border-b-2 ${
                      activeTab === tab ? 'text-blue-600 border-blue-600' : 'text-gray-500 border-transparent hover:text-gray-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* DYNAMIC INDEPENDENT TAB ROUTER PANELS */}
            <div className="pt-2">
              {activeTab === 'Overview' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-7 bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-xs font-bold text-gray-900 tracking-wider uppercase mb-4">Company Info</h3>
                    <div className="grid grid-cols-2 gap-y-4 gap-x-6">
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Website</span>
                        <a href="https://www.acmecorp.example.com" target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline font-medium inline-flex items-center gap-1"><Globe className="w-3 h-3" /> www.acmecorp.example.com</a>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Phone</span>
                        <span className="text-xs text-gray-900 font-medium inline-flex items-center gap-1"><Phone className="w-3 h-3 text-gray-400" /> +1 (555) 019-2834</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Primary Email</span>
                        <a href="mailto:hello@acmecorp.example.com" className="text-xs text-blue-600 hover:underline font-medium inline-flex items-center gap-1"><Mail className="w-3 h-3" /> hello@acmecorp.example.com</a>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Account Owner</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="relative w-4 h-4 rounded-full overflow-hidden bg-gray-200">
                            <Image src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" alt="Sarah" fill className="object-cover" />
                          </div>
                          <span className="text-xs text-gray-900 font-medium">Sarah Jenkins</span>
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Headquarters Address</span>
                        <span className="text-xs text-gray-600 leading-relaxed font-medium flex items-start gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 shrink-0" />
                          <span>1248 Innovation Drive, Suite 400<br />San Francisco, CA 94105, United States</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-5 bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-xs font-bold text-gray-900 tracking-wider uppercase mb-3">Database Statistics</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center">
                        <span className="text-xs text-gray-500 font-medium">Total Linked Contacts</span>
                        <span className="text-xs font-bold text-gray-900 bg-white border px-2 py-0.5 rounded shadow-sm">2 Records</span>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center">
                        <span className="text-xs text-gray-500 font-medium">Max Hierarchy Level Depth</span>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">3 / 5 Levels</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Contacts' && (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="p-4 px-6 flex justify-between items-center border-b border-gray-100">
                    <h3 className="text-xs font-bold text-gray-900 tracking-wider uppercase">Linked Contacts Matrix</h3>
                    <button onClick={() => alert('Action: Pre-fills contact generation wizard')} className="flex items-center gap-1 px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-[11px] shadow-sm">
                      <Plus className="w-3 h-3" /> Add Contact
                    </button>
                  </div>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/70 border-b border-gray-200">
                        <th className="p-3 pl-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contact Name</th>
                        <th className="p-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Corporate Role</th>
                        <th className="p-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Direct Email Address</th>
                        <th className="p-3 pr-6 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Phone No</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                      {linkedContacts.map((contact) => (
                        <tr key={contact.id} className="hover:bg-gray-50/50">
                          <td className="p-3 pl-6 font-medium text-blue-600 hover:underline cursor-pointer inline-flex items-center gap-2"><User className="w-3.5 h-3.5 text-gray-400" /> {contact.name}</td>
                          <td className="p-3 font-medium text-gray-900">{contact.role}</td>
                          <td className="p-3 text-gray-500">{contact.email}</td>
                          <td className="p-3 pr-6 text-gray-500 font-medium">{contact.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'Hierarchy' && (
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                    <Network className="w-4 h-4 text-blue-600" />
                    <h3 className="text-xs font-bold text-gray-900 tracking-wider uppercase">Recursive Account Hierarchy Trees (5-Level Limit)</h3>
                  </div>
                  <div className="p-4 bg-gray-50/60 rounded-xl border border-gray-100">
                    <RenderHierarchyNode node={hierarchyTree} />
                  </div>
                </div>
              )}

              {activeTab === 'Activities' && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 text-center py-12 text-xs text-gray-500">
                  <SlidersHorizontal className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  Activity timeline connected directly via <code className="bg-gray-100 px-1 rounded text-red-600 font-mono">engagement-service</code> orchestrator.
                </div>
              )}

              {activeTab === 'Deals' && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 text-center py-12 text-xs text-gray-500">
                  <LineChart className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  Deals processing dashboard linked safely.
                </div>
              )}

              {activeTab === 'Compliance' && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 text-center py-12 text-xs text-gray-500">
                  <ShieldCheck className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  Governance validation rules and verification status indicators.
                </div>
              )}

              {activeTab === 'Contracts' && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 text-center py-12 text-xs text-gray-500">
                  <FileSignature className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  Active operational service contract registries container.
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

function RenderHierarchyNode({ node }: { node: HierarchyNode }) {
  return (
    <div className="pl-4 border-l border-gray-200 mt-2 space-y-2">
      <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200 shadow-sm w-fit min-w-[240px]">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
        <div className="text-xs">
          <p className="font-bold text-gray-900">{node.name}</p>
          <p className="text-[10px] text-gray-400 capitalize">Account Type: {node.type}</p>
        </div>
      </div>
      {node.children && node.children.map((child) => (
        <RenderHierarchyNode key={child.id} node={child} />
      ))}
    </div>
  );
}