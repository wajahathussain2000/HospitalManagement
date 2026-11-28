'use client';


'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Activity, 
  Users, 
  Calendar, 
  FileText, 
  DollarSign, 
  Settings, 
  BarChart3,
  Stethoscope,
  Shield,
  Key,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Building2,
  UserCheck,
  Heart,
  Pill,
  TestTube,
  Camera,
  CreditCard,
  Clock,
  AlertTriangle,
  TrendingUp,
  Bed,
  Phone,
  Mail,
  UserPlus,
  ClipboardList,
  Receipt,
  PieChart,
  Target,
  Zap,
  Wrench,
  Package,
  Users2,
  Bell,
  Video,
  MessageSquare,
  Ambulance,
  HeartPulse,
  Brain,
  Scissors,
  Star,
  Microscope,
  Dna,
  Cpu,
  Truck,
  Globe,
  Link as LinkIcon,
  Rocket,
  RotateCcw,
  ShoppingCart,
  GraduationCap,
  CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/entities';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

// Navigation item interface
interface NavItem {
  icon: any;
  label: string;
  path: string;
  roles: UserRole[];
}

// Navigation group interface
interface NavGroup {
  title: string;
  icon: any;
  items: NavItem[];
  roles: UserRole[];
}

// Role-based navigation groups
const getNavGroups = (userRole: string, t: any): NavGroup[] => {
  const allGroups: NavGroup[] = [
    // Always visible - Dashboard
    {
      title: '',
      icon: Activity,
      items: [
        { icon: Activity, label: t('navigation.dashboard'), path: '/', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST, UserRole.ACCOUNTANT, UserRole.HR_MANAGER, UserRole.RADIOLOGIST, UserRole.PATIENT] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST, UserRole.ACCOUNTANT, UserRole.HR_MANAGER, UserRole.RADIOLOGIST, UserRole.PATIENT]
    },
    
    // Settings & Administration
    {
      title: 'Settings & Administration',
      icon: Settings,
      items: [
        { icon: Users, label: t('navigation.userManagement'), path: '/admin/users', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Key, label: 'Role Management', path: '/admin/roles', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Building2, label: t('navigation.departments'), path: '/admin/departments', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: UserCheck, label: t('navigation.doctorManagement'), path: '/admin/doctors', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: t('navigation.systemSettings'), path: '/admin/settings', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: 'Compliance', path: '/compliance', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: LinkIcon, label: 'HL7/FHIR Integration', path: '/integration/hl7-fhir', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Emergency & Critical Care
    {
      title: 'Emergency & Critical Care',
      icon: Ambulance,
      items: [
        { icon: Ambulance, label: 'Emergency Dashboard', path: '/emergency/dashboard', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: HeartPulse, label: 'Code Blue', path: '/emergency/code-blue', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: Bed, label: 'ICU Management', path: '/icu/management', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE]
    },
    
    // Clinical Tools
    {
      title: 'Clinical Tools',
      icon: Stethoscope,
      items: [
        { icon: Pill, label: 'Medication Safety', path: '/medication/safety', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.PHARMACIST] },
        { icon: Brain, label: 'Clinical Decision Support', path: '/clinical/decision-support', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR] },
        { icon: Shield, label: 'Infection Control', path: '/infection/control', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: Brain, label: 'AI Image Analysis', path: '/ai/image-analysis', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.RADIOLOGIST] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.PHARMACIST, UserRole.RADIOLOGIST]
    },
    
    // Patient Care
    {
      title: 'Patient Care',
      icon: Heart,
      items: [
        { icon: ClipboardList, label: 'Care Plans', path: '/care/plans', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: CheckCircle, label: 'Discharge Planning', path: '/discharge/planning', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: Heart, label: 'Chronic Disease', path: '/chronic/disease', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR] },
        { icon: BookOpen, label: 'Patient Education', path: '/patient/education', roles: [UserRole.PATIENT, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: BookOpen, label: 'Patient Portal', path: '/patient/portal', roles: [UserRole.PATIENT] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.PATIENT]
    },
    
    // Hospital Management
    {
      title: 'Hospital Management',
      icon: Building2,
      items: [
        { icon: Bed, label: t('navigation.wardManagement'), path: '/admin/wards', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Wrench, label: t('admin.equipmentManagement'), path: '/admin/equipment', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: t('admin.inventoryManagement'), path: '/admin/inventory', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: 'Advanced Inventory', path: '/inventory/advanced', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: ShoppingCart, label: 'Procurement', path: '/procurement', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Scissors, label: 'OR Management', path: '/or/management', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR] },
        { icon: Calendar, label: 'Staff Scheduling', path: '/staff/scheduling', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.HR_MANAGER] },
        { icon: GraduationCap, label: 'Staff Training', path: '/staff/training', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.HR_MANAGER] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.HR_MANAGER]
    },
    
    // Analytics & Reporting
    {
      title: 'Analytics & Reporting',
      icon: BarChart3,
      items: [
        { icon: BarChart3, label: t('navigation.analyticsReports'), path: '/admin/analytics', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Target, label: 'Quality Metrics', path: '/quality/metrics', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: TrendingUp, label: 'Predictive Analytics', path: '/analytics/predictive', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Communication
    {
      title: 'Communication',
      icon: MessageSquare,
      items: [
        { icon: MessageSquare, label: 'Messaging', path: '/messaging', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: Bell, label: 'Notifications', path: '/notifications', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE] },
        { icon: Video, label: 'Video Conferencing', path: '/video/conferencing', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.PATIENT] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.PATIENT]
    },
    
    // Billing & Finance
    {
      title: 'Billing & Finance',
      icon: DollarSign,
      items: [
        { icon: DollarSign, label: t('navigation.billingFinance'), path: '/admin/billing', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Doctor Tools
    {
      title: 'Doctor Tools',
      icon: Stethoscope,
      items: [
        { icon: Users, label: t('doctor.patientRecords'), path: '/doctor/patients', roles: [UserRole.DOCTOR] },
        { icon: Calendar, label: t('doctor.appointments'), path: '/doctor/appointments', roles: [UserRole.DOCTOR] },
        { icon: Stethoscope, label: t('doctor.consultations'), path: '/doctor/consultations', roles: [UserRole.DOCTOR] },
        { icon: TestTube, label: t('doctor.labOrders'), path: '/doctor/lab-orders', roles: [UserRole.DOCTOR] },
        { icon: Bell, label: t('doctor.patientFollowUp'), path: '/doctor/follow-up', roles: [UserRole.DOCTOR] },
        { icon: FileText, label: t('doctor.dischargeManagement'), path: '/doctor/discharge', roles: [UserRole.DOCTOR] },
        { icon: Video, label: t('doctor.telemedicineConsultation'), path: '/doctor/telemedicine', roles: [UserRole.DOCTOR] },
        { icon: MessageSquare, label: t('doctor.patientCommunication'), path: '/doctor/communication', roles: [UserRole.DOCTOR] },
        { icon: DollarSign, label: t('doctor.doctorBilling'), path: '/doctor/billing', roles: [UserRole.DOCTOR] },
        { icon: Calendar, label: t('doctor.scheduleManagement'), path: '/doctor/schedule', roles: [UserRole.DOCTOR] },
        { icon: FileText, label: t('doctor.documentManagement'), path: '/doctor/documents', roles: [UserRole.DOCTOR] },
        { icon: Star, label: t('doctor.feedbackRatings'), path: '/doctor/feedback', roles: [UserRole.DOCTOR] },
        { icon: BarChart3, label: t('doctor.clinicalAnalytics'), path: '/doctor/analytics', roles: [UserRole.DOCTOR] },
        { icon: Users, label: t('doctor.doctorCollaboration'), path: '/doctor/collaboration', roles: [UserRole.DOCTOR] },
        { icon: Bell, label: t('doctor.doctorNotifications'), path: '/doctor/notifications', roles: [UserRole.DOCTOR] },
        { icon: User, label: t('doctor.doctorProfile'), path: '/doctor/profile', roles: [UserRole.DOCTOR] },
        { icon: FileText, label: t('doctor.medicalRecords'), path: '/doctor/records', roles: [UserRole.DOCTOR] },
        { icon: Pill, label: t('doctor.prescriptions'), path: '/doctor/prescriptions', roles: [UserRole.DOCTOR] }
      ],
      roles: [UserRole.DOCTOR]
    },
    
    // Pharmacy
    {
      title: 'Pharmacy',
      icon: Pill,
      items: [
        { icon: Pill, label: t('pharmacy.medicineCatalog'), path: '/pharmacy/catalog', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: FileText, label: t('pharmacy.prescriptions'), path: '/pharmacy/prescriptions', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Receipt, label: t('pharmacy.salesBilling'), path: '/pharmacy/sales', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: t('pharmacy.pharmacyRoles'), path: '/pharmacy/roles', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: t('pharmacy.inventoryManagement'), path: '/pharmacy/inventory', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: ShoppingCart, label: t('pharmacy.procurementManagement'), path: '/pharmacy/procurement', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: t('pharmacy.packLooseManagement'), path: '/pharmacy/pack-loose', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: FileText, label: t('pharmacy.prescriptionIntegration'), path: '/pharmacy/prescription-integration', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: CreditCard, label: t('pharmacy.salesPOSBilling'), path: '/pharmacy/sales-pos', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: RotateCcw, label: t('pharmacy.returnsExpiry'), path: '/pharmacy/returns-expiry', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Users, label: t('pharmacy.inpatientOutpatientIntegration'), path: '/pharmacy/inpatient-outpatient', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Settings, label: t('pharmacy.advancedOperations'), path: '/pharmacy/advanced-operations', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: BarChart3, label: t('pharmacy.reportsAnalytics'), path: '/pharmacy/reports', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: t('pharmacy.complianceSecurity'), path: '/pharmacy/compliance', roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.PHARMACIST, UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Laboratory
    {
      title: 'Laboratory',
      icon: TestTube,
      items: [
        { icon: Microscope, label: t('lab.labCoreSetup'), path: '/lab/setup', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: TestTube, label: t('lab.testCatalog'), path: '/lab/catalog', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: ClipboardList, label: t('lab.orderEntry'), path: '/lab/orders', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: t('lab.specimenProcessing'), path: '/lab/processing', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Cpu, label: t('lab.analyzerIntegration'), path: '/lab/analyzers', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: FileText, label: t('lab.resultEntryValidation'), path: '/lab/results', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Microscope, label: t('lab.microbiologyModule'), path: '/lab/microbiology', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Dna, label: t('lab.molecularPCRModule'), path: '/lab/molecular', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Microscope, label: t('lab.anatomicPathologyCytology'), path: '/lab/pathology', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: t('lab.qualityControlCompliance'), path: '/lab/quality', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Truck, label: t('lab.logisticsHomeCollection'), path: '/lab/logistics', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Package, label: t('lab.inventoryReagents'), path: '/lab/inventory', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: CreditCard, label: t('lab.billingInsurance'), path: '/lab/billing', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Globe, label: t('lab.portalsNotifications'), path: '/lab/portals', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Link, label: t('lab.integrationsInteroperability'), path: '/lab/integrations', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: BarChart3, label: t('lab.analyticsAI'), path: '/lab/analytics', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Shield, label: t('lab.securityAudit'), path: '/lab/security', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Heart, label: t('lab.optionalModules'), path: '/lab/optional', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Rocket, label: t('lab.goLiveOperations'), path: '/lab/go-live', roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.LAB_TECHNICIAN, UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Nurse Tools
    {
      title: 'Nurse Tools',
      icon: Heart,
      items: [
        { icon: Heart, label: 'Patient Monitoring', path: '/nurse/monitoring', roles: [UserRole.NURSE] },
        { icon: Bed, label: 'Ward Management', path: '/nurse/wards', roles: [UserRole.NURSE] },
        { icon: Clock, label: 'Medication Schedule', path: '/nurse/medications', roles: [UserRole.NURSE] },
        { icon: AlertTriangle, label: 'Emergency Alerts', path: '/nurse/alerts', roles: [UserRole.NURSE] }
      ],
      roles: [UserRole.NURSE]
    },
    
    // Receptionist Tools
    {
      title: 'Receptionist Tools',
      icon: UserPlus,
      items: [
        { icon: UserPlus, label: 'Patient Registration', path: '/receptionist/registration', roles: [UserRole.RECEPTIONIST] },
        { icon: Calendar, label: 'Appointment Booking', path: '/receptionist/booking', roles: [UserRole.RECEPTIONIST] },
        { icon: Clock, label: 'Queue Management', path: '/receptionist/queue', roles: [UserRole.RECEPTIONIST] },
        { icon: CreditCard, label: 'Payments', path: '/receptionist/payments', roles: [UserRole.RECEPTIONIST] }
      ],
      roles: [UserRole.RECEPTIONIST]
    },
    
    // Accountant Tools
    {
      title: 'Financial Management',
      icon: DollarSign,
      items: [
        { icon: DollarSign, label: 'Financial Dashboard', path: '/accountant/dashboard', roles: [UserRole.ACCOUNTANT] },
        { icon: Receipt, label: 'Invoices', path: '/accountant/invoices', roles: [UserRole.ACCOUNTANT] },
        { icon: CreditCard, label: 'Payments', path: '/accountant/payments', roles: [UserRole.ACCOUNTANT] },
        { icon: BarChart3, label: 'Financial Reports', path: '/accountant/reports', roles: [UserRole.ACCOUNTANT] }
      ],
      roles: [UserRole.ACCOUNTANT]
    },
    
    // HR Manager Tools
    {
      title: 'Human Resources',
      icon: Users,
      items: [
        { icon: Users, label: 'Employee Management', path: '/hr/employees', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Clock, label: 'Attendance', path: '/hr/attendance', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: FileText, label: 'Leave Management', path: '/hr/leaves', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: DollarSign, label: 'Payroll', path: '/hr/payroll', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: Target, label: 'Performance Management', path: '/hr/performance', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] },
        { icon: GraduationCap, label: 'Training & Certification', path: '/hr/training', roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN] }
      ],
      roles: [UserRole.HR_MANAGER, UserRole.ADMIN, UserRole.SUPER_ADMIN]
    },
    
    // Radiologist Tools
    {
      title: 'Radiology',
      icon: Camera,
      items: [
        { icon: Camera, label: 'Imaging Orders', path: '/radiology/orders', roles: [UserRole.RADIOLOGIST] },
        { icon: FileText, label: 'Reports', path: '/radiology/reports', roles: [UserRole.RADIOLOGIST] },
        { icon: BarChart3, label: 'Radiology Analytics', path: '/radiology/analytics', roles: [UserRole.RADIOLOGIST] }
      ],
      roles: [UserRole.RADIOLOGIST]
    },
    
    // Patient Tools
    {
      title: 'My Health',
      icon: User,
      items: [
        { icon: Calendar, label: 'My Appointments', path: '/patient/appointments', roles: [UserRole.PATIENT] },
        { icon: FileText, label: 'Medical Records', path: '/patient/records', roles: [UserRole.PATIENT] },
        { icon: TestTube, label: 'Lab Results', path: '/patient/lab-results', roles: [UserRole.PATIENT] },
        { icon: Pill, label: 'Prescriptions', path: '/patient/prescriptions', roles: [UserRole.PATIENT] },
        { icon: CreditCard, label: 'Billing', path: '/patient/billing', roles: [UserRole.PATIENT] },
        { icon: Phone, label: 'Emergency', path: '/patient/emergency', roles: [UserRole.PATIENT] }
      ],
      roles: [UserRole.PATIENT]
    },
    
    // Common Tools
    {
      title: 'Common Tools',
      icon: Users,
      items: [
        { icon: Users, label: t('navigation.patients'), path: '/patients', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST] },
        { icon: Key, label: t('navigation.multiDoctorDemo'), path: '/doctor/login-demo', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST, UserRole.ACCOUNTANT, UserRole.HR_MANAGER, UserRole.RADIOLOGIST, UserRole.PATIENT] },
        { icon: Key, label: t('navigation.loginCredentials'), path: '/login-credentials', roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST, UserRole.ACCOUNTANT, UserRole.HR_MANAGER, UserRole.RADIOLOGIST, UserRole.PATIENT] }
      ],
      roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.RECEPTIONIST, UserRole.LAB_TECHNICIAN, UserRole.PHARMACIST, UserRole.ACCOUNTANT, UserRole.HR_MANAGER, UserRole.RADIOLOGIST, UserRole.PATIENT]
    }
  ];

  // Filter groups based on user role
  return allGroups.filter(group => 
    group.roles.some(role => role === (userRole as UserRole)) || 
    group.items.some(item => item.roles.includes(userRole as UserRole))
  );
};

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const navGroups = getNavGroups(user?.role || 'patient', t);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const renderNavItem = (item: NavItem, isInGroup: boolean = false) => {
    const isActive = pathname === item.path;
    return (
      <Link
        key={item.path}
        href={item.path}
        className={cn(
          'flex items-center h-8 px-3 text-sm rounded-lg transition-colors duration-150',
          isActive
            ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
            : 'text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground',
          !isOpen && 'justify-center px-2',
          isRTL && 'flex-row-reverse',
          isInGroup && isOpen && (isRTL ? 'mr-3' : 'ml-3')
        )}
      >
        <item.icon className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
        {isOpen && (
          <span className={cn('truncate', isRTL ? 'mr-2.5' : 'ml-2.5')}>{item.label}</span>
        )}
      </Link>
    );
  };

  return (
    <aside
      className={cn(
        'fixed top-0 h-full bg-sidebar text-sidebar-foreground border-border transition-[width] duration-200 ease-unslop z-40 flex flex-col',
        isOpen ? 'w-64' : 'w-16',
        isRTL ? 'right-0 border-l' : 'left-0 border-r'
      )}
    >
      <div
        className={cn(
          'h-14 flex items-center justify-between px-4 border-b border-sidebar-border',
          isRTL && 'flex-row-reverse'
        )}
      >
        <div
          className={cn(
            'flex items-center gap-2.5 min-w-0',
            isRTL && 'flex-row-reverse',
            !isOpen && 'justify-center w-full'
          )}
        >
          <Activity className="h-4 w-4 shrink-0 text-accent" strokeWidth={1.75} />
          {isOpen && (
            <span className="font-medium text-sm text-foreground truncate">
              {t('common.hospitalManagement')}
            </span>
          )}
        </div>
        {isOpen && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            className="h-7 w-7 text-muted-foreground hover:text-foreground shrink-0"
          >
            {isRTL ? <ChevronRight className="h-4 w-4" strokeWidth={1.5} /> : <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />}
          </Button>
        )}
      </div>

      {isOpen && user && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className={cn('flex items-center gap-2.5', isRTL && 'flex-row-reverse')}>
            <div className="h-7 w-7 rounded-md bg-sidebar-accent flex items-center justify-center shrink-0">
              <User className="h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn('text-sm font-medium text-foreground truncate', isRTL && 'text-right')}>
                {user.firstName} {user.lastName}
              </p>
              <p className={cn('text-xs text-muted-foreground capitalize truncate', isRTL && 'text-right')}>
                {String(user.role).replace(/_/g, ' ')}
              </p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-3 scrollbar-hide">
        <div className="px-2">
          {isOpen ? (
            <Accordion type="multiple" className="w-full" defaultValue={[]}>
              {navGroups.map((group, groupIndex) => {
                const filteredItems = group.items.filter((item) =>
                  item.roles.includes(user?.role as UserRole)
                );

                if (filteredItems.length === 0) return null;

                if (!group.title) {
                  return (
                    <div key={`group-${groupIndex}`} className="mb-2 space-y-0.5">
                      {filteredItems.map((item) => renderNavItem(item, false))}
                    </div>
                  );
                }

                return (
                  <AccordionItem
                    key={`group-${groupIndex}`}
                    value={`group-${groupIndex}`}
                    className="border-none mb-1"
                  >
                    <AccordionTrigger
                      className={cn(
                        'px-3 py-2 h-8 hover:bg-sidebar-accent/60 rounded-lg text-sidebar-foreground hover:text-sidebar-accent-foreground hover:no-underline [&>svg]:h-3.5 [&>svg]:w-3.5 [&>svg]:text-muted-foreground',
                        isRTL && 'flex-row-reverse'
                      )}
                    >
                      <div className={cn('flex items-center flex-1 min-w-0', isRTL && 'flex-row-reverse')}>
                        <group.icon className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
                        <span className={cn('text-sm font-normal truncate', isRTL ? 'mr-2.5' : 'ml-2.5')}>
                          {group.title}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-1 pt-0.5">
                      <div className="space-y-0.5">
                        {filteredItems.map((item) => renderNavItem(item, true))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="space-y-1">
              {navGroups.map((group, groupIndex) => {
                const filteredItems = group.items.filter((item) =>
                  item.roles.includes(user?.role as UserRole)
                );
                return filteredItems.map((item, itemIndex) => (
                  <div key={`${groupIndex}-${itemIndex}`}>{renderNavItem(item, false)}</div>
                ));
              })}
            </div>
          )}
        </div>
      </nav>

      <div className="p-3 border-t border-sidebar-border mt-auto">
        <Button
          onClick={handleLogout}
          variant="outline"
          size="sm"
          className={cn('w-full justify-start gap-2 text-muted-foreground hover:text-foreground', !isOpen && 'justify-center px-0', isRTL && 'flex-row-reverse')}
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
          {isOpen && <span>{t('navigation.logout')}</span>}
        </Button>
      </div>
    </aside>
  );
}
