import { useState, useEffect } from 'react';
import type { User } from '@/types';
import { getAllUsers, createUser } from '@/services/api';
import { Plus, X, MapPin, Heart, Activity, Calendar, DollarSign } from 'lucide-react';

export default function TravelersSection() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<{
    name: string;
    wakeUpTime: string;
    activityLevel: 'low' | 'moderate' | 'high' | 'extreme';
    budgetStrictness: 'strict' | 'moderate' | 'flexible';
    socialLevel: 'introvert' | 'ambivert' | 'extrovert';
    commitmentScore: number;
    bio: string;
  }>({
    name: '',
    wakeUpTime: '7:00 AM',
    activityLevel: 'moderate',
    budgetStrictness: 'moderate',
    socialLevel: 'ambivert',
    commitmentScore: 80,
    bio: '',
  });

  const loadUsers = () => {
    setUsers(getAllUsers());
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = () => {
    if (!formData.name.trim()) return;
    createUser({
      name: formData.name,
      wakeUpTime: formData.wakeUpTime,
      activityLevel: formData.activityLevel,
      budgetStrictness: formData.budgetStrictness,
      socialLevel: formData.socialLevel,
      commitmentScore: formData.commitmentScore,
      bio: formData.bio,
    });
    setFormData({
      name: '', wakeUpTime: '7:00 AM', activityLevel: 'moderate',
      budgetStrictness: 'moderate', socialLevel: 'ambivert', commitmentScore: 80, bio: ''
    });
    setShowForm(false);
    loadUsers();
  };

  const getTraitStyle = (type: string) => {
    switch (type) {
      case 'activity': return 'bg-[rgba(56,189,248,0.12)] text-[#38bdf8]';
      case 'budget': return 'bg-[rgba(245,158,11,0.12)] text-[#f59e0b]';
      case 'social': return 'bg-[rgba(167,139,250,0.12)] text-[#a78bfa]';
      default: return 'bg-[#1a1d28] text-[#8b949e]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] sm:text-[42px] font-black leading-[1.05] text-[#e8e6e3] tracking-[-1px]">
            Traveler <span className="text-[#2dd4bf]">Profiles</span>
          </h1>
          <p className="mt-2 text-[#8b949e] text-[15px] max-w-[440px] leading-relaxed">
            Browse and manage traveler profiles with AI-powered behavioral insights.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2 px-5 py-2.5 bg-[#2dd4bf] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#2ec4b1] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(45,212,191,0.3)] transition-all cursor-pointer self-start"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Cancel' : 'Add Traveler'}
        </button>
      </div>

      {/* Add Traveler Form */}
      {showForm && (
        <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-7 animate-fade-in">
          <h3 className="font-display text-[22px] font-bold text-[#e8e6e3] mb-6">New Traveler Profile</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Full Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Jamie Rivera"
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Wake-Up Time</label>
              <input
                type="text"
                value={formData.wakeUpTime}
                onChange={(e) => setFormData({ ...formData, wakeUpTime: e.target.value })}
                placeholder="e.g. 7:30 AM"
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Activity Level</label>
              <select
                value={formData.activityLevel}
                onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value as 'low' | 'moderate' | 'high' | 'extreme' })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
              >
                <option value="low">Low — Relaxed pace</option>
                <option value="moderate">Moderate — Balanced</option>
                <option value="high">High — Active</option>
                <option value="extreme">Extreme — Adventure seeker</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Budget Style</label>
              <select
                value={formData.budgetStrictness}
                onChange={(e) => setFormData({ ...formData, budgetStrictness: e.target.value as 'strict' | 'moderate' | 'flexible' })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
              >
                <option value="strict">Strict — Budget conscious</option>
                <option value="moderate">Moderate — Balanced</option>
                <option value="flexible">Flexible — Comfort first</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Social Style</label>
              <select
                value={formData.socialLevel}
                onChange={(e) => setFormData({ ...formData, socialLevel: e.target.value as 'introvert' | 'ambivert' | 'extrovert' })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
              >
                <option value="introvert">Introvert</option>
                <option value="ambivert">Ambivert</option>
                <option value="extrovert">Extrovert</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Commitment Score (0-100)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={formData.commitmentScore}
                onChange={(e) => setFormData({ ...formData, commitmentScore: parseInt(e.target.value) || 0 })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Bio</label>
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="A short travel bio..."
                rows={3}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all resize-y min-h-[80px]"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#2dd4bf] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#2ec4b1] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(45,212,191,0.3)] transition-all cursor-pointer"
            >
              <Plus size={16} />
              Create Profile
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex items-center gap-2 px-5 py-2.5 bg-transparent text-[#8b949e] border border-[hsl(220,15%,20%)] rounded-xl text-[14px] font-semibold hover:text-[#e8e6e3] hover:border-[rgba(255,255,255,0.15)] transition-all cursor-pointer"
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Travelers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-5 backdrop-blur-xl transition-all duration-250 hover:border-[rgba(45,212,191,0.3)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(45,212,191,0.1)] group"
          >
            <div className="flex items-start gap-4 mb-4">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-[52px] h-[52px] rounded-full border-2 border-[hsl(220,15%,20%)] object-cover flex-shrink-0 group-hover:border-[#2dd4bf] transition-colors"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-[17px] font-bold text-[#e8e6e3] truncate">{user.name}</h3>
                <div className="flex items-center gap-1.5 text-[11px] text-[#8b949e] mt-0.5">
                  <Calendar size={11} />
                  <span>Joined {new Date(user.joinedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <p className="text-[12px] text-[#8b949e] leading-relaxed mb-4 line-clamp-2">
              {user.bio || 'No bio provided.'}
            </p>

            {/* Traits */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium tracking-wide ${getTraitStyle('activity')}`}>
                {user.activityLevel}
              </span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium tracking-wide ${getTraitStyle('budget')}`}>
                {user.budgetStrictness}
              </span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium tracking-wide ${getTraitStyle('social')}`}>
                {user.socialLevel}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2 text-[12px] text-[#8b949e]">
                <MapPin size={12} className="text-[#38bdf8]" />
                <span>{user.tripCount} trips</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#8b949e]">
                <DollarSign size={12} className="text-[#f59e0b]" />
                <span>${user.totalSpent.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#8b949e]">
                <Heart size={12} className="text-[#fb7185]" />
                <span>Vibe: {user.vibeScore}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#8b949e]">
                <Activity size={12} className="text-[#2dd4bf]" />
                <span>Commit: {user.commitmentScore}%</span>
              </div>
            </div>

            {/* Score Bars */}
            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1">
                  <span>Vibe Score</span>
                  <span className="font-mono text-[#2dd4bf]">{user.vibeScore}%</span>
                </div>
                <div className="h-1 bg-[#1a1d28] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full score-bar-gradient transition-all duration-600"
                    style={{ width: `${user.vibeScore}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold uppercase tracking-[0.8px] text-[#5c6370] mb-1">
                  <span>Commitment</span>
                  <span className="font-mono text-[#2dd4bf]">{user.commitmentScore}%</span>
                </div>
                <div className="h-1 bg-[#1a1d28] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full score-bar-commit transition-all duration-600"
                    style={{ width: `${user.commitmentScore}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
