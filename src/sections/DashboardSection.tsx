import { useEffect, useState } from 'react';
import type { User, PlatformStats, VibeBreakdown } from '@/types';
import { getPlatformStats, getTopTravelers, getVibeBreakdown, getAllUsers } from '@/services/api';
import { Users, MapPin, Shield, TrendingUp, Award, Activity } from 'lucide-react';

const statIcons = [
  <Users key="u" size={28} className="text-[#2dd4bf] opacity-40" />,
  <MapPin key="t" size={28} className="text-[#38bdf8] opacity-40" />,
  <Shield key="s" size={28} className="text-[#2dd4bf] opacity-40" />,
  <TrendingUp key="c" size={28} className="text-[#f59e0b] opacity-40" />,
];

export default function DashboardSection() {
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [topTravelers, setTopTravelers] = useState<User[]>([]);
  const [vibeBreakdown, setVibeBreakdown] = useState<VibeBreakdown | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      setStats(getPlatformStats());
      setTopTravelers(getTopTravelers());
      setVibeBreakdown(getVibeBreakdown(getAllUsers()));
      setLoading(false);
    };
    loadData();
  }, []);

  if (loading || !stats || !vibeBreakdown) {
    return (
      <div className="flex items-center justify-center py-24 text-[#8b949e] gap-3">
        <div className="w-5 h-5 border-2 border-[hsl(220,15%,20%)] border-t-[#2dd4bf] rounded-full animate-spin-slow" />
        <span className="text-sm">Loading dashboard...</span>
      </div>
    );
  }

  const statItems = [
    { label: 'Total Travelers', value: stats.totalUsers, change: '+12% this month', icon: statIcons[0] },
    { label: 'Active Trips', value: stats.totalTrips, change: `${stats.successfulTrips} completed`, icon: statIcons[1] },
    { label: 'Avg Commitment', value: `${stats.avgCommitmentScore}%`, change: 'Platform average', icon: statIcons[2] },
    { label: 'Conflicts Prevented', value: stats.conflictsPrevented, change: 'AI-powered detection', icon: statIcons[3] },
  ];

  const getRankClass = (index: number) => {
    if (index === 0) return 'text-[#fcd34d]';
    if (index === 1) return 'text-[#cbd5e1]';
    if (index === 2) return 'text-[#d97706]';
    return 'text-[#5c6370]';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-[36px] sm:text-[42px] font-black leading-[1.05] text-[#e8e6e3] tracking-[-1px]">
            Dashboard <span className="text-[#2dd4bf]">Overview</span>
          </h1>
          <p className="mt-2 text-[#8b949e] text-[15px] font-normal max-w-[440px] leading-relaxed">
            AI-powered travel companion matching and conflict prevention analytics.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => (
          <div
            key={stat.label}
            className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-6 relative overflow-hidden transition-all duration-200 hover:border-[rgba(45,212,191,0.25)] hover:-translate-y-0.5 group"
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2dd4bf] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute right-5 top-5">{stat.icon}</div>
            <div className="text-[11px] font-semibold uppercase tracking-[1px] text-[#5c6370] mb-3">
              {stat.label}
            </div>
            <div className="font-display text-[36px] font-bold text-[#e8e6e3] leading-none mb-1.5">
              {stat.value}
            </div>
            <div className="text-[12px] text-[#2dd4bf] font-medium">{stat.change}</div>
          </div>
        ))}
      </div>

      {/* Two Column: Top Travelers + Vibe Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Travelers */}
        <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-6 transition-all duration-200 hover:border-[rgba(45,212,191,0.2)]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-[18px] font-bold text-[#e8e6e3]">Top Travelers</h3>
            <span className="text-[11px] font-semibold uppercase tracking-[0.8px] px-2.5 py-1 rounded-full bg-[rgba(45,212,191,0.12)] text-[#2dd4bf]">
              By commitment
            </span>
          </div>
          <div className="space-y-0">
            {topTravelers.map((traveler, i) => (
              <div
                key={traveler.id}
                className="flex items-center gap-3 py-3 border-b border-[hsl(220,15%,20%)] last:border-0 transition-colors hover:bg-[rgba(255,255,255,0.02)] rounded-lg px-2 -mx-2"
              >
                <span className={`font-mono text-[13px] w-5 text-right ${getRankClass(i)}`}>
                  {i + 1}
                </span>
                <img
                  src={traveler.avatarUrl}
                  alt={traveler.name}
                  className="w-9 h-9 rounded-full border border-[hsl(220,15%,20%)] object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-[#e8e6e3] truncate">{traveler.name}</div>
                  <div className="text-[11px] text-[#8b949e]">{traveler.tripCount} trips · {traveler.activityLevel}</div>
                </div>
                <span className="font-mono text-[13px] font-semibold text-[#2dd4bf]">
                  {traveler.commitmentScore}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Vibe Stability */}
        <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-6 transition-all duration-200 hover:border-[rgba(45,212,191,0.2)]">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-[18px] font-bold text-[#e8e6e3]">Vibe Stability</h3>
            <span className="text-[11px] font-semibold uppercase tracking-[0.8px] px-2.5 py-1 rounded-full bg-[rgba(45,212,191,0.12)] text-[#2dd4bf]">
              Breakdown
            </span>
          </div>
          <div className="space-y-4">
            {vibeBreakdown.categories.map((cat) => (
              <div key={cat.label} className="vibe-bar">
                <div className="flex justify-between text-[12px] mb-1.5">
                  <span className="text-[#8b949e]">{cat.label}</span>
                  <span className="font-mono text-[#2dd4bf]">{cat.percentage}%</span>
                </div>
                <div className="h-2 bg-[#1a1d28] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full score-bar-gradient transition-all duration-700"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
                <div className="text-[11px] text-[#5c6370] mt-1">{cat.count} travelers</div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[hsl(220,15%,20%)]">
            <div className="flex items-center gap-2 mb-3">
              <Activity size={14} className="text-[#2dd4bf]" />
              <span className="text-[13px] font-semibold text-[#e8e6e3]">Vibe Score Distribution</span>
            </div>
            <div className="flex gap-2">
              {vibeBreakdown.categories.map((cat) => (
                <div
                  key={cat.label}
                  className="flex-1 rounded-lg p-3 text-center"
                  style={{
                    background:
                      cat.label.includes('Consistent')
                        ? 'rgba(45,212,191,0.08)'
                        : cat.label.includes('Moderate')
                          ? 'rgba(245,158,11,0.08)'
                          : 'rgba(251,113,133,0.08)',
                  }}
                >
                  <div
                    className="font-mono text-[18px] font-bold"
                    style={{
                      color: cat.label.includes('Consistent')
                        ? '#2dd4bf'
                        : cat.label.includes('Moderate')
                          ? '#f59e0b'
                          : '#fb7185',
                    }}
                  >
                    {cat.count}
                  </div>
                  <div className="text-[10px] text-[#5c6370] uppercase tracking-wide mt-0.5">
                    {cat.label.includes('Consistent') ? 'Stable' : cat.label.includes('Moderate') ? 'Variable' : 'Volatile'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Insight Banner */}
      <div className="bg-[rgba(45,212,191,0.06)] border border-[rgba(45,212,191,0.2)] rounded-xl p-4 flex items-start gap-3">
        <Award size={18} className="text-[#2dd4bf] mt-0.5 flex-shrink-0" />
        <div>
          <div className="text-[13px] text-[#2dd4bf] font-medium mb-1">AI Insight</div>
          <div className="text-[13px] text-[#8b949e] leading-relaxed">
            Based on behavioral analysis, the platform has prevented <span className="text-[#2dd4bf] font-semibold">{stats.conflictsPrevented} potential conflicts</span> and handled <span className="text-[#2dd4bf] font-semibold">{stats.dropoutsHandled} dropouts</span> automatically. The average compatibility score across all matches is <span className="text-[#2dd4bf] font-semibold">{stats.avgCompatibilityScore}%</span>.
          </div>
        </div>
      </div>
    </div>
  );
}
