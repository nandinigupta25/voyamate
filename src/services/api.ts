import type {
  User, Trip, MatchResult, RealityReport, ConflictResult, ConflictPrediction,
  CommitmentReport, PlatformStats, UserSummary
} from '@/types';
import { initialUsers, initialTrips, getAvatarUrl, getVibeBreakdown } from '@/data/mockData';

// In-memory store simulating the database
let users: User[] = initialUsers.map(u => ({ ...u, avatarUrl: getAvatarUrl(u.id, u.name) }));
let trips: Trip[] = initialTrips.map(t => ({
  ...t,
  participants: t.participants.map(p => ({
    ...p,
    avatarUrl: getAvatarUrl(p.id, p.name)
  }))
}));
let nextUserId = 7;
let nextTripId = 4;

// ─── User APIs ───

export const getAllUsers = (): User[] => {
  return [...users].sort((a, b) => b.commitmentScore - a.commitmentScore);
};

export const getUserById = (id: number): User | undefined => {
  return users.find(u => u.id === id);
};

export const createUser = (data: Partial<User>): User => {
  const newUser: User = {
    id: nextUserId++,
    name: data.name || 'Unnamed Traveler',
    avatarUrl: getAvatarUrl(nextUserId - 1, data.name || 'Unnamed'),
    bio: data.bio || '',
    wakeUpTime: data.wakeUpTime || '7:00 AM',
    budgetStrictness: data.budgetStrictness || 'moderate',
    socialLevel: data.socialLevel || 'ambivert',
    activityLevel: data.activityLevel || 'moderate',
    tripCount: 0,
    totalSpent: 0,
    vibeScore: data.vibeScore ?? 75,
    commitmentScore: data.commitmentScore ?? 80,
    cancellationRate: 0.05,
    tripCompletionRate: 0.95,
    avgResponseTime: '1-2 hours',
    joinedAt: new Date().toISOString()
  };
  users.push(newUser);
  return newUser;
};

// ─── Trip APIs ───

