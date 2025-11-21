export interface HEDISMeasure {
  id: string;
  name: string;
  category: 'preventive_care' | 'chronic_disease' | 'behavioral_health' | 'cancer_screening' | 'other';
  description: string;
  numerator: number;
  denominator: number;
  rate: number; // Percentage
  target: number;
  metTarget: boolean;
  period: {
    startDate: Date;
    endDate: Date;
  };
  lastCalculated: Date;
}

export interface ReadmissionTracking {
  id: string;
  patientId: string;
  patientName: string;
  indexAdmission: {
    admissionId: string;
    admissionDate: Date;
    dischargeDate: Date;
    diagnosis: string[];
    department: string;
  };
  readmission: {
    admissionId: string;
    admissionDate: Date;
    daysSinceDischarge: number;
    diagnosis: string[];
    department: string;
    preventable: boolean;
    reason?: string;
  };
  riskFactors: string[];
  interventions: string[];
  status: 'tracking' | 'readmitted' | 'resolved';
}

export interface PatientSafetyIndicator {
  id: string;
  name: string;
  category: 'falls' | 'pressure_ulcers' | 'medication_errors' | 'infections' | 'surgical_complications' | 'other';
  description: string;
  occurrences: number;
  denominator?: number;
  rate?: number;
  severity: 'critical' | 'major' | 'moderate' | 'minor';
  period: {
    startDate: Date;
    endDate: Date;
  };
  trend: 'improving' | 'stable' | 'worsening';
  benchmark?: number;
  comparedToBenchmark: 'better' | 'same' | 'worse';
  actionPlan?: string;
  lastUpdated: Date;
}

export interface QualityScorecard {
  id: string;
  name: string;
  department?: string;
  period: {
    startDate: Date;
    endDate: Date;
  };
  metrics: QualityMetric[];
  overallScore: number;
  targetScore: number;
  metTarget: boolean;
  generatedAt: Date;
  generatedBy: string;
}

export interface QualityMetric {
  id: string;
  name: string;
  category: 'clinical' | 'safety' | 'patient_experience' | 'efficiency' | 'financial';
  value: number;
  target: number;
  unit: string;
  metTarget: boolean;
  weight: number; // For calculating overall score
  trend: 'improving' | 'stable' | 'worsening';
  benchmark?: number;
}

export interface ClinicalOutcome {
  id: string;
  patientId: string;
  patientName: string;
  condition: string;
  treatment: string;
  outcome: 'cured' | 'improved' | 'stable' | 'deteriorated' | 'deceased';
  outcomeDate: Date;
  followUpDate?: Date;
  qualityOfLife?: number; // 0-100
  patientSatisfaction?: number; // 0-100
  complications?: string[];
  notes?: string;
  recordedBy: string;
  recordedAt: Date;
}

