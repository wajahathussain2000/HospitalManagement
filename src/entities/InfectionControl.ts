export enum IsolationType {
  CONTACT = 'contact',
  DROPLET = 'droplet',
  AIRBORNE = 'airborne',
  CONTACT_DROPLET = 'contact_droplet',
  ENTERIC = 'enteric',
  STRICT = 'strict',
  PROTECTIVE = 'protective'
}

export interface IsolationPatient {
  id: string;
  patientId: string;
  patientName: string;
  isolationType: IsolationType;
  reason: string;
  diagnosis: string;
  startedAt: Date;
  startedBy: string;
  expectedEndDate?: Date;
  actualEndDate?: Date;
  location: {
    building: string;
    floor: number;
    room: string;
    bed?: string;
  };
  precautions: IsolationPrecaution[];
  compliance: ComplianceRecord[];
  status: 'active' | 'discontinued';
  discontinuedBy?: string;
  discontinuedAt?: Date;
  notes?: string;
}

export interface IsolationPrecaution {
  id: string;
  type: 'gown' | 'gloves' | 'mask' | 'eye_protection' | 'hand_hygiene' | 'negative_pressure' | 'dedicated_equipment';
  required: boolean;
  description: string;
}

export interface ComplianceRecord {
  id: string;
  date: Date;
  handHygiene: {
    beforePatientContact: number; // Percentage
    afterPatientContact: number;
    beforeAsepticProcedure: number;
    afterBodyFluidExposure: number;
    afterPatientEnvironment: number;
    overall: number;
  };
  ppeCompliance: {
    gown: number;
    gloves: number;
    mask: number;
    eyeProtection: number;
    overall: number;
  };
  recordedBy: string;
  notes?: string;
}

export interface InfectionSurveillance {
  id: string;
  patientId: string;
  patientName: string;
  infectionType: 'HAI' | 'CAI' | 'SSI' | 'UTI' | 'Pneumonia' | 'BSI' | 'Other';
  organism?: string;
  site: string;
  onsetDate: Date;
  diagnosisDate: Date;
  diagnosedBy: string;
  riskFactors: string[];
  treatment: string[];
  outcome: 'resolved' | 'ongoing' | 'deceased' | 'transferred';
  resolvedDate?: Date;
  reported: boolean;
  reportedTo?: string; // Health department, etc.
  reportedAt?: Date;
  notes?: string;
}

export interface Outbreak {
  id: string;
  name: string;
  type: 'HAI' | 'foodborne' | 'respiratory' | 'other';
  organism?: string;
  startDate: Date;
  endDate?: Date;
  affectedPatients: string[];
  affectedStaff?: string[];
  location: {
    building: string;
    floor?: number;
    ward?: string;
  };
  status: 'active' | 'contained' | 'resolved';
  containmentMeasures: string[];
  investigation: OutbreakInvestigation;
  createdAt: Date;
  updatedAt: Date;
}

export interface OutbreakInvestigation {
  initiatedBy: string;
  initiatedAt: Date;
  findings: string[];
  source?: string;
  transmissionRoute?: string;
  riskFactors: string[];
  recommendations: string[];
  completed: boolean;
  completedBy?: string;
  completedAt?: Date;
}

export interface HandHygieneAudit {
  id: string;
  department: string;
  ward?: string;
  date: Date;
  auditor: string;
  observations: HandHygieneObservation[];
  overallCompliance: number; // Percentage
  targetCompliance: number;
  metTarget: boolean;
  actionPlan?: string;
}

export interface HandHygieneObservation {
  id: string;
  staffMember: string;
  staffRole: string;
  moment: 'before_patient_contact' | 'after_patient_contact' | 'before_aseptic' | 'after_body_fluid' | 'after_environment';
  performed: boolean;
  method: 'soap_water' | 'alcohol_rub' | 'not_performed';
  notes?: string;
}

