import type { User, Trip, PlatformStats, VibeBreakdown } from '@/types';

export const avatarMap: Record<number, string> = {
  1: '/avatars/maya.jpg',
  2: '/avatars/raj.jpg',
  3: '/avatars/sofia.jpg',
  4: '/avatars/liam.jpg',
  5: '/avatars/anna.jpg',
  6: '/avatars/james.jpg',
};

export const destinationMap: Record<number, string> = {
  1: '/destinations/bali.jpg',
  2: '/destinations/tokyo.jpg',
  3: '/destinations/patagonia.jpg',
};

export const initialUsers: User[] = [
  {
    id: 1,
    name: "Maya Chen",
    avatarUrl: '/avatars/maya.jpg',
    bio: "Solo travel addict. 23 countries and counting. Morning hiker, night reader.",
    wakeUpTime: "6:00 AM",
    budgetStrictness: 'flexible',
    socialLevel: 'ambivert',
    activityLevel: 'high',
    tripCount: 23,
    totalSpent: 18400,
    vibeScore: 91,
    commitmentScore: 94,
    cancellationRate: 0.02,
    tripCompletionRate: 0.98,
    avgResponseTime: "< 1 hour",
    joinedAt: "2023-03-15T10:30:00"
  },
  {
    id: 2,
    name: "Raj Patel",
    avatarUrl: '/avatars/raj.jpg',
    bio: "Food tourism specialist. Budget wizard. Always finds the best local eats.",
    wakeUpTime: "8:00 AM",
    budgetStrictness: 'strict',
    socialLevel: 'extrovert',
    activityLevel: 'moderate',
    tripCount: 15,
    totalSpent: 9200,
    vibeScore: 78,
    commitmentScore: 82,
    cancellationRate: 0.08,
    tripCompletionRate: 0.92,
    avgResponseTime: "1-2 hours",
    joinedAt: "2023-06-22T14:15:00"
  },
  {
    id: 3,
    name: "Sofia Reyes",
    avatarUrl: '/avatars/sofia.jpg',
    bio: "Luxury traveler meets backpacker. Instagram photographer. Never misses a sunset.",
    wakeUpTime: "9:00 AM",
    budgetStrictness: 'flexible',
    socialLevel: 'extrovert',
    activityLevel: 'moderate',
    tripCount: 31,
    totalSpent: 42000,
    vibeScore: 85,
    commitmentScore: 88,
    cancellationRate: 0.05,
    tripCompletionRate: 0.95,
    avgResponseTime: "< 1 hour",
    joinedAt: "2022-11-08T09:45:00"
  },
  {
    id: 4,
    name: "Liam Torres",
    avatarUrl: '/avatars/liam.jpg',
    bio: "Extreme sports and remote destinations. Not for the faint-hearted.",
    wakeUpTime: "5:30 AM",
    budgetStrictness: 'moderate',
    socialLevel: 'introvert',
    activityLevel: 'extreme',
    tripCount: 19,
    totalSpent: 28000,
    vibeScore: 72,
    commitmentScore: 79,
    cancellationRate: 0.12,
    tripCompletionRate: 0.88,
    avgResponseTime: "2+ hours",
    joinedAt: "2023-01-30T07:20:00"
  },
  {
    id: 5,
    name: "Anna Kowalski",
    avatarUrl: '/avatars/anna.jpg',
    bio: "Slow travel advocate. Museum hopper. Reads travel literature on every flight.",
    wakeUpTime: "7:30 AM",
    budgetStrictness: 'moderate',
    socialLevel: 'introvert',
    activityLevel: 'low',
    tripCount: 9,
    totalSpent: 6800,
    vibeScore: 88,
    commitmentScore: 96,
    cancellationRate: 0.01,
    tripCompletionRate: 0.99,
    avgResponseTime: "< 1 hour",
    joinedAt: "2023-09-12T11:00:00"
  },
  {
    id: 6,
    name: "James Park",
    avatarUrl: '/avatars/james.jpg',
    bio: "Digital nomad. Remote work from 40 cities. Coffee shop connoisseur.",
    wakeUpTime: "10:00 AM",
    budgetStrictness: 'flexible',
    socialLevel: 'ambivert',
    activityLevel: 'moderate',
    tripCount: 47,
    totalSpent: 63000,
    vibeScore: 76,
    commitmentScore: 71,
    cancellationRate: 0.18,
    tripCompletionRate: 0.82,
    avgResponseTime: "2+ hours",
    joinedAt: "2022-05-20T16:30:00"
  }
];

