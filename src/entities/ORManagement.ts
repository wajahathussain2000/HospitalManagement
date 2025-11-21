export interface OperatingRoom {
  id: string;
  roomNumber: string;
  name: string;
  location: {
    building: string;
    floor: number;
    wing?: string;
  };
  type: 'general' | 'cardiac' | 'neuro' | 'orthopedic' | 'pediatric' | 'obstetric' | 'emergency';
  status: 'available' | 'in_use' | 'cleaning' | 'maintenance' | 'reserved';
  equipment: OREquipment[];
  capabilities: string[];
  size: number; // Square feet
  capacity: number; // Number of staff
  currentCase?: string; // Case ID
  nextCase?: string; // Case ID
  lastCleaned?: Date;
  nextMaintenance?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface OREquipment {
  id: string;
  name: string;
  type: 'anesthesia' | 'monitoring' | 'surgical' | 'imaging' | 'other';
  model: string;
  serialNumber: string;
  status: 'available' | 'in_use' | 'maintenance' | 'reserved';
  lastCalibration?: Date;
  nextCalibration?: Date;
  assignedToCase?: string;
}

export interface ORCase {
  id: string;
  caseNumber: string;
  patientId: string;
  patientName: string;
  procedure: string;
  procedureCode?: string;
  icd10Codes: string[];
  scheduledDate: Date;
  scheduledStartTime: Date;
  estimatedDuration: number; // Minutes
  actualStartTime?: Date;
  actualEndTime?: Date;
  actualDuration?: number;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'postponed';
  priority: 'elective' | 'urgent' | 'emergent';
  roomId: string;
  roomNumber: string;
  surgeon: {
    id: string;
    name: string;
    specialty: string;
  };
  assistantSurgeons?: {
    id: string;
    name: string;
    role: string;
  }[];
  anesthesiologist?: {
    id: string;
    name: string;
  };
  scrubNurse?: {
    id: string;
    name: string;
  };
  circulatingNurse?: {
    id: string;
    name: string;
  };
  equipment: string[]; // Equipment IDs
  instruments: string[];
  implants?: string[];
  anesthesiaType?: 'general' | 'regional' | 'local' | 'sedation' | 'monitored';
  preoperativeChecklist: PreoperativeChecklist;
  intraoperativeNotes?: string;
  postoperativeNotes?: string;
  complications?: string[];
  bloodLoss?: number; // mL
  estimatedBloodLoss?: number; // mL
  specimens?: Specimen[];
  images?: string[]; // Image URLs
  documents?: string[]; // Document URLs
  createdAt: Date;
  updatedAt: Date;
}

export interface PreoperativeChecklist {
  patientVerification: boolean;
  consentSigned: boolean;
  siteMarked: boolean;
  allergiesChecked: boolean;
  medicationsReviewed: boolean;
  labResultsReviewed: boolean;
  imagingReviewed: boolean;
  bloodAvailable: boolean;
  equipmentChecked: boolean;
  teamBriefing: boolean;
  timeOut: boolean;
  completedBy?: string;
  completedAt?: Date;
}

export interface Specimen {
  id: string;
  type: string;
  description: string;
  collectedAt: Date;
  collectedBy: string;
  sentToLab: boolean;
  labOrderId?: string;
  resultId?: string;
}

export interface SurgeonPreference {
  id: string;
  surgeonId: string;
  surgeonName: string;
  procedure: string;
  equipment: string[];
  instruments: string[];
  positioning: string;
  specialInstructions: string;
  estimatedDuration: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ORSchedule {
  id: string;
  date: Date;
  roomId: string;
  roomNumber: string;
  cases: ORCase[];
  utilization: number; // Percentage
  turnoverTime: number; // Minutes average
  efficiency: number; // Percentage
}

