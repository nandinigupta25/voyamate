import { useState, useEffect } from 'react';
import type { User, MatchResult, RealityReport } from '@/types';
import { getAllUsers, findMatches, computeRealityScore } from '@/services/api';
import { Search, BarChart3, CheckCircle, AlertTriangle, Sparkles, Target, TrendingUp, UserCheck } from 'lucide-react';

export default function MatchingSection() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [matchResults, setMatchResults] = useState<MatchResult[]>([]);
  const [realityReport, setRealityReport] = useState<RealityReport | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [showReality, setShowReality] = useState(false);

  useEffect(() => {
    setUsers(getAllUsers());
  }, []);

  const handleFindMatches = () => {
    if (!selectedUserId) return;
    const results = findMatches(Number(selectedUserId));
    setMatchResults(results);
    setShowResults(true);
    setShowReality(false);
  };

  const handleRealityScore = () => {
    if (!selectedUserId) return;
    const report = computeRealityScore(Number(selectedUserId));
    setRealityReport(report);
    setShowReality(true);
    setShowResults(false);
  };

  const getRiskStyle = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-[rgba(45,212,191,0.15)] text-[#2dd4bf]';
      case 'moderate': return 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b]';
      case 'high': return 'bg-[rgba(251,113,133,0.15)] text-[#fb7185]';
      default: return 'bg-[#1a1d28] text-[#8b949e]';
    }
  };

  const getScoreCircleStyle = (score: number) => {
    if (score >= 85) return 'bg-gradient-to-br from-[#2dd4bf] to-[#38bdf8]';
    if (score >= 70) return 'bg-gradient-to-br from-[#38bdf8] to-[#2dd4bf]';
    if (score >= 50) return 'bg-gradient-to-br from-[#f59e0b] to-[#f97316]';
    return 'bg-gradient-to-br from-[#fb7185] to-[#ef4444]';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-[36px] sm:text-[42px] font-black leading-[1.05] text-[#e8e6e3] tracking-[-1px]">
          AI <span className="text-[#2dd4bf]">Matching</span> Engine
        </h1>
        <p className="mt-2 text-[#8b949e] text-[15px] max-w-[440px] leading-relaxed">
          Find compatible travel companions using behavioral analysis and compatibility scoring.
        </p>
      </div>

      {/* Form */}
      <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-7">
        <h3 className="font-display text-[22px] font-bold text-[#e8e6e3] mb-6">Find Matches</h3>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1.5 block">
              Select Traveler
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="w-full bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
            >
              <option value="">— Choose a traveler —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleFindMatches}
            disabled={!selectedUserId}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#2dd4bf] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#2ec4b1] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(45,212,191,0.3)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 whitespace-nowrap"
          >
            <Search size={16} />
            Find Matches
          </button>
          <button
            onClick={handleRealityScore}
            disabled={!selectedUserId}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1a1d28] text-[#e8e6e3] border border-[hsl(220,15%,20%)] rounded-xl text-[14px] font-semibold hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <BarChart3 size={16} />
            Reality Score
          </button>
        </div>
      </div>

      {/* Match Results */}
      {showResults && matchResults.length > 0 && (
        <div className="space-y-3 animate-fade-in">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} className="text-[#2dd4bf]" />
            <h3 className="font-display text-[20px] font-bold text-[#e8e6e3]">Compatibility Results</h3>
            <span className="text-[12px] text-[#8b949e]">({matchResults.length} matches found)</span>
          </div>

          {matchResults.map((result, i) => (
            <div
              key={result.user.id}
              className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-5 backdrop-blur-xl transition-all duration-200 hover:border-[rgba(45,212,191,0.3)]"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {/* Score Circle */}
                <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${getScoreCircleStyle(result.compatibilityScore)}`}>
                  <span className="font-mono text-[16px] font-semibold text-[#0c0e14]">
                    {result.compatibilityScore}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <img
                      src={result.user.avatarUrl}
                      alt={result.user.name}
                      className="w-8 h-8 rounded-full border border-[hsl(220,15%,20%)] object-cover"
                    />
                    <span className="font-display text-[16px] font-bold text-[#e8e6e3]">{result.user.name}</span>
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.5px] px-2.5 py-0.5 rounded-full ${getRiskStyle(result.conflictRisk)}`}>
                      {result.conflictRisk} risk
                    </span>
                  </div>

                  {/* Match Reasons */}
                  {result.matchReasons.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {result.matchReasons.map((reason, j) => (
                        <span key={j} className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(45,212,191,0.1)] text-[#2dd4bf]">
                          {reason}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Warning Flags */}
                  {result.warningFlags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {result.warningFlags.map((flag, j) => (
                        <span key={j} className="text-[11px] px-2 py-0.5 rounded-full bg-[rgba(251,113,133,0.1)] text-[#fb7185] flex items-center gap-1">
                          <AlertTriangle size={10} />
                          {flag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Reality Score */}
                <div className="flex flex-col items-end flex-shrink-0">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1">Reality</div>
                  <div className="font-mono text-[18px] font-semibold text-[#2dd4bf]">{result.realityScore}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reality Score Report */}
      {showReality && realityReport && (
        <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-7 animate-fade-in">
          <div className="flex items-center gap-2 mb-6">
            <Target size={20} className="text-[#2dd4bf]" />
            <h3 className="font-display text-[22px] font-bold text-[#e8e6e3]">Reality Score Report</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {/* Score Rings */}
            <div className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="w-[90px] h-[90px] rounded-full border-4 border-[hsl(220,15%,20%)] flex flex-col items-center justify-center relative"
                  style={{
                    background: `conic-gradient(#2dd4bf ${realityReport.realityScore * 3.6}deg, transparent 0deg)`,
                    WebkitMask: 'radial-gradient(transparent 55%, black 57%)',
                    mask: 'radial-gradient(transparent 55%, black 57%)',
                  }}
                >
                  <div className="absolute inset-0 rounded-full border-4 border-[hsl(220,15%,20%)]" />
                </div>
                <div className="absolute w-[90px] h-[90px] flex flex-col items-center justify-center">
                  <span className="font-display text-[24px] font-bold text-[#e8e6e3] leading-none">{realityReport.realityScore}</span>
                  <span className="text-[10px] text-[#8b949e] mt-0.5">Reality</span>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-[90px] h-[90px] rounded-full border-4 border-[rgba(45,212,191,0.3)] flex flex-col items-center justify-center">
                  <span className="font-display text-[24px] font-bold text-[#e8e6e3] leading-none">{realityReport.profileScore}</span>
                  <span className="text-[10px] text-[#8b949e] mt-0.5">Profile</span>
                </div>
              </div>
            </div>

            {/* Insights */}
            <div className="flex-1 space-y-4">
              <div>
                <h4 className="text-[13px] font-semibold text-[#e8e6e3] mb-2 flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-[#2dd4bf]" />
                  Behavior Insights
                </h4>
                <ul className="space-y-1.5">
                  {realityReport.behaviorInsights.map((insight, i) => (
                    <li key={i} className="text-[13px] text-[#8b949e] flex items-start gap-2">
                      <CheckCircle size={13} className="text-[#2dd4bf] mt-0.5 flex-shrink-0" />
                      {insight}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[hsl(220,15%,20%)]">
                <h4 className="text-[13px] font-semibold text-[#e8e6e3] mb-2 flex items-center gap-1.5">
                  <UserCheck size={14} className="text-[#f59e0b]" />
                  Profile vs Reality
                </h4>
                <ul className="space-y-1.5">
                  {realityReport.discrepancies.map((d, i) => (
                    <li key={i} className="text-[13px] text-[#8b949e] flex items-start gap-2">
                      <AlertTriangle size={13} className="text-[#f59e0b] mt-0.5 flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!showResults && !showReality && (
        <div className="text-center py-16 text-[#8b949e]">
          <Sparkles size={48} className="mx-auto mb-4 opacity-40" />
          <p className="text-[15px] leading-relaxed">
            Select a traveler to find compatible matches or generate a reality score report.
          </p>
        </div>
      )}
    </div>
  );
}
