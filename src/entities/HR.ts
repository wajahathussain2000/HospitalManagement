// HR Management Entities

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  breakStart: string | null;
  breakEnd: string | null;
  totalHours: number;
  status: AttendanceStatus;
  method: AttendanceMethod;
  location?: string;
  notes?: string;
  lateMinutes?: number;
  overtimeHours?: number;
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  HALF_DAY = 'HALF_DAY',
  ON_LEAVE = 'ON_LEAVE',
  HOLIDAY = 'HOLIDAY',
  WEEKEND = 'WEEKEND'
}

export enum AttendanceMethod {
  BIOMETRIC = 'BIOMETRIC',
  RFID = 'RFID',
  MANUAL = 'MANUAL',
  MOBILE_APP = 'MOBILE_APP',
  FACE_RECOGNITION = 'FACE_RECOGNITION'
}

export interface AttendanceSummary {
  employeeId: string;
  employeeName: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  totalHours: number;
  overtimeHours: number;
  leaveDays: number;
}

// Payroll Entities
export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  designation: string;
  payPeriod: string; // YYYY-MM
  payDate: string;
  baseSalary: number;
  allowances: PayrollAllowance[];
  deductions: PayrollDeduction[];
  overtimePay: number;
  bonus: number;
  grossSalary: number;
  totalDeductions: number;
  netSalary: number;
  taxDetails: TaxDetails;
  paymentMethod: PaymentMethod;
  bankAccount?: string;
  status: PayrollStatus;
  payslipGenerated: boolean;
  notes?: string;
}

export interface PayrollAllowance {
  type: AllowanceType;
  amount: number;
  description?: string;
}

export enum AllowanceType {
  HOUSING = 'HOUSING',
  TRANSPORT = 'TRANSPORT',
  MEDICAL = 'MEDICAL',
  FOOD = 'FOOD',
  EDUCATION = 'EDUCATION',
  SPECIAL = 'SPECIAL',
  TRAVEL = 'TRAVEL',
  OVERTIME = 'OVERTIME',
  BONUS = 'BONUS'
}

export interface PayrollDeduction {
  type: DeductionType;
  amount: number;
  description?: string;
}

export enum DeductionType {
  INCOME_TAX = 'INCOME_TAX',
  SOCIAL_SECURITY = 'SOCIAL_SECURITY',
  HEALTH_INSURANCE = 'HEALTH_INSURANCE',
  LOAN = 'LOAN',
  ADVANCE = 'ADVANCE',
  UNIFORM = 'UNIFORM',
  OTHER = 'OTHER'
}

export interface TaxDetails {
  taxableIncome: number;
  incomeTax: number;
  socialSecurityTax: number;
  healthInsurance: number;
  totalTax: number;
  taxSlab: string;
}

export enum PaymentMethod {
  BANK_TRANSFER = 'BANK_TRANSFER',
  CASH = 'CASH',
  CHEQUE = 'CHEQUE',
  MOBILE_WALLET = 'MOBILE_WALLET'
}

export enum PayrollStatus {
  DRAFT = 'DRAFT',
  PENDING_APPROVAL = 'PENDING_APPROVAL',
  APPROVED = 'APPROVED',
  PROCESSED = 'PROCESSED',
  PAID = 'PAID',
  CANCELLED = 'CANCELLED'
}

// Leave Management Entities
export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: LeaveStatus;
  appliedDate: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectedBy?: string;
  rejectedDate?: string;
  rejectionReason?: string;
  attachments?: string[];
  emergencyContact?: string;
  coverage?: string; // Employee covering the work
}

export enum LeaveType {
  ANNUAL = 'ANNUAL',
  SICK = 'SICK',
  CASUAL = 'CASUAL',
  MATERNITY = 'MATERNITY',
  PATERNITY = 'PATERNITY',
  COMPENSATORY = 'COMPENSATORY',
  UNPAID = 'UNPAID',
  EMERGENCY = 'EMERGENCY',
  STUDY = 'STUDY',
  BEREAVEMENT = 'BEREAVEMENT'
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  TAKEN = 'TAKEN'
}

export interface LeaveBalance {
  employeeId: string;
  employeeName: string;
  leaveType: LeaveType;
  totalAllocated: number;
  used: number;
  pending: number;
  available: number;
  expiresAt?: string;
}

export interface LeavePolicy {
  id: string;
  leaveType: LeaveType;
  maxDays: number;
  carryForward: boolean;
  maxCarryForward: number;
  requiresApproval: boolean;
  minNoticeDays: number;
  maxConsecutiveDays: number;
  applicableTo: string[]; // Roles or departments
}

