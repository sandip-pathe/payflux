import React from 'react';
import { ShieldAlert, Users, CreditCard, Landmark, Activity, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setPage: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, setPage }) => {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: Activity },
    { id: 'merchants', label: 'Merchant Onboarding', icon: Users },
    { id: 'transactions', label: 'Transaction Logs', icon: CreditCard },
    { id: 'escrow', label: 'Escrow & Settlement', icon: Landmark },
    { id: 'risk', label: 'Risk & Config', icon: ShieldAlert },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-xl">
              P
            </div>
            <span className="text-xl font-bold tracking-tight">PayFlux Core</span>
          </div>
          <div className="mt-2 text-xs text-slate-400">Internal Admin Dashboard v2.1</div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                activePage === item.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 text-slate-400">
            <Settings size={18} />
            <span className="text-xs">System Config</span>
          </div>
          <div className="mt-2 text-[10px] text-red-400 font-mono">
            API_KEY: sk_live_***URGENT
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        <header className="bg-white border-b px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-800 capitalize">{activePage.replace('-', ' ')}</h1>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold border border-green-200">
              System Operational
            </span>
            <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold border border-gray-300">
              AD
            </div>
          </div>
        </header>
        <div className="p-8 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};
