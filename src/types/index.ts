export type BudgetStrictness = 'strict' | 'moderate' | 'flexible';
export type SocialLevel = 'introvert' | 'ambivert' | 'extrovert';
export type ActivityLevel = 'low' | 'moderate' | 'high' | 'extreme';
export type TripStatus = 'planning' | 'confirmed' | 'completed' | 'cancelled';
export type ConflictRisk = 'low' | 'moderate' | 'high' | 'critical';

export interface User {
  id: number;
  name: string;
  avatarUrl: string;
  bio: string;
  wakeUpTime: string;
  budgetStrictness: BudgetStrictness;
  socialLevel: SocialLevel;
  activityLevel: ActivityLevel;
  tripCount: number;
  totalSpent: number;
  vibeScore: number;
  commitmentScore: number;
  cancellationRate: number;
  tripCompletionRate: number;
  avgResponseTime: string;
  joinedAt: string;
}

export interface Trip {
  id: number;
  title: string;
  destination: string;
  startDate: string | null;
  endDate: string | null;
  status: TripStatus;
  totalBudget: number | null;
  maxParticipants: number;
  creatorId: number;
  participants: TripParticipant[];
  createdAt: string;
}

export interface TripParticipant {
  id: number;
  name: string;
  avatarUrl: string;
  commitmentScore: number;
  vibeScore: number;
}

export interface MatchResult {
  user: UserSummary;
  compatibilityScore: number;
  realityScore: number;
  conflictRisk: ConflictRisk;
  matchReasons: string[];
  warningFlags: string[];
}

export interface UserSummary {
  id: number;
  name: string;
  avatarUrl: string;
  bio: string;
  wakeUpTime: string;
  budgetStrictness: string;
  socialLevel: string;
  activityLevel: string;
  tripCount: number;
  totalSpent: number;
  vibeScore: number;
  commitmentScore: string;
}

export interface RealityReport {
  userId: number;
  profileScore: number;
  realityScore: number;
  behaviorInsights: string[];
  discrepancies: string[];
}

export interface ConflictPrediction {
  category: string;
  description: string;
  severity: ConflictRisk;
  resolution: string;
}

export interface ConflictResult {
  userA: UserSummary;
  userB: UserSummary;
  overallRisk: ConflictRisk;
  compatibilityScore: number;
  predictions: ConflictPrediction[];
}

export interface CommitmentReport {
  userId: number;
  overallScore: number;
  cancellationRate: number;
  avgResponseTime: string;
  tripCompletionRate: number;
  reliabilityLabel: string;
  breakdown: {
    onTime: number;
    communication: number;
    followThrough: number;
  };
}

export interface PlatformStats {
  totalUsers: number;
  totalTrips: number;
  successfulTrips: number;
  avgCommitmentScore: number;
  conflictsPrevented: number;
  dropoutsHandled: number;
  avgCompatibilityScore: number;
}

export interface VibeBreakdown {
  consistent: number;
  moderate: number;
  volatile: number;
  categories: {
    label: string;
    count: number;
    percentage: number;
  }[];
}

export type TabId = 'dashboard' | 'travelers' | 'matching' | 'conflicts' | 'trips';
