export interface PurchaseRequisition {
  id: string;
  requisitionNumber: string;
  requestedBy: string;
  requestedByName: string;
  department: string;
  date: Date;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'draft' | 'submitted' | 'approved' | 'rejected' | 'ordered' | 'received' | 'cancelled';
  items: RequisitionItem[];
  totalAmount: number;
  currency: string;
  justification: string;
  approvalWorkflow: ApprovalStep[];
  currentApprover?: string;
  approvedBy?: string;
  approvedAt?: Date;
  rejectedBy?: string;
  rejectedAt?: Date;
  rejectionReason?: string;
  purchaseOrderId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RequisitionItem {
  id: string;
  itemCode?: string;
  description: string;
  category: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  specifications?: string;
  preferredVendor?: string;
  estimatedDelivery?: Date;
}

export interface ApprovalStep {
  id: string;
  step: number;
  approverRole: string;
  approverId?: string;
  approverName?: string;
  status: 'pending' | 'approved' | 'rejected' | 'skipped';
  approvedAt?: Date;
  rejectedAt?: Date;
  comments?: string;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  requisitionId: string;
  requisitionNumber: string;
  vendorId: string;
  vendorName: string;
  orderedBy: string;
  orderedByName: string;
  date: Date;
  expectedDeliveryDate: Date;
  status: 'draft' | 'sent' | 'acknowledged' | 'partial' | 'received' | 'cancelled';
  items: PurchaseOrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: string;
  terms: string;
  notes?: string;
  receivedBy?: string;
  receivedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PurchaseOrderItem {
  id: string;
  itemCode?: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity: number;
  pendingQuantity: number;
}

export interface Vendor {
  id: string;
  name: string;
  type: 'supplier' | 'service_provider' | 'equipment' | 'pharmaceutical' | 'other';
  contact: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  taxId?: string;
  paymentTerms: string;
  rating: number; // 1-5
  status: 'active' | 'inactive' | 'blacklisted';
  contracts: VendorContract[];
  performance: VendorPerformance;
  createdAt: Date;
  updatedAt: Date;
}

export interface VendorContract {
  id: string;
  contractNumber: string;
  startDate: Date;
  endDate: Date;
  type: 'purchase' | 'service' | 'maintenance' | 'other';
  value: number;
  currency: string;
  terms: string;
  status: 'active' | 'expired' | 'terminated';
  autoRenew: boolean;
  documents: string[];
}

export interface VendorPerformance {
  onTimeDelivery: number; // Percentage
  qualityRating: number; // 1-5
  responseTime: number; // Hours average
  totalOrders: number;
  totalValue: number;
  complaints: number;
  lastUpdated: Date;
}

export interface Contract {
  id: string;
  contractNumber: string;
  vendorId: string;
  vendorName: string;
  type: 'purchase' | 'service' | 'maintenance' | 'lease' | 'other';
  startDate: Date;
  endDate: Date;
  value: number;
  currency: string;
  terms: string;
  autoRenew: boolean;
  renewalTerms?: string;
  status: 'draft' | 'active' | 'expired' | 'terminated' | 'renewed';
  documents: string[];
  milestones: ContractMilestone[];
  payments: ContractPayment[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContractMilestone {
  id: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  completedDate?: Date;
  value?: number;
}

export interface ContractPayment {
  id: string;
  amount: number;
  dueDate: Date;
  paid: boolean;
  paidDate?: Date;
  paymentMethod?: string;
  invoiceNumber?: string;
}

