import React from 'react';
import { 
  LayoutDashboard, 
  DollarSign, 
  Building2, 
  Users, 
  Calendar, 
  Package, 
  Folder, 
  Mail, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LifeBuoy,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Upload,
  FileText,
  FileSpreadsheet,
  FileCode,
  LayoutGrid,
  List,
  MoreVertical
} from 'lucide-react';

// --- Types ---
interface DocumentItem {
  name: string;
  size: string;
  updatedAt: string;
  typeBadge: 'NEA' | 'PROPOSAL' | 'REPORT';
  linkedEntity: string;
  version: string;
  uploadedBy: string;
  avatarUrl: string;
}

// --- Mock Data ---
const documentsData: DocumentItem[] = [
  { name: 'NDA_Mainframe_Q3.pdf', size: '4.2 MB', updatedAt: 'Updated 2h ago', typeBadge: 'NEA', linkedEntity: 'Mainframe Corp.', version: 'v2.4', uploadedBy: 'Alex Sterling', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
  { name: 'SaaS_Implementation_Plan.docx', size: '1.8 MB', updatedAt: 'Updated Yesterday', typeBadge: 'PROPOSAL', linkedEntity: 'CloudScale Inc.', version: 'v1.0', uploadedBy: 'Marcus Sterling', avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
  { name: 'Q4_Revenue_Forecast.xlsx', size: '840 KB', updatedAt: 'Updated Yesterday', typeBadge: 'REPORT', linkedEntity: 'Internal Strategy', version: 'v1.1', uploadedBy: 'Sarah Doyle', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
];

export default function DocumentsPage() {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#111827] font-sans antialiased">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-[#0B192C] text-gray-400 flex flex-col justify-between border-r border-gray-800 shrink-0">
        <div>
          {/* Logo Section */}
          <div className="p-6 flex items-center gap-3 border-b border-gray-800">
            <div className="h-8 w-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-sm">PH</div>
            <div>
              <h1 className="text-white font-semibold text-sm leading-tight">Project Horizon</h1>
              <span className="text-xs text-gray-500">EXPAND CRM</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            <SidebarLink icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <SidebarLink icon={<DollarSign size={18} />} label="Deals" />
            <SidebarLink icon={<Building2 size={18} />} label="Companies" />
            <SidebarLink icon={<Users size={18} />} label="Contacts" />
            <SidebarLink icon={<Folder size={18} />} label="Documents" active />
            <SidebarLink icon={<Package size={18} />} label="Products" />
            <SidebarLink icon={<Calendar size={18} />} label="Activities" />
            <SidebarLink icon={<Mail size={18} />} label="Email" />
            <SidebarLink icon={<BarChart3 size={18} />} label="Reports" />
            <SidebarLink icon={<Settings size={18} />} label="Settings" />
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          <SidebarLink icon={<HelpCircle size={18} />} label="Help Center" />
          <SidebarLink icon={<LifeBuoy size={18} />} label="Support" />
          <div className="flex items-center gap-3 pt-2">
            <img className="h-9 w-9 rounded-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="User Profile" />
            <div>
              <p className="text-sm font-medium text-white">Alex Sterling</p>
              <p className="text-xs text-gray-500">ADMIN</p>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-2 max-w-md w-full bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search files, entities..." className="bg-transparent text-sm w-full focus:outline-none text-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500 font-medium">Files / All Documents</span>
            <img className="h-7 w-7 rounded-full border border-gray-200" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Avatar" />
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 space-y-6 flex-1 overflow-y-auto">
          
          {/* Header Action Section */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Document Library</h2>
              <p className="text-xs text-gray-500 mt-0.5">Manage, track, and version corporate collateral.</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
                <SlidersHorizontal size={14} />
                Filters
              </button>
              <button className="bg-[#115E59] hover:bg-[#134E4A] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 shadow-sm transition-colors">
                <Upload size={14} />
                Upload New
              </button>
            </div>
          </div>

          {/* --- TOP METRICS GRID --- */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard title="Total Files" value="1,284" badgeText="ACTIVE" badgeVariant="teal" />
            <StatCard title="Pending Review" value="12" badgeText="PENDING REVIEW" badgeVariant="blue" />
            <StatCard title="Shared Entities" value="452" badgeText="SHARED ENTITIES" badgeVariant="gray" />
            
            {/* Storage Progress Card */}
            <div className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Storage Usage</span>
              <div className="mt-2">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-xs text-gray-500">You are using <span className="font-semibold text-gray-900">75%</span> of your 5GB quota</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-1.5">
                  <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <button className="mt-3 text-[11px] font-bold text-blue-600 hover:text-blue-700 text-left">Upgrade Storage →</button>
            </div>
          </div>

          {/* --- DATA REPOSITORY LIST/TABLE --- */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            
            {/* Table Top Controls Bar */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gray-50/40">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Recent Documents</h3>
              <div className="flex items-center border border-gray-200 rounded-lg p-0.5 bg-white">
                <button className="p-1 text-gray-400 hover:text-gray-600 rounded"><LayoutGrid size={14} /></button>
                <button className="p-1 bg-gray-100 text-gray-700 rounded shadow-inner"><List size={14} /></button>
              </div>
            </div>

            {/* Document Rows Wrapper */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-[10px] font-bold text-gray-400 uppercase bg-gray-50/70 tracking-wider">
                    <th className="p-4">Name</th>
                    <th className="p-4">Type</th>
                    <th className="p-4">Linked Entity</th>
                    <th className="p-4">Version</th>
                    <th className="p-4">Uploaded By</th>
                    <th className="p-4 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {documentsData.map((doc, index) => (
                    <tr key={index} className="hover:bg-gray-50/80 transition-colors group">
                      
                      {/* Document Meta Row */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg border ${getFileIconStyle(doc.name)}`}>
                            {getFileIcon(doc.name)}
                          </div>
                          <div>
                            <p className="font-semibold text-blue-600 hover:underline cursor-pointer">{doc.name}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{doc.size} • {doc.updatedAt}</p>
                          </div>
                        </div>
                      </td>

                      {/* Badge Identifier */}
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold tracking-wide ${getBadgeStyle(doc.typeBadge)}`}>
                          {doc.typeBadge}
                        </span>
                      </td>

                      {/* Corporate Association Relation */}
                      <td className="p-4 text-gray-700 font-medium">{doc.linkedEntity}</td>

                      {/* Structural Version Tracking Control */}
                      <td className="p-4 text-gray-500 font-mono">{doc.version}</td>

                      {/* Responsible Administrator Signature profile */}
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <img className="h-5 w-5 rounded-full object-cover" src={doc.avatarUrl} alt={doc.uploadedBy} />
                          <span className="text-gray-600 font-medium">{doc.uploadedBy}</span>
                        </div>
                      </td>

                      {/* Row Action Context Trigger menu list configuration */}
                      <td className="p-4">
                        <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100">
                          <MoreVertical size={14} />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Structured Table Pagination interface footer toolbar segment info */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500 bg-gray-50/30">
              <div>Showing <span className="font-medium text-gray-700">1-3</span> of <span className="font-medium text-gray-700">1,284</span> documents</div>
              <div className="flex items-center gap-1">
                <button className="p-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled><ChevronLeft size={14} /></button>
                <button className="px-2 py-0.5 border border-teal-600 bg-teal-50 text-teal-700 rounded font-medium">1</button>
                <button className="px-2 py-0.5 border border-gray-200 rounded hover:bg-gray-50">2</button>
                <button className="px-2 py-0.5 border border-gray-200 rounded hover:bg-gray-50">3</button>
                <span className="px-0.5">...</span>
                <button className="p-1 border border-gray-200 rounded hover:bg-gray-50"><ChevronRight size={14} /></button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

// --- Dynamic Styling Elements Components Modules Helpers functions classes wrappers ---

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-blue-600/10 text-blue-400' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'}`}>
      {icon}
      <span className="text-xs">{label}</span>
    </a>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  badgeText: string;
  badgeVariant: 'teal' | 'blue' | 'gray';
}

function StatCard({ title, value, badgeText, badgeVariant }: StatCardProps) {
  let badgeClasses = "bg-gray-100 text-gray-600";
  if (badgeVariant === 'teal') badgeClasses = "bg-teal-50 text-teal-700 border border-teal-100";
  if (badgeVariant === 'blue') badgeClasses = "bg-blue-50 text-blue-700 border border-blue-100";

  return (
    <div className="p-4 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
      <div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{title}</span>
        <div className="text-2xl font-bold tracking-tight text-gray-900 mt-2">{value}</div>
      </div>
      <div className="mt-3">
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${badgeClasses}`}>
          {badgeText}
        </span>
      </div>
    </div>
  );
}

function getFileIcon(name: string) {
  if (name.endsWith('.pdf')) return <FileText size={16} />;
  if (name.endsWith('.xlsx')) return <FileSpreadsheet size={16} />;
  return <FileCode size={16} />;
}

function getFileIconStyle(name: string) {
  if (name.endsWith('.pdf')) return 'bg-red-50 text-red-600 border-red-100';
  if (name.endsWith('.xlsx')) return 'bg-emerald-50 text-emerald-600 border-emerald-100';
  return 'bg-blue-50 text-blue-600 border-blue-100';
}

function getBadgeStyle(badge: DocumentItem['typeBadge']) {
  switch (badge) {
    case 'NEA': return 'bg-blue-50 text-blue-700 border border-blue-100';
    case 'PROPOSAL': return 'bg-purple-50 text-purple-700 border border-purple-100';
    case 'REPORT': return 'bg-amber-50 text-amber-700 border border-amber-100';
  }
}