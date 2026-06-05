import { useState, useEffect } from 'react';
import type { User, ConflictResult } from '@/types';
import { getAllUsers, predictConflicts } from '@/services/api';
import { Zap, AlertTriangle, Shield, Lightbulb, Activity, Heart, Wallet, Clock } from 'lucide-react';

export default function ConflictsSection() {
  const [users, setUsers] = useState<User[]>([]);
  const [userA, setUserA] = useState<string>('');
  const [userB, setUserB] = useState<string>('');
  const [result, setResult] = useState<ConflictResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    setUsers(getAllUsers());
  }, []);

  const handlePredict = () => {
    if (!userA || !userB || userA === userB) return;
    const prediction = predictConflicts(Number(userA), Number(userB));
    if (prediction) {
      setResult(prediction);
      setShowResult(true);
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <Shield size={16} className="text-[#2dd4bf]" />;
      case 'moderate': return <Activity size={16} className="text-[#f59e0b]" />;
      case 'high': return <AlertTriangle size={16} className="text-[#fb7185]" />;
      case 'critical': return <Zap size={16} className="text-[#ef4444]" />;
      default: return <Activity size={16} className="text-[#8b949e]" />;
    }
  };

  const getRiskStyle = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-[rgba(45,212,191,0.15)] text-[#2dd4bf] border-[rgba(45,212,191,0.3)]';
      case 'moderate': return 'bg-[rgba(245,158,11,0.15)] text-[#f59e0b] border-[rgba(245,158,11,0.3)]';
      case 'high': return 'bg-[rgba(251,113,133,0.15)] text-[#fb7185] border-[rgba(251,113,133,0.3)]';
      case 'critical': return 'bg-[rgba(239,68,68,0.2)] text-[#ef4444] border-[rgba(239,68,68,0.4)]';
      default: return 'bg-[#1a1d28] text-[#8b949e]';
    }
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Activity')) return <Activity size={14} />;
    if (category.includes('Budget')) return <Wallet size={14} />;
    if (category.includes('Social')) return <Heart size={14} />;
    if (category.includes('Schedule')) return <Clock size={14} />;
    return <AlertTriangle size={14} />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-display text-[36px] sm:text-[42px] font-black leading-[1.05] text-[#e8e6e3] tracking-[-1px]">
          Conflict <span className="text-[#fb7185]">Predictor</span>
        </h1>
        <p className="mt-2 text-[#8b949e] text-[15px] max-w-[440px] leading-relaxed">
          AI-powered conflict prediction between two travelers before they commit to a trip together.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-7">
        <h3 className="font-display text-[22px] font-bold text-[#e8e6e3] mb-6">Compare Two Travelers</h3>
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1.5 block">
              Traveler A
            </label>
            <select
              value={userA}
              onChange={(e) => setUserA(e.target.value)}
              className="w-full bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
            >
              <option value="">— Select traveler —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 w-full">
            <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1.5 block">
              Traveler B
            </label>
            <select
              value={userB}
              onChange={(e) => setUserB(e.target.value)}
              className="w-full bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
            >
              <option value="">— Select traveler —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handlePredict}
            disabled={!userA || !userB || userA === userB}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#fb7185] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#f87171] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(251,113,133,0.3)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 whitespace-nowrap"
          >
            <Zap size={16} />
            Predict Conflicts
          </button>
        </div>
        {userA && userB && userA === userB && (
          <p className="text-[12px] text-[#fb7185] mt-2 flex items-center gap-1">
            <AlertTriangle size={12} />
            Please select two different travelers.
          </p>
        )}
      </div>

      {/* Results */}
      {showResult && result && (
        <div className="space-y-4 animate-fade-in">
          {/* Overall Assessment */}
          <div className={`bg-card-glass border rounded-xl p-6 ${getRiskStyle(result.overallRisk)}`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0">
                {getRiskIcon(result.overallRisk)}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h3 className="font-display text-[22px] font-bold capitalize">
                    {result.overallRisk} Risk
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.5px] px-2.5 py-0.5 rounded-full bg-[rgba(255,255,255,0.15)]">
                    {result.compatibilityScore}% compatible
                  </span>
                </div>
                <p className="text-[13px] opacity-80">
                  Comparing <strong>{result.userA.name}</strong> and <strong>{result.userB.name}</strong> — 
                  {result.overallRisk === 'low' 
                    ? ' These travelers are highly compatible with minimal conflict risk.'
                    : result.overallRisk === 'moderate'
                      ? ' Some friction expected. Proper planning can mitigate most issues.'
                      : ' Significant differences detected. Careful consideration advised.'}
                </p>
              </div>
            </div>
          </div>

          {/* User Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[result.userA, result.userB].map((user) => (
              <div key={user.id} className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full border border-[hsl(220,15%,20%)] object-cover" />
                  <div>
                    <div className="font-display text-[16px] font-bold text-[#e8e6e3]">{user.name}</div>
                    <div className="text-[11px] text-[#8b949e]">{user.activityLevel} · {user.budgetStrictness} · {user.socialLevel}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[12px]">
                  <div className="flex items-center gap-1.5 text-[#8b949e]">
                    <Activity size={12} className="text-[#38bdf8]" />
                    {user.activityLevel}
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8b949e]">
                    <Wallet size={12} className="text-[#f59e0b]" />
                    {user.budgetStrictness}
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8b949e]">
                    <Heart size={12} className="text-[#a78bfa]" />
                    {user.socialLevel}
                  </div>
                  <div className="flex items-center gap-1.5 text-[#8b949e]">
                    <Clock size={12} className="text-[#2dd4bf]" />
                    {user.wakeUpTime}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Conflict Predictions */}
          <div>
            <h3 className="font-display text-[18px] font-bold text-[#e8e6e3] mb-4 flex items-center gap-2">
              <AlertTriangle size={18} className="text-[#f59e0b]" />
              Predicted Conflicts
            </h3>
            <div className="space-y-3">
              {result.predictions.map((pred, i) => (
                <div key={i} className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-5 transition-all hover:border-[rgba(251,113,133,0.2)]">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[#fb7185]">{getCategoryIcon(pred.category)}</span>
                      <span className="font-semibold text-[#e8e6e3] text-[15px]">{pred.category}</span>
                    </div>
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.5px] px-2.5 py-0.5 rounded-full ${getRiskStyle(pred.severity)}`}>
                      {pred.severity}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#8b949e] leading-relaxed mb-3">{pred.description}</p>
                  <div className="flex items-center gap-2 text-[12px] text-[#2dd4bf]">
                    <Lightbulb size={13} />
                    <span>{pred.resolution}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!showResult && (
        <div className="text-center py-16 text-[#8b949e]">
          <Zap size={48} className="mx-auto mb-4 opacity-40" />
          <p className="text-[15px] leading-relaxed">
            Select two travelers to predict potential conflicts and get resolution recommendations.
          </p>
        </div>
      )}
    </div>
  );
}
