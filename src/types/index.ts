export type ProficiencyLevel = 'High Beginner' | 'Intermediate' | 'Advanced'

export type PlanId = 'free' | 'founding' | 'paid'

export type BillingInterval = 'monthly' | 'annual'

export type AgeRange = '18-24' | '25-34' | '35-44' | '45-54' | '55+'

export type QuizCategory = 'comfort' | 'idioms' | 'everyday'

export type VideoProvider = 'zoom' | 'meet' | 'whereby'

export interface QuizOption {
  id: string
  label: string
  score: number
}

export interface QuizQuestion {
  id: string
  category: QuizCategory
  prompt: string
  helper?: string
  options: QuizOption[]
}

export interface CategoryScore {
  category: QuizCategory
  label: string
  earned: number
  possible: number
  percent: number
}

export interface QuizResult {
  totalEarned: number
  totalPossible: number
  percent: number
  level: ProficiencyLevel
  breakdown: CategoryScore[]
  answers: Record<string, string>
  completedAt: string
}

export interface LearnerProfile {
  displayName: string
  proficiency: ProficiencyLevel
  interests: string[]
  ageRange: AgeRange
  country: string
  timeZone: string
  quizResult: QuizResult | null
  onboardingComplete: boolean
  updatedAt: string
}

export interface DropInRoom {
  id: string
  title: string
  topic: string
  description: string
  level: ProficiencyLevel | 'All levels'
  interests: string[]
  startsAt: string
  durationMinutes: number
  capacity: number
  participantCount: number
  hostName: string
  defaultLinks: Record<VideoProvider, string>
  talkingPoints: TalkingPointSet
}

export interface TalkingPrompt {
  id: string
  text: string
  followUp?: string
}

export interface TalkingPhase {
  id: string
  title: string
  minutes: number
  summary: string
  paidOnly: boolean
  prompts: TalkingPrompt[]
}

export interface TalkingPointSet {
  roomId: string
  phases: TalkingPhase[]
}

export interface PeerLearner {
  id: string
  name: string
  proficiency: ProficiencyLevel
  interests: string[]
  ageRange: AgeRange
  country: string
  timeZone: string
  bio: string
  availability: string
}

export interface MatchResult {
  peer: PeerLearner
  score: number
  reasons: string[]
}

export type MatchRequestStatus = 'pending' | 'accepted' | 'declined'

export interface MatchRequest {
  id: string
  peerId: string
  peerName: string
  note: string
  status: MatchRequestStatus
  createdAt: string
}

export interface LibraryExercise {
  id: string
  prompt: string
  options: string[]
  answer: string
  explanation: string
}

export interface LibraryLesson {
  id: string
  title: string
  phrase: string
  kind: 'idiom' | 'slang' | 'colloquialism'
  level: ProficiencyLevel
  duration: string
  freePreview: boolean
  summary: string
  videoLabel: string
  culturalNote: string
  dialogue: { speaker: string; line: string }[]
  examples: string[]
  exercise: LibraryExercise
}

export interface LessonProgress {
  lessonId: string
  viewed: boolean
  practiced: boolean
  correct: boolean | null
}

export interface ProgressAttempt {
  id: string
  takenAt: string
  percent: number
  level: ProficiencyLevel
  breakdown: CategoryScore[]
  source: 'onboarding' | 'check-in' | 'sample'
}

export interface ProgressStats {
  roomsCompleted: number
  idiomsPracticed: number
  checkIns: number
  currentStreakDays: number
  milestones: { id: string; label: string; reached: boolean }[]
}

export interface PersistedState {
  signedIn: boolean
  profile: LearnerProfile | null
  plan: PlanId
  billingInterval: BillingInterval
  rsvpRoomIds: string[]
  weeklyRsvps: Record<string, string[]>
  meetingLinks: Record<string, string>
  matchRequests: MatchRequest[]
  libraryProgress: Record<string, LessonProgress>
  progressAttempts: ProgressAttempt[]
  roomsCompleted: number
  coachWaitlist: boolean
  completedRoomIds: string[]
}

export interface PricingTier {
  id: string
  name: string
  priceLabel: string
  cadence?: string
  annualPriceLabel?: string
  annualCadence?: string
  annualBilled?: string
  highlight?: boolean
  comingSoon?: boolean
  features: string[]
  cta: string
}
