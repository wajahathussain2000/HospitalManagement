export interface HIPAAAuditLog {
  id: string;
  timestamp: Date;
  userId: string;
  userName: string;
  userRole: string;
  action: 'view' | 'create' | 'update' | 'delete' | 'export' | 'print' | 'access_denied';
  resourceType: 'patient' | 'medical_record' | 'billing' | 'lab_result' | 'prescription' | 'other';
  resourceId: string;
  patientId?: string;
  ipAddress: string;
  userAgent: string;
  location?: string;
  reason?: string;
  success: boolean;
  details?: string;
}

export interface ComplianceDashboard {
  id: string;
  date: Date;
  metrics: {
    hipaaViolations: number;
    accessDenials: number;
    unauthorizedAccess: number;
    dataBreaches: number;
    policyCompliance: number; // Percentage
    trainingCompliance: number; // Percentage
  };
  alerts: ComplianceAlert[];
  lastUpdated: Date;
}

export interface ComplianceAlert {
  id: string;
  type: 'violation' | 'breach' | 'policy_violation' | 'training_overdue' | 'audit_finding';
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  affectedUsers?: string[];
  affectedPatients?: string[];
  detectedAt: Date;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  assignedTo?: string;
  resolvedAt?: Date;
  resolvedBy?: string;
  resolution?: string;
}

export interface ComplianceReport {
  id: string;
  name: string;
  type: 'hipaa' | 'hipaa_audit' | 'policy_compliance' | 'training' | 'security' | 'custom';
  period: {
    startDate: Date;
    endDate: Date;
  };
  generatedAt: Date;
  generatedBy: string;
  data: ComplianceReportData;
  findings: ComplianceFinding[];
  recommendations: string[];
  status: 'draft' | 'final' | 'archived';
}

export interface ComplianceReportData {
  totalAccessEvents: number;
  authorizedAccess: number;
  unauthorizedAccess: number;
  hipaaViolations: number;
  dataBreaches: number;
  policyViolations: number;
  trainingCompletions: number;
  trainingOverdue: number;
  auditFindings: number;
  resolvedFindings: number;
}

export interface ComplianceFinding {
  id: string;
  category: 'access_control' | 'data_protection' | 'policy_compliance' | 'training' | 'security' | 'other';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  affectedAreas: string[];
  recommendation: string;
  status: 'open' | 'in_progress' | 'resolved';
  assignedTo?: string;
  dueDate?: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}

export interface Policy {
  id: string;
  title: string;
  category: 'hipaa' | 'security' | 'clinical' | 'administrative' | 'quality' | 'other';
  version: string;
  effectiveDate: Date;
  expiryDate?: Date;
  content: string;
  attachments?: string[];
  applicableRoles: string[];
  acknowledgmentRequired: boolean;
  acknowledgments: PolicyAcknowledgment[];
  createdBy: string;
  createdAt: Date;
  updatedBy?: string;
  updatedAt?: Date;
  active: boolean;
}

export interface PolicyAcknowledgment {
  userId: string;
  userName: string;
  acknowledgedAt: Date;
  ipAddress: string;
}

