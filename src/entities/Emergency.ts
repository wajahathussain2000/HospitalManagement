export enum TriageLevel {
  RESUSCITATION = 'resuscitation', // Red - Immediate
  EMERGENT = 'emergent', // Orange - Very urgent
  URGENT = 'urgent', // Yellow - Urgent
  LESS_URGENT = 'less_urgent', // Green - Standard
  NON_URGENT = 'non_urgent' // Blue - Non-urgent
}

export interface EmergencyPatient {
  id: string;
  patientId: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  arrivalTime: Date;
  triageLevel: TriageLevel;
  chiefComplaint: string;
  vitalSigns: EmergencyVitalSigns;
  assignedBed?: string;
  assignedDoctor?: string;
  assignedNurse?: string;
  status: 'waiting' | 'in_treatment' | 'admitted' | 'discharged' | 'transferred';
  priority: number; // Calculated priority score
  estimatedWaitTime?: number; // Minutes
  notes?: string;
  allergies?: string[];
  currentMedications?: string[];
  insuranceInfo?: {
    provider: string;
    policyNumber: string;
    verified: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface EmergencyVitalSigns {
  bloodPressure?: string;
  heartRate?: number;
  temperature?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  painScore?: number; // 0-10
  glasgowComaScale?: number; // 3-15
  bloodGlucose?: number;
  recordedAt: Date;
  recordedBy: string;
}

export interface CodeBlue {
  id: string;
  patientId: string;
  patientName: string;
  location: {
    building: string;
    floor: number;
    room: string;
    bed?: string;
  };
  activatedAt: Date;
  activatedBy: string;
  status: 'active' | 'resolved' | 'cancelled';
  responseTeam: CodeBlueTeamMember[];
  responseTime?: number; // Seconds
  resolutionTime?: number; // Minutes
  outcome?: 'survived' | 'deceased' | 'transferred';
  notes?: string;
  postEventReview?: {
    reviewedBy: string;
    reviewedAt: Date;
    findings: string;
    recommendations: string;
  };
}

export interface CodeBlueTeamMember {
  id: string;
  name: string;
  role: 'physician' | 'nurse' | 'respiratory_therapist' | 'pharmacist' | 'other';
  arrivedAt?: Date;
  responseTime?: number; // Seconds
  status: 'dispatched' | 'en_route' | 'arrived' | 'not_available';
}

export interface RapidResponse {
  id: string;
  patientId: string;
  patientName: string;
  location: {
    building: string;
    floor: number;
    room: string;
    bed?: string;
  };
  activatedAt: Date;
  activatedBy: string;
  reason: string;
  status: 'active' | 'resolved' | 'escalated';
  responseTeam: RapidResponseTeamMember[];
  responseTime?: number;
  resolutionTime?: number;
  outcome?: 'improved' | 'stabilized' | 'escalated_to_code_blue' | 'transferred';
  notes?: string;
}

export interface RapidResponseTeamMember {
  id: string;
  name: string;
  role: 'physician' | 'nurse' | 'respiratory_therapist';
  arrivedAt?: Date;
  responseTime?: number;
  status: 'dispatched' | 'en_route' | 'arrived';
}

