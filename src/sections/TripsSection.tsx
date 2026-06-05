import { useState, useEffect } from 'react';
import type { User, Trip } from '@/types';
import { getAllUsers, getAllTrips, createTrip, joinTrip } from '@/services/api';
import { getDestinationImage } from '@/data/mockData';
import { Plus, X, MapPin, Calendar, Users, DollarSign, Check, UserPlus } from 'lucide-react';

export default function TripsSection() {
  const [users, setUsers] = useState<User[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [joiningTrip, setJoiningTrip] = useState<number | null>(null);
  const [joinUserId, setJoinUserId] = useState<string>('');
  const [notif, setNotif] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    maxParticipants: 6,
    startDate: '',
    endDate: '',
    totalBudget: '',
    creatorId: '',
  });

  const loadData = () => {
    setUsers(getAllUsers());
    setTrips(getAllTrips());
  };

  useEffect(() => {
    loadData();
  }, []);

  const showNotification = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(null), 3000);
  };

  const handleCreateTrip = () => {
    if (!formData.title.trim() || !formData.destination.trim()) return;
    createTrip({
      title: formData.title,
      destination: formData.destination,
      maxParticipants: formData.maxParticipants,
      startDate: formData.startDate || undefined,
      endDate: formData.endDate || undefined,
      totalBudget: formData.totalBudget ? Number(formData.totalBudget) : undefined,
      creatorId: formData.creatorId ? Number(formData.creatorId) : undefined,
    });
    setFormData({
      title: '', destination: '', maxParticipants: 6,
      startDate: '', endDate: '', totalBudget: '', creatorId: ''
    });
    setShowForm(false);
    loadData();
    showNotification('Trip created successfully!');
  };

  const handleJoinTrip = (tripId: number) => {
    if (!joinUserId) return;
    const updated = joinTrip(tripId, Number(joinUserId));
    if (updated) {
      setJoiningTrip(null);
      setJoinUserId('');
      loadData();
      showNotification('Joined trip successfully!');
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-[rgba(56,189,248,0.12)] text-[#38bdf8]';
      case 'confirmed': return 'bg-[rgba(45,212,191,0.12)] text-[#2dd4bf]';
      case 'completed': return 'bg-[rgba(100,255,100,0.08)] text-[#86efac]';
      case 'cancelled': return 'bg-[rgba(251,113,133,0.1)] text-[#fb7185]';
      default: return 'bg-[#1a1d28] text-[#8b949e]';
    }
  };

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-[#38bdf8]';
      case 'confirmed': return 'bg-[#2dd4bf]';
      case 'completed': return 'bg-[#86efac]';
      case 'cancelled': return 'bg-[#fb7185]';
      default: return 'bg-[#8b949e]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Notification */}
      {notif && (
        <div className="fixed bottom-6 right-6 z-[1000] bg-[#11131a] border border-[#2dd4bf] rounded-xl px-5 py-3.5 text-[13px] text-[#e8e6e3] flex items-center gap-2.5 animate-slide-in shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <Check size={16} className="text-[#2dd4bf]" />
          {notif}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-[36px] sm:text-[42px] font-black leading-[1.05] text-[#e8e6e3] tracking-[-1px]">
            Trip <span className="text-[#38bdf8]">Planner</span>
          </h1>
          <p className="mt-2 text-[#8b949e] text-[15px] max-w-[440px] leading-relaxed">
            
          </p>Your intelligent travel companion for group adventures.
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#38bdf8] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(56,189,248,0.3)] transition-all cursor-pointer self-start"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? 'Cancel' : 'Plan Trip'}
        </button>
      </div>

      {/* Add Trip Form */}
      {showForm && (
        <div className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl p-7 animate-fade-in">
          <h3 className="font-display text-[22px] font-bold text-[#e8e6e3] mb-6">Plan a New Trip</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Trip Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Bali Spiritual Retreat"
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Destination</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="e.g. Bali, Indonesia"
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Max Participants</label>
              <input
                type="number"
                min={2}
                max={20}
                value={formData.maxParticipants}
                onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) || 2 })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Start Date</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">End Date</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Total Budget ($)</label>
              <input
                type="number"
                value={formData.totalBudget}
                onChange={(e) => setFormData({ ...formData, totalBudget: e.target.value })}
                placeholder="e.g. 5000"
                className="bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-3">
              <label className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[#5c6370]">Trip Creator</label>
              <select
                value={formData.creatorId}
                onChange={(e) => setFormData({ ...formData, creatorId: e.target.value })}
                className="w-full sm:w-auto bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-xl px-4 py-2.5 text-[#e8e6e3] text-[14px] outline-none focus:border-[#2dd4bf] focus:shadow-[0_0_0_3px_rgba(45,212,191,0.1)] transition-all appearance-none"
              >
                <option value="">— Select creator —</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button
              onClick={handleCreateTrip}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#38bdf8] text-[#0c0e14] rounded-xl text-[14px] font-semibold hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(56,189,248,0.3)] transition-all cursor-pointer"
            >
              <Plus size={16} />
              Create Trip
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

      {/* Trips Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="bg-card-glass border border-[hsl(220,15%,20%)] rounded-xl overflow-hidden backdrop-blur-xl transition-all duration-250 hover:border-[rgba(56,189,248,0.3)] hover:-translate-y-0.5 group"
          >
            {/* Destination Image */}
            <div className="relative h-40 overflow-hidden">
              <img
                src={getDestinationImage(trip.id)}
                alt={trip.destination}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,14,20,0.9)] to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <div className="flex items-center gap-1.5 text-[12px] text-[#8b949e] mb-1">
                  <MapPin size={12} className="text-[#38bdf8]" />
                  {trip.destination}
                </div>
                <h3 className="font-display text-[20px] font-bold text-[#e8e6e3]">{trip.title}</h3>
              </div>
              <div className="absolute top-3 right-3">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.5px] px-2.5 py-1 rounded-full ${getStatusStyle(trip.status)}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${getStatusDot(trip.status)}`} />
                  {trip.status}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Dates & Budget */}
              <div className="flex flex-wrap gap-4 mb-4 text-[12px] text-[#8b949e]">
                {trip.startDate && trip.endDate && (
                  <div className="flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#2dd4bf]" />
                    <span className="font-mono">{new Date(trip.startDate).toLocaleDateString()} — {new Date(trip.endDate).toLocaleDateString()}</span>
                  </div>
                )}
                {trip.totalBudget && (
                  <div className="flex items-center gap-1.5">
                    <DollarSign size={12} className="text-[#f59e0b]" />
                    <span className="font-mono">${trip.totalBudget.toLocaleString()}</span>
                  </div>
                )}
              </div>

              {/* Participants */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="flex -space-x-2">
                    {trip.participants.map((p) => (
                      <img
                        key={p.id}
                        src={p.avatarUrl}
                        alt={p.name}
                        title={p.name}
                        className="w-8 h-8 rounded-full border-2 border-[#0c0e14] object-cover"
                      />
                    ))}
                  </div>
                  <span className="ml-3 text-[11px] text-[#8b949e]">
                    {trip.participants.length}/{trip.maxParticipants}
                  </span>
                </div>
                <Users size={16} className="text-[#5c6370]" />
              </div>

              {/* Participant List */}
              <div className="space-y-1.5 mb-4">
                {trip.participants.map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-[12px]">
                    <span className="text-[#e8e6e3]">{p.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#8b949e]">V:{p.vibeScore}</span>
                      <span className="text-[#2dd4bf]">C:{p.commitmentScore}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Join Section */}
              {trip.participants.length < trip.maxParticipants && trip.status !== 'completed' && trip.status !== 'cancelled' && (
                <div className="pt-3 border-t border-[hsl(220,15%,20%)]">
                  {joiningTrip === trip.id ? (
                    <div className="flex gap-2">
                      <select
                        value={joinUserId}
                        onChange={(e) => setJoinUserId(e.target.value)}
                        className="flex-1 bg-[#1a1d28] border border-[hsl(220,15%,20%)] rounded-lg px-3 py-1.5 text-[#e8e6e3] text-[12px] outline-none focus:border-[#2dd4bf] transition-all appearance-none"
                      >
                        <option value="">— Select traveler —</option>
                        {users
                          .filter((u) => !trip.participants.some((p) => p.id === u.id))
                          .map((u) => (
                            <option key={u.id} value={u.id}>{u.name}</option>
                          ))}
                      </select>
                      <button
                        onClick={() => handleJoinTrip(trip.id)}
                        disabled={!joinUserId}
                        className="px-3 py-1.5 bg-[#2dd4bf] text-[#0c0e14] rounded-lg text-[12px] font-semibold hover:bg-[#2ec4b1] transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => { setJoiningTrip(null); setJoinUserId(''); }}
                        className="px-3 py-1.5 bg-[#1a1d28] text-[#8b949e] border border-[hsl(220,15%,20%)] rounded-lg text-[12px] hover:text-[#e8e6e3] transition-all cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setJoiningTrip(trip.id)}
                      className="w-full flex items-center justify-center gap-2 py-2 bg-[rgba(45,212,191,0.08)] text-[#2dd4bf] border border-[rgba(45,212,191,0.2)] rounded-lg text-[12px] font-semibold hover:bg-[rgba(45,212,191,0.15)] transition-all cursor-pointer"
                    >
                      <UserPlus size={14} />
                      Join Trip
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {trips.length === 0 && (
        <div className="text-center py-16 text-[#8b949e]">
          <MapPin size={48} className="mx-auto mb-4 opacity-40" />
          <p className="text-[15px]">No trips planned yet. Create your first trip!</p>
        </div>
      )}
    </div>
  );
}
