export interface CarePlan {
  id: string;
  patientId: string;
  patientName: string;
  condition: string;
  type: 'standard' | 'custom' | 'pathway_based';
  pathwayId?: string;
  status: 'active' | 'completed' | 'discontinued';
  startDate: Date;
  endDate?: Date;
  goals: CarePlanGoal[];
  interventions: CarePlanIntervention[];
  assessments: CarePlanAssessment[];
  outcomes: CarePlanOutcome[];
  createdBy: string;
  createdAt: Date;
  updatedBy?: string;
  updatedAt: Date;
}

export interface CarePlanGoal {
  id: string;
  description: string;
  target: string;
  targetDate: Date;
  status: 'not_started' | 'in_progress' | 'achieved' | 'not_achieved';
  achievedDate?: Date;
  progress: number; // 0-100
  notes?: string;
}

export interface CarePlanIntervention {
  id: string;
  type: 'medication' | 'therapy' | 'education' | 'monitoring' | 'procedure' | 'other';
  description: string;
  frequency: string;
  startDate: Date;
  endDate?: Date;
  status: 'scheduled' | 'in_progress' | 'completed' | 'discontinued';
  performedBy?: string;
  performedAt?: Date;
  notes?: string;
}

export interface CarePlanAssessment {
  id: string;
  type: 'vital_signs' | 'lab' | 'imaging' | 'physical_exam' | 'questionnaire' | 'other';
  description: string;
  frequency: string;
  lastPerformed?: Date;
  nextDue?: Date;
  status: 'pending' | 'completed' | 'overdue';
  results?: string;
  performedBy?: string;
}

export interface CarePlanOutcome {
  id: string;
  measure: string;
  baseline?: number;
  current?: number;
  target?: number;
  unit?: string;
  status: 'improving' | 'stable' | 'deteriorating';
  lastMeasured?: Date;
  notes?: string;
}

export interface DischargePlan {
  id: string;
  patientId: string;
  patientName: string;
  admissionId: string;
  dischargeDate: Date;
  dischargeType: 'home' | 'skilled_nursing' | 'rehabilitation' | 'hospice' | 'other';
  destination?: string;
  checklist: DischargeChecklistItem[];
  medications: DischargeMedication[];
  followUp: FollowUpAppointment[];
  homeCare?: HomeCareService[];
  education: PatientEducation[];
  documents: string[];
  completed: boolean;
  completedBy?: string;
  completedAt?: Date;
  createdBy: string;
  createdAt: Date;
}

export interface DischargeChecklistItem {
  id: string;
  item: string;
  category: 'clinical' | 'administrative' | 'patient_education' | 'medication' | 'follow_up' | 'other';
  completed: boolean;
  completedBy?: string;
  completedAt?: Date;
  notes?: string;
}

export interface DischargeMedication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  route: string;
  duration: string;
  indication: string;
  instructions: string;
  prescriber: string;
  dispensed: boolean;
  dispensedAt?: Date;
}

export interface FollowUpAppointment {
  id: string;
  provider: string;
  specialty: string;
  date: Date;
  time: string;
  location: string;
  reason: string;
  scheduled: boolean;
  appointmentId?: string;
}

export interface HomeCareService {
  id: string;
  type: 'nursing' | 'therapy' | 'medical_equipment' | 'pharmacy' | 'other';
  provider: string;
  startDate: Date;
  frequency: string;
  duration: string;
  scheduled: boolean;
  notes?: string;
}

export interface PatientEducation {
  id: string;
  topic: string;
  materials: string[]; // URLs or document IDs
  provided: boolean;
  providedBy?: string;
  providedAt?: Date;
  understood: boolean;
  questions?: string;
}

export interface ChronicDiseaseRegistry {
  id: string;
  patientId: string;
  patientName: string;
  condition: string;
  icd10Code?: string;
  diagnosisDate: Date;
  severity: 'mild' | 'moderate' | 'severe';
  status: 'active' | 'remission' | 'resolved';
  carePlanId?: string;
  lastReview: Date;
  nextReview: Date;
  riskFactors: string[];
  complications: string[];
  medications: string[];
  monitoring: MonitoringSchedule[];
  goals: string[];
  outcomes: DiseaseOutcome[];
  createdAt: Date;
  updatedAt: Date;
}

export interface MonitoringSchedule {
  id: string;
  type: 'lab' | 'vital_signs' | 'imaging' | 'screening' | 'other';
  test: string;
  frequency: string;
  lastPerformed?: Date;
  nextDue?: Date;
  status: 'current' | 'overdue' | 'completed';
}

export interface DiseaseOutcome {
  id: string;
  measure: string;
  value: number;
  unit: string;
  date: Date;
  status: 'improving' | 'stable' | 'deteriorating';
  notes?: string;
}

