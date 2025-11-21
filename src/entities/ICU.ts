export interface ICUBed {
  id: string;
  bedNumber: string;
  wardId: string;
  wardName: string;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientId?: string;
  patientName?: string;
  admissionDate?: Date;
  expectedDischargeDate?: Date;
  acuityLevel: 'critical' | 'high' | 'moderate' | 'low';
  equipment: ICUEquipment[];
  monitoring: ICUMonitoring;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICUEquipment {
  id: string;
  type: 'ventilator' | 'monitor' | 'infusion_pump' | 'dialysis' | 'ecmo' | 'other';
  name: string;
  model: string;
  serialNumber: string;
  status: 'operational' | 'maintenance' | 'error';
  lastCalibration?: Date;
  nextCalibration?: Date;
}

export interface ICUMonitoring {
  patientId: string;
  vitalSigns: {
    bloodPressure: { systolic: number; diastolic: number };
    heartRate: number;
    temperature: number;
    respiratoryRate: number;
    oxygenSaturation: number;
    endTidalCO2?: number;
    centralVenousPressure?: number;
    intracranialPressure?: number;
    cardiacOutput?: number;
    lastUpdated: Date;
  };
  ventilatorSettings?: VentilatorSettings;
  medications: ICUMedication[];
  labResults: ICULabResult[];
  alarms: ICUAlarm[];
}

export interface VentilatorSettings {
  mode: 'CMV' | 'SIMV' | 'PSV' | 'CPAP' | 'BiPAP';
  fio2: number; // Fraction of inspired oxygen (0-100%)
  peep: number; // Positive end-expiratory pressure (cmH2O)
  tidalVolume: number; // mL
  respiratoryRate: number; // breaths/min
  ieratio: string; // Inspiratory:Expiratory ratio
  lastUpdated: Date;
  updatedBy: string;
}

export interface ICUMedication {
  id: string;
  name: string;
  dosage: string;
  route: 'IV' | 'oral' | 'IM' | 'subcutaneous' | 'other';
  frequency: string;
  startTime: Date;
  endTime?: Date;
  status: 'active' | 'completed' | 'discontinued';
  administeredBy?: string;
  lastAdministered?: Date;
  nextDue?: Date;
}

export interface ICULabResult {
  id: string;
  testName: string;
  value: string | number;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'abnormal' | 'critical';
  orderedAt: Date;
  resultedAt: Date;
  orderedBy: string;
}

export interface ICUAlarm {
  id: string;
  type: 'critical' | 'warning' | 'info';
  parameter: string;
  message: string;
  triggeredAt: Date;
  acknowledgedAt?: Date;
  acknowledgedBy?: string;
  resolvedAt?: Date;
  resolvedBy?: string;
  status: 'active' | 'acknowledged' | 'resolved';
}

export interface ICUPatient {
  id: string;
  patientId: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  admissionDate: Date;
  admissionReason: string;
  diagnosis: string[];
  attendingPhysician: string;
  primaryNurse: string;
  bedId: string;
  bedNumber: string;
  acuityLevel: 'critical' | 'high' | 'moderate' | 'low';
  expectedLOS: number; // Length of stay in days
  familyContact: {
    name: string;
    relationship: string;
    phone: string;
    lastContacted?: Date;
  };
  carePlan: ICUCarePlan;
  monitoring: ICUMonitoring;
  notes: ICUNote[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ICUCarePlan {
  goals: string[];
  interventions: string[];
  assessments: string[];
  lastUpdated: Date;
  updatedBy: string;
}

export interface ICUNote {
  id: string;
  type: 'progress' | 'nursing' | 'physician' | 'consultation' | 'family';
  content: string;
  author: string;
  authorRole: string;
  createdAt: Date;
  updatedAt?: Date;
}

