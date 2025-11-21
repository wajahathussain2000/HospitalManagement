export interface DrugInteraction {
  id: string;
  drug1: string;
  drug2: string;
  severity: 'contraindicated' | 'major' | 'moderate' | 'minor';
  description: string;
  clinicalSignificance: string;
  management: string;
  references: string[];
}

export interface Allergy {
  id: string;
  patientId: string;
  allergen: string;
  allergenType: 'medication' | 'food' | 'environmental' | 'other';
  reaction: string;
  severity: 'mild' | 'moderate' | 'severe' | 'life_threatening';
  onsetDate?: Date;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface MedicationReconciliation {
  id: string;
  patientId: string;
  encounterId: string;
  encounterType: 'admission' | 'transfer' | 'discharge' | 'consultation';
  performedBy: string;
  performedAt: Date;
  medications: ReconciledMedication[];
  discrepancies: MedicationDiscrepancy[];
  status: 'pending' | 'in_progress' | 'completed' | 'requires_review';
  reviewedBy?: string;
  reviewedAt?: Date;
}

export interface ReconciledMedication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  route: string;
  indication: string;
  source: 'home_medication' | 'hospital_medication' | 'new_prescription';
  action: 'continue' | 'discontinue' | 'modify' | 'add';
  reason?: string;
  prescriber?: string;
}

export interface MedicationDiscrepancy {
  id: string;
  type: 'omission' | 'commission' | 'dose_change' | 'frequency_change' | 'route_change';
  medication: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  resolved: boolean;
  resolution?: string;
  resolvedBy?: string;
  resolvedAt?: Date;
}

export interface BarcodeMedication {
  id: string;
  medicationId: string;
  name: string;
  dosage: string;
  lotNumber: string;
  expiryDate: Date;
  barcode: string;
  scannedAt?: Date;
  scannedBy?: string;
  patientId?: string;
  administrationId?: string;
}

export interface MedicationAdministration {
  id: string;
  patientId: string;
  medicationId: string;
  medicationName: string;
  dosage: string;
  route: string;
  scheduledTime: Date;
  administeredTime?: Date;
  administeredBy?: string;
  status: 'scheduled' | 'given' | 'missed' | 'refused' | 'held';
  barcodeScanned: boolean;
  barcodeMatch: boolean;
  allergiesChecked: boolean;
  interactionsChecked: boolean;
  notes?: string;
  verifiedBy?: string;
  verifiedAt?: Date;
}

export interface DrugInteractionCheck {
  id: string;
  patientId: string;
  medications: string[];
  interactions: DrugInteraction[];
  checkedAt: Date;
  checkedBy: string;
  severity: 'none' | 'minor' | 'moderate' | 'major' | 'contraindicated';
  actionRequired: boolean;
  recommendations: string[];
}

