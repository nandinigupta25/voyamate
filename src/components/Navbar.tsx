import { useEffect, useState } from 'react';
import type { TabId } from '@/types';
import { getPlatformStats } from '@/services/api';
import { Shield, LayoutDashboard, Users, GitBranch, AlertTriangle, MapPin } from 'lucide-react';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={14} /> },
  { id: 'travelers', label: 'Travelers', icon: <Users size={14} /> },
  { id: 'matching', label: 'Matching', icon: <GitBranch size={14} /> },
  { id: 'conflicts', label: 'Conflicts', icon: <AlertTriangle size={14} /> },
  { id: 'trips', label: 'Trips', icon: <MapPin size={14} /> },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [stats, setStats] = useState({ totalUsers: 0, totalTrips: 0 });

  useEffect(() => {
    setStats(getPlatformStats());
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 bg-[rgba(12,14,20,0.85)] backdrop-blur-[20px] border-b border-[hsl(220,15%,20%)]">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2dd4bf] to-[#38bdf8] flex items-center justify-center">
          <Shield size={16} className="text-[#0c0e14]" />
        </div>
        <span className="font-display text-[20px] font-bold text-[#e8e6e3] tracking-[-0.3px]">
          VoyaMate
        </span>
      </div>

      <div className="hidden md:flex items-center gap-1 bg-[#1a1d28] rounded-xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 cursor-pointer
              ${activeTab === tab.id 
                ? 'bg-[#2dd4bf] text-[#0c0e14]' 
                : 'text-[#8b949e] hover:text-[#e8e6e3] hover:bg-[rgba(255,255,255,0.06)]'
              }
            `}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="hidden lg:flex items-center gap-5">
        <div className="text-[12px] text-[#8b949e] font-mono">
          Travelers: <span className="text-[#2dd4bf] font-semibold">{stats.totalUsers}</span>
        </div>
        <div className="text-[12px] text-[#8b949e] font-mono">
          Trips: <span className="text-[#2dd4bf] font-semibold">{stats.totalTrips}</span>
        </div>
      </div>

      <div className="flex md:hidden items-center gap-1">
        <select
          value={activeTab}
          onChange={(e) => onTabChange(e.target.value as TabId)}
          className="bg-[#1a1d28] text-[#e8e6e3] text-[13px] rounded-lg px-3 py-1.5 border border-[hsl(220,15%,20%)] outline-none"
        >
          {tabs.map((tab) => (
            <option key={tab.id} value={tab.id}>{tab.label}</option>
          ))}
        </select>
      </div>
    </nav>
  );
}