// Performance Management Entities
export interface PerformanceReview {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  designation: string;
  reviewPeriod: string; // YYYY-MM or YYYY-Q1, etc.
  reviewDate: string;
  reviewerId: string;
  reviewerName: string;
  reviewType: ReviewType;
  goals: PerformanceGoal[];
  achievements: string[];
  areasForImprovement: string[];
  ratings: PerformanceRating[];
  overallRating: number;
  comments: string;
  employeeComments?: string;
  status: ReviewStatus;
  nextReviewDate?: string;
  actionPlan?: string;
}

export enum ReviewType {
  ANNUAL = 'ANNUAL',
  QUARTERLY = 'QUARTERLY',
  MONTHLY = 'MONTHLY',
  PROBATION = 'PROBATION',
  PROMOTION = 'PROMOTION',
  EXIT = 'EXIT'
}

export interface PerformanceGoal {
  id: string;
  title: string;
  description: string;
  target: string;
  achieved: string;
  weight: number; // Percentage
  status: GoalStatus;
  deadline: string;
}

export enum GoalStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED'
}

export interface PerformanceRating {
  category: RatingCategory;
  rating: number; // 1-5
  comments: string;
}

export enum RatingCategory {
  JOB_KNOWLEDGE = 'JOB_KNOWLEDGE',
  QUALITY_OF_WORK = 'QUALITY_OF_WORK',
  PRODUCTIVITY = 'PRODUCTIVITY',
  COMMUNICATION = 'COMMUNICATION',
  TEAMWORK = 'TEAMWORK',
  LEADERSHIP = 'LEADERSHIP',
  INITIATIVE = 'INITIATIVE',
  ATTENDANCE = 'ATTENDANCE',
  PUNCTUALITY = 'PUNCTUALITY',
  ADAPTABILITY = 'ADAPTABILITY'
}

export enum ReviewStatus {
  DRAFT = 'DRAFT',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING_EMPLOYEE = 'PENDING_EMPLOYEE',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED'
}

export interface KPIMetric {
  id: string;
  employeeId: string;
  employeeName: string;
  metricName: string;
  category: KPICategory;
  target: number;
  actual: number;
  unit: string;
  period: string;
  status: KPIStatus;
  trend: Trend;
}

export enum KPICategory {
  PRODUCTIVITY = 'PRODUCTIVITY',
  QUALITY = 'QUALITY',
  EFFICIENCY = 'EFFICIENCY',
  CUSTOMER_SATISFACTION = 'CUSTOMER_SATISFACTION',
  REVENUE = 'REVENUE',
  COST_SAVINGS = 'COST_SAVINGS'
}

export enum KPIStatus {
  ON_TRACK = 'ON_TRACK',
  AT_RISK = 'AT_RISK',
  BEHIND = 'BEHIND',
  EXCEEDED = 'EXCEEDED'
}

export enum Trend {
  UP = 'UP',
  DOWN = 'DOWN',
  STABLE = 'STABLE'
}

// Training & Certification Entities
export interface TrainingRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  trainingTitle: string;
  trainingType: TrainingType;
  provider: string;
  startDate: string;
  endDate: string;
  duration: number; // hours
  status: TrainingStatus;
  completionDate?: string;
  score?: number;
  certificateIssued: boolean;
  certificateNumber?: string;
  certificateFile?: string;
  cost: number;
  location: string;
  instructor?: string;
  notes?: string;
}

export enum TrainingType {
  ONBOARDING = 'ONBOARDING',
  SKILL_DEVELOPMENT = 'SKILL_DEVELOPMENT',
  COMPLIANCE = 'COMPLIANCE',
  SAFETY = 'SAFETY',
  LEADERSHIP = 'LEADERSHIP',
  TECHNICAL = 'TECHNICAL',
  SOFT_SKILLS = 'SOFT_SKILLS',
  CERTIFICATION = 'CERTIFICATION',
  CONFERENCE = 'CONFERENCE',
  WORKSHOP = 'WORKSHOP'
}

export enum TrainingStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  FAILED = 'FAILED'
}

export interface Certification {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  certificationName: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
  certificateFile?: string;
  status: CertificationStatus;
  renewalRequired: boolean;
  renewalDate?: string;
  cost: number;
  notes?: string;
}

export enum CertificationStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  EXPIRING_SOON = 'EXPIRING_SOON',
  RENEWED = 'RENEWED',
  REVOKED = 'REVOKED'
}

export interface TrainingPlan {
  id: string;
  title: string;
  description: string;
  trainingType: TrainingType;
  targetAudience: string[]; // Roles or departments
  duration: number;
  cost: number;
  provider: string;
  schedule: TrainingSchedule[];
  prerequisites?: string[];
  objectives: string[];
  status: PlanStatus;
}

export interface TrainingSchedule {
  id: string;
  startDate: string;
  endDate: string;
  location: string;
  instructor: string;
  maxParticipants: number;
  enrolled: number;
}

export enum PlanStatus {
  DRAFT = 'DRAFT',
  SCHEDULED = 'SCHEDULED',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}


