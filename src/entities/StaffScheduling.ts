export interface Shift {
  id: string;
  name: string;
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  duration: number; // Hours
  type: 'day' | 'evening' | 'night' | 'on_call' | 'flexible';
  department?: string;
  requiredRoles: {
    role: string;
    count: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

export interface StaffSchedule {
  id: string;
  staffId: string;
  staffName: string;
  staffRole: string;
  department: string;
  period: {
    startDate: Date;
    endDate: Date;
  };
  shifts: ScheduledShift[];
  totalHours: number;
  overtimeHours: number;
  leaveDays: LeaveDay[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ScheduledShift {
  id: string;
  date: Date;
  shiftId: string;
  shiftName: string;
  startTime: Date;
  endTime: Date;
  type: 'regular' | 'overtime' | 'on_call' | 'standby';
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  location?: string;
  notes?: string;
  swappedWith?: string; // Staff ID
  coveredBy?: string; // Staff ID
  createdAt: Date;
  updatedAt: Date;
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  staffRole: string;
  department: string;
  type: 'vacation' | 'sick' | 'personal' | 'maternity' | 'paternity' | 'bereavement' | 'other';
  startDate: Date;
  endDate: Date;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'cancelled';
  requestedAt: Date;
  reviewedBy?: string;
  reviewedAt?: Date;
  rejectionReason?: string;
  coverage?: {
    coveredBy: string;
    coverageType: 'swap' | 'overtime' | 'temporary';
  };
}

export interface OnCallSchedule {
  id: string;
  department: string;
  date: Date;
  primary: {
    staffId: string;
    staffName: string;
    staffRole: string;
    startTime: Date;
    endTime: Date;
  };
  backup?: {
    staffId: string;
    staffName: string;
    staffRole: string;
  };
  status: 'scheduled' | 'active' | 'completed';
  callsReceived: number;
  responses: OnCallResponse[];
  createdAt: Date;
  updatedAt: Date;
}

export interface OnCallResponse {
  id: string;
  callTime: Date;
  responseTime: Date;
  responseDuration: number; // Minutes
  reason: string;
  outcome: string;
  documentedBy: string;
}

export interface SkillAssignment {
  id: string;
  staffId: string;
  staffName: string;
  skill: string;
  level: 'basic' | 'intermediate' | 'advanced' | 'expert';
  certified: boolean;
  certificationDate?: Date;
  expiryDate?: Date;
  verifiedBy?: string;
  verifiedAt?: Date;
  notes?: string;
}

