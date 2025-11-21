export interface PatientPortalUser {
  id: string;
  patientId: string;
  email: string;
  phone: string;
  verified: boolean;
  lastLogin?: Date;
  preferences: PatientPortalPreferences;
  createdAt: Date;
  updatedAt: Date;
}

export interface PatientPortalPreferences {
  language: string;
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  appointmentReminders: boolean;
  medicationReminders: boolean;
  labResultAlerts: boolean;
}

export interface PortalAppointment {
  id: string;
  appointmentId: string;
  date: Date;
  time: string;
  provider: {
    id: string;
    name: string;
    specialty: string;
  };
  type: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  location: string;
  instructions?: string;
  canCancel: boolean;
  canReschedule: boolean;
  cancellationDeadline?: Date;
}

export interface PortalPrescription {
  id: string;
  prescriptionId: string;
  medication: string;
  dosage: string;
  frequency: string;
  quantity: number;
  refillsRemaining: number;
  prescribedDate: Date;
  prescriber: string;
  status: 'active' | 'completed' | 'cancelled';
  canRefill: boolean;
  lastFilled?: Date;
  nextRefillDate?: Date;
}

export interface PortalLabResult {
  id: string;
  orderId: string;
  testName: string;
  orderedDate: Date;
  completedDate: Date;
  results: LabResultValue[];
  status: 'pending' | 'completed' | 'cancelled';
  reviewed: boolean;
  reviewedDate?: Date;
  providerNotes?: string;
}

export interface LabResultValue {
  name: string;
  value: string | number;
  unit: string;
  referenceRange: string;
  status: 'normal' | 'abnormal' | 'critical';
}

export interface PortalBill {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  date: Date;
  dueDate: Date;
  totalAmount: number;
  paidAmount: number;
  balance: number;
  status: 'pending' | 'partial' | 'paid' | 'overdue';
  items: BillItem[];
  canPay: boolean;
  paymentMethods: string[];
}

export interface BillItem {
  id: string;
  description: string;
  date: Date;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface PortalMessage {
  id: string;
  from: {
    id: string;
    name: string;
    role: string;
  };
  subject: string;
  content: string;
  read: boolean;
  sentAt: Date;
  attachments?: string[];
}

export interface PortalDocument {
  id: string;
  name: string;
  type: 'medical_record' | 'lab_result' | 'prescription' | 'bill' | 'insurance' | 'other';
  date: Date;
  size: number;
  url: string;
  canDownload: boolean;
  canView: boolean;
}