export const initialTrips: Trip[] = [
  {
    id: 1,
    title: "Bali Spiritual Retreat",
    destination: "Bali, Indonesia",
    startDate: "2025-06-10",
    endDate: "2025-06-24",
    status: 'confirmed',
    totalBudget: 4800,
    maxParticipants: 6,
    creatorId: 1,
    participants: [
      { id: 1, name: "Maya Chen", avatarUrl: '/avatars/maya.jpg', commitmentScore: 94, vibeScore: 91 },
      { id: 3, name: "Sofia Reyes", avatarUrl: '/avatars/sofia.jpg', commitmentScore: 88, vibeScore: 85 },
      { id: 5, name: "Anna Kowalski", avatarUrl: '/avatars/anna.jpg', commitmentScore: 96, vibeScore: 88 }
    ],
    createdAt: "2025-01-15T10:00:00"
  },
  {
    id: 2,
    title: "Tokyo Food Tour",
    destination: "Tokyo, Japan",
    startDate: "2025-08-01",
    endDate: "2025-08-14",
    status: 'planning',
    totalBudget: 7200,
    maxParticipants: 4,
    creatorId: 2,
    participants: [
      { id: 2, name: "Raj Patel", avatarUrl: '/avatars/raj.jpg', commitmentScore: 82, vibeScore: 78 },
      { id: 6, name: "James Park", avatarUrl: '/avatars/james.jpg', commitmentScore: 71, vibeScore: 76 }
    ],
    createdAt: "2025-02-20T14:30:00"
  },
  {
    id: 3,
    title: "Patagonia Trekking Expedition",
    destination: "Patagonia, Argentina",
    startDate: "2024-11-05",
    endDate: "2024-11-20",
    status: 'completed',
    totalBudget: 9500,
    maxParticipants: 5,
    creatorId: 4,
    participants: [
      { id: 4, name: "Liam Torres", avatarUrl: '/avatars/liam.jpg', commitmentScore: 79, vibeScore: 72 },
      { id: 1, name: "Maya Chen", avatarUrl: '/avatars/maya.jpg', commitmentScore: 94, vibeScore: 91 }
    ],
    createdAt: "2024-08-10T09:00:00"
  }
];

export const getAvatarUrl = (userId: number, name: string): string => {
  return avatarMap[userId] || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}-${userId}`;
};

export const getDestinationImage = (tripId: number): string => {
  return destinationMap[tripId] || '/destinations/default.jpg';
};

export const getInitialStats = (): PlatformStats => ({
  totalUsers: 6,
  totalTrips: 3,
  successfulTrips: 1,
  avgCommitmentScore: 85,
  conflictsPrevented: 4,
  dropoutsHandled: 1,
  avgCompatibilityScore: 78
});

export const getVibeBreakdown = (users: User[]): VibeBreakdown => {
  const consistent = users.filter(u => u.vibeScore >= 80).length;
  const moderate = users.filter(u => u.vibeScore >= 60 && u.vibeScore < 80).length;
  const volatile = users.filter(u => u.vibeScore < 60).length;
  const total = Math.max(users.length, 1);
  return {
    consistent,
    moderate,
    volatile,
    categories: [
      { label: "Consistent & Easy-going", count: consistent, percentage: Math.round(consistent * 100 / total) },
      { label: "Moderate Variability", count: moderate, percentage: Math.round(moderate * 100 / total) },
      { label: "High Variability", count: volatile, percentage: Math.round(volatile * 100 / total) }
    ]
  };
};
