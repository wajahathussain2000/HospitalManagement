export interface ClinicalRecommendation {
  id: string;
  patientId: string;
  type: 'diagnostic' | 'therapeutic' | 'preventive' | 'monitoring';
  title: string;
  description: string;
  evidenceLevel: 'A' | 'B' | 'C' | 'D'; // A = Strong, D = Weak
  recommendation: string;
  rationale: string;
  references: string[];
  applicable: boolean;
  dismissed: boolean;
  dismissedBy?: string;
  dismissedAt?: Date;
  createdAt: Date;
}

export interface RiskCalculator {
  id: string;
  name: string;
  description: string;
  category: 'cardiovascular' | 'thrombosis' | 'bleeding' | 'surgical' | 'other';
  inputs: RiskCalculatorInput[];
  outputs: RiskCalculatorOutput[];
  formula?: string;
  references: string[];
}

export interface RiskCalculatorInput {
  id: string;
  name: string;
  type: 'number' | 'boolean' | 'select' | 'date';
  label: string;
  required: boolean;
  options?: { value: string; label: string }[];
  min?: number;
  max?: number;
  unit?: string;
}

export interface RiskCalculatorOutput {
  id: string;
  name: string;
  type: 'percentage' | 'score' | 'category';
  label: string;
  interpretation: { [key: string]: string }; // Score/Category -> Interpretation
}

export interface RiskAssessment {
  id: string;
  patientId: string;
  calculatorId: string;
  calculatorName: string;
  inputs: { [key: string]: any };
  results: { [key: string]: any };
  calculatedAt: Date;
  calculatedBy: string;
  interpretation: string;
  recommendations: string[];
}

export interface ClinicalPathway {
  id: string;
  name: string;
  description: string;
  condition: string;
  category: 'diagnosis' | 'treatment' | 'procedure' | 'care';
  steps: PathwayStep[];
  version: string;
  effectiveDate: Date;
  expiryDate?: Date;
  active: boolean;
}

export interface PathwayStep {
  id: string;
  order: number;
  title: string;
  description: string;
  type: 'assessment' | 'diagnostic' | 'treatment' | 'monitoring' | 'discharge';
  required: boolean;
  duration?: string; // e.g., "24 hours", "immediate"
  criteria?: string; // Conditions for this step
  nextSteps?: string[]; // IDs of possible next steps
}

export interface PathwayInstance {
  id: string;
  patientId: string;
  pathwayId: string;
  pathwayName: string;
  startedAt: Date;
  startedBy: string;
  currentStep: number;
  completedSteps: string[];
  status: 'active' | 'completed' | 'deviated' | 'cancelled';
  deviations: PathwayDeviation[];
  completedAt?: Date;
  completedBy?: string;
}

export interface PathwayDeviation {
  id: string;
  stepId: string;
  reason: string;
  documentedBy: string;
  documentedAt: Date;
  approvedBy?: string;
  approvedAt?: Date;
}

export interface DiagnosticSupport {
  id: string;
  patientId: string;
  chiefComplaint: string;
  symptoms: string[];
  findings: string[];
  suggestedDiagnoses: SuggestedDiagnosis[];
  differentialDiagnosis: DifferentialDiagnosis[];
  recommendedTests: RecommendedTest[];
  generatedAt: Date;
  generatedBy: string;
}

export interface SuggestedDiagnosis {
  diagnosis: string;
  probability: number; // 0-100
  confidence: 'high' | 'medium' | 'low';
  evidence: string[];
  icd10Code?: string;
}

export interface DifferentialDiagnosis {
  diagnosis: string;
  probability: number;
  supportingEvidence: string[];
  refutingEvidence: string[];
  recommendedTests: string[];
}

export interface RecommendedTest {
  testName: string;
  type: 'lab' | 'imaging' | 'procedure' | 'other';
  priority: 'urgent' | 'routine' | 'optional';
  rationale: string;
  expectedValue?: string;
}