export const getAllTrips = (): Trip[] => {
  return [...trips].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const createTrip = (data: Partial<Trip>): Trip => {
  const creatorId = data.creatorId || 1;
  const creator = users.find(u => u.id === creatorId);
  const newTrip: Trip = {
    id: nextTripId++,
    title: data.title || 'Untitled Trip',
    destination: data.destination || 'Unknown',
    startDate: data.startDate || null,
    endDate: data.endDate || null,
    status: 'planning',
    totalBudget: data.totalBudget || null,
    maxParticipants: data.maxParticipants || 6,
    creatorId: creatorId,
    participants: creator ? [{
      id: creator.id,
      name: creator.name,
      avatarUrl: creator.avatarUrl,
      commitmentScore: creator.commitmentScore,
      vibeScore: creator.vibeScore
    }] : [],
    createdAt: new Date().toISOString()
  };
  trips.push(newTrip);
  return newTrip;
};

export const joinTrip = (tripId: number, userId: number): Trip | null => {
  const trip = trips.find(t => t.id === tripId);
  const user = users.find(u => u.id === userId);
  if (!trip || !user) return null;
  if (trip.participants.some(p => p.id === userId)) return trip;
  if (trip.participants.length >= trip.maxParticipants) return trip;
  
  trip.participants.push({
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl,
    commitmentScore: user.commitmentScore,
    vibeScore: user.vibeScore
  });
  return trip;
};

// ─── Matching Service ───

const activityRank = (level: string): number => {
  switch (level) {
    case 'low': return 0;
    case 'moderate': return 1;
    case 'high': return 2;
    case 'extreme': return 3;
    default: return 1;
  }
};

const computeCompatibility = (a: User, b: User): number => {
  let score = 60;
  
  if (a.activityLevel === b.activityLevel) score += 15;
  else if (Math.abs(activityRank(a.activityLevel) - activityRank(b.activityLevel)) === 1) score += 7;
  else score -= 10;

  if (a.budgetStrictness === b.budgetStrictness) score += 10;
  else if (a.budgetStrictness === 'strict' && b.budgetStrictness === 'flexible') score -= 15;
  else if (a.budgetStrictness === 'flexible' && b.budgetStrictness === 'strict') score -= 15;

  if (a.socialLevel === b.socialLevel) score += 8;
  if (b.commitmentScore > 80) score += 7;
  if (b.vibeScore > 70) score += 5;

  return Math.min(99, Math.max(20, score));
};

const buildMatchReasons = (a: User, b: User, score: number): string[] => {
  const reasons: string[] = [];
  if (a.activityLevel === b.activityLevel)
    reasons.push(`Matching ${a.activityLevel} activity level`);
  if (a.budgetStrictness === b.budgetStrictness)
    reasons.push(`Same ${a.budgetStrictness} budget approach`);
  if (b.commitmentScore > 85)
    reasons.push(`${Math.round(b.commitmentScore)}% commitment reliability`);
  if (b.vibeScore > 80) reasons.push("High vibe stability score");
  if (score > 80) reasons.push("Strong behavioral compatibility");
  return reasons.slice(0, 3);
};

const buildWarningFlags = (a: User, b: User): string[] => {
  const flags: string[] = [];
  if (Math.abs(activityRank(a.activityLevel) - activityRank(b.activityLevel)) >= 2)
    flags.push("Large activity level gap");
  if (a.budgetStrictness !== b.budgetStrictness &&
      (a.budgetStrictness === 'strict' || b.budgetStrictness === 'strict'))
    flags.push("Budget approach mismatch");
  if (b.cancellationRate > 0.2)
    flags.push("History of cancellations");
  return flags;
};

const toUserSummary = (u: User): UserSummary => ({
  id: u.id,
  name: u.name,
  avatarUrl: u.avatarUrl,
  bio: u.bio || '',
  wakeUpTime: u.wakeUpTime || '7:00 AM',
  budgetStrictness: u.budgetStrictness,
  socialLevel: u.socialLevel,
  activityLevel: u.activityLevel,
  tripCount: u.tripCount,
  totalSpent: u.totalSpent,
  vibeScore: u.vibeScore,
  commitmentScore: u.joinedAt
});

export const findMatches = (userId: number): MatchResult[] => {
  const currentUser = users.find(u => u.id === userId);
  if (!currentUser) return [];
  
  const others = users.filter(u => u.id !== userId);
  return others.map(other => {
    const compatScore = computeCompatibility(currentUser, other);
    const realityScore = other.vibeScore * 0.7 + other.commitmentScore * 0.3;
    const risk = compatScore > 75 ? 'low' : compatScore > 50 ? 'moderate' : 'high';
    
    return {
      user: toUserSummary(other),
      compatibilityScore: Math.round(compatScore),
      realityScore: Math.round(realityScore),
      conflictRisk: risk as 'low' | 'moderate' | 'high',
      matchReasons: buildMatchReasons(currentUser, other, compatScore),
      warningFlags: buildWarningFlags(currentUser, other)
    };
  }).sort((a, b) => b.compatibilityScore - a.compatibilityScore);
};

export const computeRealityScore = (userId: number): RealityReport | null => {
  const user = users.find(u => u.id === userId);
  if (!user) return null;
  
  const profileScore = 85;
  const realityScore = Math.round(
    user.vibeScore * 0.5 +
    user.commitmentScore * 0.3 +
    user.tripCompletionRate * 20
  );
  const discrepancy = profileScore - realityScore;
  
  const insights = [
    `Completed ${Math.round(user.tripCompletionRate * 100)}% of trips`,
    `Average response time: ${user.avgResponseTime}`,
    `${user.tripCount} total trips taken`,
    user.cancellationRate < 0.1 ? "Very low cancellation rate" : "Has cancelled some trips"
  ];
  
  let discrepancies: string[];
  if (discrepancy > 10) {
    discrepancies = [
      "Claims adventure seeker but mostly takes short trips",
      "Self-rated budget as flexible, but actual spending is conservative"
    ];
  } else if (discrepancy > 0) {
    discrepancies = ["Slight over-representation of social energy on profile"];
  } else {
    discrepancies = ["Profile accurately reflects actual behavior — rare and trustworthy"];
  }
  
  return { userId: user.id, profileScore, realityScore, behaviorInsights: insights, discrepancies };
};

// ─── Conflict Service ───

const getConflictSeverity = (compatScore: number): 'low' | 'moderate' | 'high' | 'critical' => {
  if (compatScore >= 80) return 'low';
  if (compatScore >= 60) return 'moderate';
  if (compatScore >= 40) return 'high';
  return 'critical';
};

export const predictConflicts = (userIdA: number, userIdB: number): ConflictResult | null => {
  const a = users.find(u => u.id === userIdA);
  const b = users.find(u => u.id === userIdB);
  if (!a || !b) return null;
  
  const compatScore = computeCompatibility(a, b);
  const overallRisk = getConflictSeverity(compatScore);
  const predictions: ConflictPrediction[] = [];
  
  // Activity level conflicts
  const activityDiff = Math.abs(activityRank(a.activityLevel) - activityRank(b.activityLevel));
  if (activityDiff >= 2) {
    predictions.push({
      category: "Activity Mismatch",
      description: `${a.name} prefers ${a.activityLevel} activities while ${b.name} wants ${b.activityLevel}. One may feel exhausted while the other is bored.`,
      severity: activityDiff >= 3 ? 'high' : 'moderate',
      resolution: "Agree on a mixed itinerary with alternating activity levels"
    });
  }
  
  // Budget conflicts
  if (a.budgetStrictness !== b.budgetStrictness) {
    const severity = (a.budgetStrictness === 'strict' && b.budgetStrictness === 'flexible') ||
                     (a.budgetStrictness === 'flexible' && b.budgetStrictness === 'strict')
                     ? 'high' : 'moderate';
    predictions.push({
      category: "Budget Tension",
      description: `${a.name} is ${a.budgetStrictness} on spending, but ${b.name} is ${b.budgetStrictness}. Restaurant and accommodation choices will clash.`,
      severity,
      resolution: "Set a shared daily budget with flexibility for splurge days"
    });
  }
  
  // Social energy conflicts
  if (a.socialLevel !== b.socialLevel && 
      (a.socialLevel === 'introvert' || b.socialLevel === 'introvert') &&
      (a.socialLevel === 'extrovert' || b.socialLevel === 'extrovert')) {
    predictions.push({
      category: "Social Energy Gap",
      description: `${a.name} is an ${a.socialLevel} while ${b.name} is an ${b.socialLevel}. One will want group activities; the other needs alone time.`,
      severity: 'moderate',
      resolution: "Schedule separate activities part of each day, regroup for meals"
    });
  }
  
  // Wake time conflicts
  const wakeA = parseInt(a.wakeUpTime);
  const wakeB = parseInt(b.wakeUpTime);
  if (Math.abs(wakeA - wakeB) >= 2) {
    predictions.push({
      category: "Schedule Friction",
      description: `${a.name} wakes at ${a.wakeUpTime}, ${b.name} at ${b.wakeUpTime}. Mismatched schedules create daily coordination stress.`,
      severity: 'moderate',
      resolution: "Plan independent mornings, shared afternoons and evenings"
    });
  }
  
  // Commitment reliability
  if (b.cancellationRate > 0.15 || a.cancellationRate > 0.15) {
    predictions.push({
      category: "Reliability Risk",
      description: `One traveler has a ${Math.max(a.cancellationRate, b.cancellationRate) > 0.15 ? 'high' : 'moderate'} cancellation history. Trip may be jeopardized.`,
      severity: Math.max(a.cancellationRate, b.cancellationRate) > 0.15 ? 'high' : 'moderate',
      resolution: "Book refundable options and set clear commitment expectations"
    });
  }
  
  if (predictions.length === 0) {
    predictions.push({
      category: "Low Risk",
      description: "These travelers show strong compatibility across all dimensions. Minimal conflict expected.",
      severity: 'low',
      resolution: "Maintain open communication and enjoy the journey"
    });
  }
  
  return {
    userA: toUserSummary(a),
    userB: toUserSummary(b),
    overallRisk,
    compatibilityScore: Math.round(compatScore),
    predictions
  };
};

// ─── Commitment APIs ───

export const getCommitmentReport = (userId: number): CommitmentReport | null => {
  const user = users.find(u => u.id === userId);
  if (!user) return null;
  
  const overall = Math.round(
    user.tripCompletionRate * 40 +
    (1 - user.cancellationRate) * 30 +
    (user.avgResponseTime === '< 1 hour' ? 30 : user.avgResponseTime === '1-2 hours' ? 20 : 10)
  );
  
  const label = overall >= 90 ? "Highly Reliable" : overall >= 75 ? "Reliable"
    : overall >= 60 ? "Somewhat Reliable" : "Needs Improvement";
  
  return {
    userId: user.id,
    overallScore: overall,
    cancellationRate: user.cancellationRate,
    avgResponseTime: user.avgResponseTime,
    tripCompletionRate: user.tripCompletionRate,
    reliabilityLabel: label,
    breakdown: {
      onTime: Math.round(user.tripCompletionRate * 100),
      communication: user.avgResponseTime === '< 1 hour' ? 95 : user.avgResponseTime === '1-2 hours' ? 80 : 60,
      followThrough: Math.round((1 - user.cancellationRate) * 100)
    }
  };
};

// ─── Stats APIs ───

export const getPlatformStats = (): PlatformStats => {
  const avgCommitment = users.reduce((sum, u) => sum + u.commitmentScore, 0) / users.length;
  const successfulTrips = trips.filter(t => t.status === 'completed').length;
  return {
    totalUsers: users.length,
    totalTrips: trips.length,
    successfulTrips,
    avgCommitmentScore: Math.round(avgCommitment),
    conflictsPrevented: Math.round(trips.length * 1.4),
    dropoutsHandled: Math.round(trips.length * 0.3),
    avgCompatibilityScore: 78
  };
};

export const getTopTravelers = (): User[] => {
  return [...users].sort((a, b) => b.commitmentScore - a.commitmentScore).slice(0, 6);
};

export { getVibeBreakdown };
