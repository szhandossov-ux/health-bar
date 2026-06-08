// User & Auth
export type User = {
  id: string
  email: string
  firstName: string
  lastName: string
  birthDate?: string
  gender?: 'male' | 'female' | 'other'
  height?: number // cm
  weight?: number // kg
  city?: string
  goals?: string[]
  lifestyle?: string[]
  familyHistory?: string[]
  chronicConditions?: string[]
  createdAt: string
  updatedAt: string
}

// Membership & Pricing
export type MembershipTier = 'essential' | 'advanced' | 'executive'

export type Membership = {
  id: string
  userId: string
  tier: MembershipTier
  status: 'active' | 'paused' | 'cancelled'
  startDate: string
  renewalDate: string
  priceKzt: number
  biomarkersIncluded: number
  testsPerYear: number
  createdAt: string
}

export type PricingPlan = {
  id: string
  tier: MembershipTier
  nameRu: string
  priceKzt: number
  biomarkersIncluded: number
  testsPerYear: number
  features: string[]
  description: string
}

// Biomarkers
export type BiomarkerStatus = 'optimal' | 'attention' | 'risk' | 'unknown'

export type BiomarkerCategory =
  | 'cardiovascular'
  | 'metabolism'
  | 'glucose'
  | 'liver'
  | 'kidney'
  | 'thyroid'
  | 'hormones'
  | 'vitamins'
  | 'inflammation'
  | 'immunity'
  | 'iron'
  | 'mens_health'
  | 'womens_health'
  | 'cancer_risk'
  | 'heavy_metals'
  | 'longevity'

export type Biomarker = {
  id: string
  nameRu: string
  nameEn: string
  category: BiomarkerCategory
  unit: string
  referenceMin: number
  referenceMax: number
  optimalMin: number
  optimalMax: number
  description: string
  importance: string
  whatIfLow: string
  whatIfHigh: string
  relatedBiomarkers: string[]
  createdAt: string
}

export type BiomarkerResult = {
  id: string
  userId: string
  biomarkerId: string
  value: number
  testDate: string
  status: BiomarkerStatus
  interpretation?: string
  createdAt: string
}

// Lab & Testing
export type LabPartner = {
  id: string
  nameRu: string
  nameEn: string
  city: string
  address: string
  phone: string
  workingHours: string
  logo?: string
}

export type TestOrder = {
  id: string
  userId: string
  membershipTier: MembershipTier
  status: 'pending' | 'scheduled' | 'sample_collected' | 'processing' | 'completed' | 'cancelled'
  labId: string
  appointmentDate?: string
  sampleCollectionDate?: string
  resultDate?: string
  price: number
  paymentStatus: 'pending' | 'completed' | 'failed'
  createdAt: string
  updatedAt: string
}

// Health Dashboard
export type HealthScore = {
  userId: string
  score: number // 0-100
  status: 'optimal' | 'attention' | 'risk'
  lastUpdated: string
  biomarkersOptimal: number
  biomarkersAttention: number
  biomarkersRisk: number
  trend: 'improving' | 'stable' | 'declining'
}

// Action Plan
export type ActionPlan = {
  id: string
  userId: string
  testId: string
  category: 'nutrition' | 'sleep' | 'exercise' | 'supplements' | 'medical'
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  dueDate: string
  completed: boolean
  createdAt: string
}

// Reports
export type Report = {
  id: string
  userId: string
  testId: string
  generatedDate: string
  biomarkerResults: BiomarkerResult[]
  healthScore: number
  recommendations: string[]
  doctorNotes?: string
  reviewedByDoctor: boolean
}

// Add-ons
export type AddOn = {
  id: string
  nameRu: string
  nameEn: string
  description: string
  priceKzt: number
  biomarkersIncluded: number
  category: string
}

export type AddOnPurchase = {
  id: string
  userId: string
  addOnId: string
  purchaseDate: string
  priceKzt: number
  status: 'completed' | 'pending'
}

// Doctor Review
export type DoctorReview = {
  id: string
  testId: string
  userId: string
  doctorId?: string
  status: 'pending' | 'reviewed' | 'urgent'
  comments: string
  recommendations: string[]
  createdAt: string
  reviewedAt?: string
}

// Auth Session
export type AuthSession = {
  userId: string
  email: string
  firstName: string
  expiresAt: number
}
