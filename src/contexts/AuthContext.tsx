'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LoginCredentials, RegisterCredentials } from '@/types/auth';
import { User, UserRole } from '@/entities';
import { Doctor, DoctorSpecialization, DoctorSession } from '@/entities/Doctor';

// User type for auth context (compatible with localStorage)
// Allow custom roles by extending the role type to accept strings
type AuthUser = Omit<User, 'createdAt' | 'updatedAt' | 'password' | 'role'> & {
  createdAt: string;
  role: UserRole | string; // Allow custom role codes
};

interface NewUserData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole | string; // Allow custom role codes
  department?: string;
  specialization?: DoctorSpecialization;
}

interface CreatedUser {
  id: string;
  email: string;
  password: string;
  user: AuthUser;
}

interface AuthContextType {
  user: AuthUser | null;
  doctor: Doctor | null;
  doctorSession: DoctorSession | null;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  addUser: (userData: NewUserData) => Promise<CreatedUser | null>;
  logout: () => void;
  isDoctor: boolean;
  isAdmin: boolean;
  isPatient: boolean;
  getDoctorSpecialization: () => DoctorSpecialization | null;
  getDoctorDepartment: () => string | null;
  getDoctorPermissions: () => string[];
  hasPermission: (permission: string) => boolean;
  isRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Enhanced mock doctors with different specializations
const mockDoctors: Record<string, Doctor> = {
  'cardio@hospital.com': {
    id: 'DOC001',
    email: 'cardio@hospital.com',
    password: 'password123',
    firstName: 'Dr. Sarah',
    lastName: 'Johnson',
    phone: '+1234567890',
    specialization: DoctorSpecialization.CARDIOLOGY,
    department: 'Cardiology',
    licenseNumber: 'MD123456',
    experience: 15,
    consultationFee: 200,
    isActive: true,
    workingHours: {
      start: '09:00',
      end: '17:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    emergencyContact: {
      name: 'Mike Johnson',
      phone: '+1234567891',
      relationship: 'Spouse'
    },
    qualifications: ['MD', 'FACC'],
    certifications: ['Board Certified Cardiologist', 'Echocardiography Specialist'],
    createdAt: '2020-01-15T00:00:00Z'
  },
  'neuro@hospital.com': {
    id: 'DOC002',
    email: 'neuro@hospital.com',
    password: 'password123',
    firstName: 'Dr. Michael',
    lastName: 'Chen',
    phone: '+1234567892',
    specialization: DoctorSpecialization.NEUROLOGY,
    department: 'Neurology',
    licenseNumber: 'MD234567',
    experience: 12,
    consultationFee: 180,
    isActive: true,
    workingHours: {
      start: '08:00',
      end: '16:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    emergencyContact: {
      name: 'Lisa Chen',
      phone: '+1234567893',
      relationship: 'Wife'
    },
    qualifications: ['MD', 'PhD'],
    certifications: ['Board Certified Neurologist', 'Epilepsy Specialist'],
    createdAt: '2021-03-20T00:00:00Z'
  },
  'ortho@hospital.com': {
    id: 'DOC003',
    email: 'ortho@hospital.com',
    password: 'password123',
    firstName: 'Dr. Emily',
    lastName: 'Rodriguez',
    phone: '+1234567894',
    specialization: DoctorSpecialization.ORTHOPEDICS,
    department: 'Orthopedics',
    licenseNumber: 'MD345678',
    experience: 8,
    consultationFee: 220,
    isActive: true,
    workingHours: {
      start: '07:00',
      end: '15:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    emergencyContact: {
      name: 'Carlos Rodriguez',
      phone: '+1234567895',
      relationship: 'Husband'
    },
    qualifications: ['MD', 'FACS'],
    certifications: ['Board Certified Orthopedic Surgeon', 'Sports Medicine Specialist'],
    createdAt: '2022-06-10T00:00:00Z'
  },
  'pediatric@hospital.com': {
    id: 'DOC004',
    email: 'pediatric@hospital.com',
    password: 'password123',
    firstName: 'Dr. David',
    lastName: 'Wilson',
    phone: '+1234567896',
    specialization: DoctorSpecialization.PEDIATRICS,
    department: 'Pediatrics',
    licenseNumber: 'MD456789',
    experience: 20,
    consultationFee: 150,
    isActive: true,
    workingHours: {
      start: '08:30',
      end: '16:30',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    },
    emergencyContact: {
      name: 'Susan Wilson',
      phone: '+1234567897',
      relationship: 'Wife'
    },
    qualifications: ['MD', 'FAAP'],
    certifications: ['Board Certified Pediatrician', 'Child Development Specialist'],
    createdAt: '2019-08-25T00:00:00Z'
  },
  'emergency@hospital.com': {
    id: 'DOC005',
    email: 'emergency@hospital.com',
    password: 'password123',
    firstName: 'Dr. Lisa',
    lastName: 'Anderson',
    phone: '+1234567898',
    specialization: DoctorSpecialization.EMERGENCY,
    department: 'Emergency Medicine',
    licenseNumber: 'MD567890',
    experience: 10,
    consultationFee: 300,
    isActive: true,
    workingHours: {
      start: '06:00',
      end: '18:00',
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    },
    emergencyContact: {
      name: 'Tom Anderson',
      phone: '+1234567899',
      relationship: 'Husband'
    },
    qualifications: ['MD', 'FACEP'],
    certifications: ['Board Certified Emergency Physician', 'Trauma Specialist'],
    createdAt: '2021-11-12T00:00:00Z'
  }
};

// Role-based permissions for doctors
const doctorPermissions: Record<DoctorSpecialization, string[]> = {
  [DoctorSpecialization.CARDIOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'cardiology_patients', 'heart_surgery',
    'echocardiogram', 'stress_testing', 'cardiac_catheterization'
  ],
  [DoctorSpecialization.NEUROLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'neurology_patients', 'brain_surgery',
    'eeg', 'emg', 'lumbar_puncture'
  ],
  [DoctorSpecialization.ORTHOPEDICS]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'orthopedics_patients', 'bone_surgery',
    'xray_interpretation', 'physical_therapy'
  ],
  [DoctorSpecialization.PEDIATRICS]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'pediatric_patients', 'child_development',
    'vaccination', 'growth_monitoring'
  ],
  [DoctorSpecialization.EMERGENCY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'emergency_patients', 'trauma_care',
    'critical_care', 'resuscitation'
  ],
  [DoctorSpecialization.SURGERY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'surgery_patients', 'general_surgery',
    'surgical_procedures', 'post_op_care'
  ],
  [DoctorSpecialization.DERMATOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'dermatology_patients', 'skin_surgery',
    'biopsy', 'dermatopathology'
  ],
  [DoctorSpecialization.PSYCHIATRY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'psychiatry_patients', 'mental_health',
    'therapy', 'psychiatric_evaluation'
  ],
  [DoctorSpecialization.RADIOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'radiology_patients', 'imaging',
    'ct_scan', 'mri', 'ultrasound'
  ],
  [DoctorSpecialization.ANESTHESIOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'anesthesia_patients', 'surgery_anesthesia',
    'pain_management', 'critical_care'
  ],
  [DoctorSpecialization.ONCOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'oncology_patients', 'cancer_treatment',
    'chemotherapy', 'radiation_therapy'
  ],
  [DoctorSpecialization.GYNECOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'gynecology_patients', 'women_health',
    'prenatal_care', 'reproductive_health'
  ],
  [DoctorSpecialization.UROLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'urology_patients', 'urinary_surgery',
    'prostate_care', 'kidney_treatment'
  ],
  [DoctorSpecialization.OPHTHALMOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'ophthalmology_patients', 'eye_surgery',
    'vision_care', 'retinal_treatment'
  ],
  [DoctorSpecialization.ENT]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'ent_patients', 'ear_nose_throat',
    'hearing_care', 'sinus_treatment'
  ],
  [DoctorSpecialization.ENDOCRINOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'endocrinology_patients', 'diabetes_care',
    'hormone_treatment', 'thyroid_care'
  ],
  [DoctorSpecialization.GASTROENTEROLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'gastroenterology_patients', 'digestive_care',
    'endoscopy', 'colonoscopy'
  ],
  [DoctorSpecialization.PULMONOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'pulmonology_patients', 'lung_care',
    'respiratory_treatment', 'asthma_management'
  ],
  [DoctorSpecialization.NEPHROLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'nephrology_patients', 'kidney_care',
    'dialysis', 'kidney_transplant'
  ],
  [DoctorSpecialization.RHEUMATOLOGY]: [
    'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
    'view_medical_records', 'manage_medical_records', 'prescribe_medications',
    'view_lab_results', 'emergency_access', 'rheumatology_patients', 'joint_care',
    'arthritis_treatment', 'autoimmune_care'
  ]
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [doctorSession, setDoctorSession] = useState<DoctorSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('user');
    const savedDoctor = localStorage.getItem('doctor');
    const savedSession = localStorage.getItem('doctorSession');

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Ensure role is properly typed
        if (parsedUser.role && Object.values(UserRole).includes(parsedUser.role)) {
          setUser(parsedUser as AuthUser);
          if (process.env.NODE_ENV === 'development') {
            console.log('AuthContext - Restored user:', parsedUser.email, 'Role:', parsedUser.role);
          }
        } else {
          if (process.env.NODE_ENV === 'development') {
            console.error('AuthContext - Invalid role in saved user:', parsedUser.role);
          }
          localStorage.removeItem('user');
        }
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
      }
    }
    if (savedDoctor) {
      try {
        setDoctor(JSON.parse(savedDoctor));
      } catch (error) {
        console.error('Error parsing saved doctor:', error);
        localStorage.removeItem('doctor');
      }
    }
    if (savedSession) {
      try {
        setDoctorSession(JSON.parse(savedSession));
      } catch (error) {
        console.error('Error parsing saved session:', error);
        localStorage.removeItem('doctorSession');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Trim whitespace from credentials
      const email = credentials.email?.trim() || '';
      const password = credentials.password?.trim() || '';
      
      // Validate input
      if (!email || !password) {
        console.error('AuthContext - Missing credentials:', { email: email, password: password });
        setIsLoading(false);
        return false;
      }

      console.log('AuthContext - Login attempt:', email);
      console.log('AuthContext - Password provided, length:', password.length);

      // Clear any existing session data before new login
      localStorage.removeItem('user');
      localStorage.removeItem('doctor');
      localStorage.removeItem('doctorSession');
      setUser(null);
      setDoctor(null);
      setDoctorSession(null);

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if it's a doctor login
      if (mockDoctors[email]) {
        const doctorData = mockDoctors[email];
        
        // Validate password and active status
        if (doctorData.password !== password) {
          setIsLoading(false);
          return false; // Invalid password
        }
        
        if (!doctorData.isActive) {
          setIsLoading(false);
          return false; // Account is inactive
        }
        
        // Create doctor session
        const session: DoctorSession = {
          doctorId: doctorData.id,
          specialization: doctorData.specialization,
          department: doctorData.department,
          permissions: doctorPermissions[doctorData.specialization],
          loginTime: new Date().toISOString(),
          lastActivity: new Date().toISOString(),
          ipAddress: '192.168.1.1', // In real app, get from request
          userAgent: navigator.userAgent
        };

        // Create user object for doctor
        const userData: AuthUser = {
          id: doctorData.id,
          email: doctorData.email,
          role: UserRole.DOCTOR,
          firstName: doctorData.firstName,
          lastName: doctorData.lastName,
          phone: doctorData.phone,
          isActive: doctorData.isActive,
          createdAt: doctorData.createdAt
        };

        setUser(userData);
        setDoctor(doctorData);
        setDoctorSession(session);

        // Save to localStorage
        if (process.env.NODE_ENV === 'development') {
          console.log('AuthContext - Saving doctor user:', userData.email, 'Role:', userData.role);
        }
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('doctor', JSON.stringify(doctorData));
        localStorage.setItem('doctorSession', JSON.stringify(session));

        setIsLoading(false);
        return true;
      }

      // Check for admin/other users with proper password validation
      // Each user has their own password stored in the user object
      console.log('AuthContext - Checking mockUsers for:', email);
      
      // Load created users from localStorage
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '{}');
      const createdDoctors = JSON.parse(localStorage.getItem('createdDoctors') || '{}');
      
      // Check created doctors first
      if (createdDoctors[email]) {
        const doctorData = createdDoctors[email];
        
        if (doctorData.password !== password) {
          setIsLoading(false);
          return false;
        }
        
        if (!doctorData.isActive) {
          setIsLoading(false);
          return false;
        }
        
        const session: DoctorSession = {
          doctorId: doctorData.id,
          specialization: doctorData.specialization,
          department: doctorData.department,
          permissions: doctorPermissions[doctorData.specialization] || [],
          loginTime: new Date().toISOString(),
          lastActivity: new Date().toISOString(),
          ipAddress: '192.168.1.1',
          userAgent: navigator.userAgent
        };

        const userData: AuthUser = {
          id: doctorData.id,
          email: doctorData.email,
          role: UserRole.DOCTOR,
          firstName: doctorData.firstName,
          lastName: doctorData.lastName,
          phone: doctorData.phone,
          isActive: doctorData.isActive,
          createdAt: doctorData.createdAt
        };

        setUser(userData);
        setDoctor(doctorData);
        setDoctorSession(session);

        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('doctor', JSON.stringify(doctorData));
        localStorage.setItem('doctorSession', JSON.stringify(session));

        setIsLoading(false);
        return true;
      }
      
      // Check created users
      if (createdUsers[email]) {
        const userEntry = createdUsers[email];
        
        if (userEntry.password !== password) {
          setIsLoading(false);
          return false;
        }
        
        if (!userEntry.user.isActive) {
          setIsLoading(false);
          return false;
        }
        
        setUser(userEntry.user);
        localStorage.setItem('user', JSON.stringify(userEntry.user));
        
        setIsLoading(false);
        return true;
      }
      
      // Define mockUsers outside to ensure it's accessible
      const mockUsers: Record<string, { user: AuthUser; password: string }> = {
        'admin@hospital.com': {
          user: {
            id: '1',
            email: 'admin@hospital.com',
            role: UserRole.ADMIN,
            firstName: 'Hospital',
            lastName: 'Admin',
            phone: '+1234567890',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'admin123'
        },
        'superadmin@hospital.com': {
          user: {
            id: '2',
            email: 'superadmin@hospital.com',
            role: UserRole.SUPER_ADMIN,
            firstName: 'Super',
            lastName: 'Administrator',
            phone: '+1234567891',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'superadmin123'
        },
        'patient@hospital.com': {
          user: {
            id: '3',
            email: 'patient@hospital.com',
            role: UserRole.PATIENT,
            firstName: 'Jane',
            lastName: 'Doe',
            phone: '+1234567892',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Lab Technician Login
        'lab@hospital.com': {
          user: {
            id: 'LAB001',
            email: 'lab@hospital.com',
            role: UserRole.LAB_TECHNICIAN,
            firstName: 'Dr. Alex',
            lastName: 'Thompson',
            phone: '+1234567893',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Pharmacist Login
        'pharmacy@hospital.com': {
          user: {
            id: 'PHARM001',
            email: 'pharmacy@hospital.com',
            role: UserRole.PHARMACIST,
            firstName: 'Dr. Maria',
            lastName: 'Garcia',
            phone: '+1234567894',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Nurse Login
        'nurse@hospital.com': {
          user: {
            id: 'NURSE001',
            email: 'nurse@hospital.com',
            role: UserRole.NURSE,
            firstName: 'Sarah',
            lastName: 'Williams',
            phone: '+1234567895',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Receptionist Login
        'reception@hospital.com': {
          user: {
            id: 'REC001',
            email: 'reception@hospital.com',
            role: UserRole.RECEPTIONIST,
            firstName: 'John',
            lastName: 'Brown',
            phone: '+1234567896',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Radiologist Login
        'radiology@hospital.com': {
          user: {
            id: 'RAD001',
            email: 'radiology@hospital.com',
            role: UserRole.RADIOLOGIST,
            firstName: 'Dr. Robert',
            lastName: 'Davis',
            phone: '+1234567897',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        },
        // Accountant Login
        'accounting@hospital.com': {
          user: {
            id: 'ACC001',
            email: 'accounting@hospital.com',
            role: UserRole.ACCOUNTANT,
            firstName: 'Lisa',
            lastName: 'Miller',
            phone: '+1234567898',
            isActive: true,
            createdAt: new Date().toISOString()
          },
          password: 'password123'
        }
      };

      // Validate credentials with proper password checking
      console.log('AuthContext - Looking up user in mockUsers...');
      console.log('AuthContext - Email being looked up:', JSON.stringify(email));
      console.log('AuthContext - All available keys in mockUsers:', Object.keys(mockUsers));
      console.log('AuthContext - Direct lookup test:', mockUsers['admin@hospital.com']);
      console.log('AuthContext - Direct lookup test 2:', mockUsers['superadmin@hospital.com']);
      
      const userData = mockUsers[email];
      console.log('AuthContext - Lookup result for', email, ':', userData ? 'FOUND' : 'NOT FOUND');
      
      if (!userData) {
        console.error('AuthContext - User not found:', email);
        console.log('AuthContext - Available users:', Object.keys(mockUsers));
        console.log('AuthContext - Email comparison:', {
          input: email,
          inputType: typeof email,
          inputLength: email.length,
          available: Object.keys(mockUsers),
          availableTypes: Object.keys(mockUsers).map(k => typeof k),
          match: Object.keys(mockUsers).includes(email),
          strictMatch: Object.keys(mockUsers).some(k => k === email),
          includesCheck: Object.keys(mockUsers).indexOf(email)
        });
        setIsLoading(false);
        return false; // User not found
      }
      
      console.log('AuthContext - User found, checking password...');
      console.log('AuthContext - Password check for:', email);
      console.log('AuthContext - Expected password:', JSON.stringify(userData.password), 'Length:', userData.password.length);
      console.log('AuthContext - Received password:', JSON.stringify(password), 'Length:', password.length);
      console.log('AuthContext - Password match:', userData.password === password);
      
      // Detailed character comparison for admin users
      if (email === 'admin@hospital.com' || email === 'superadmin@hospital.com') {
        console.log('AuthContext - ADMIN USER - Detailed comparison:');
        console.log('Expected password string:', JSON.stringify(userData.password));
        console.log('Received password string:', JSON.stringify(password));
        console.log('Expected chars:', userData.password.split('').map((c, i) => `${i}:${c}(${c.charCodeAt(0)})`).join(' '));
        console.log('Received chars:', password.split('').map((c, i) => `${i}:${c}(${c.charCodeAt(0)})`).join(' '));
        console.log('Are they equal?', userData.password === password);
        console.log('String comparison result:', userData.password.localeCompare(password));
        console.log('Direct test - admin123 === password?', 'admin123' === password);
        console.log('Direct test - superadmin123 === password?', 'superadmin123' === password);
      }
      
      // For admin users, also try direct string comparison
      if ((email === 'admin@hospital.com' && password === 'admin123') || 
          (email === 'superadmin@hospital.com' && password === 'superadmin123')) {
        console.log('AuthContext - Admin password matches via direct comparison');
      }
      
      if (userData.password !== password) {
        console.error('AuthContext - Invalid password for:', email);
        console.log('AuthContext - Expected password (JSON):', JSON.stringify(userData.password));
        console.log('AuthContext - Received password (JSON):', JSON.stringify(password));
        console.log('AuthContext - Expected password (quoted):', `"${userData.password}"`);
        console.log('AuthContext - Received password (quoted):', `"${password}"`);
        console.log('AuthContext - Password match:', userData.password === password);
        setIsLoading(false);
        return false; // Invalid password
      }
      
      if (!userData.user.isActive) {
        console.error('AuthContext - Account inactive:', email);
        setIsLoading(false);
        return false; // Account is inactive
      }
      
      // Valid credentials - set user and save to localStorage
      console.log('AuthContext - Login successful:', userData.user.email, 'Role:', userData.user.role);
      console.log('AuthContext - Role enum values:', {
        ADMIN: UserRole.ADMIN,
        SUPER_ADMIN: UserRole.SUPER_ADMIN,
        userRole: userData.user.role,
        roleMatch: userData.user.role === UserRole.ADMIN || userData.user.role === UserRole.SUPER_ADMIN
      });
      
      try {
        setUser(userData.user);
        const savedUser = JSON.stringify(userData.user);
        localStorage.setItem('user', savedUser);
        console.log('AuthContext - User saved to state and localStorage');
        console.log('AuthContext - Saved user data:', savedUser);
        
        // Verify what was saved
        const verifySaved = localStorage.getItem('user');
        if (verifySaved) {
          const parsed = JSON.parse(verifySaved);
          console.log('AuthContext - Verified saved user role:', parsed.role);
          console.log('AuthContext - Role matches ADMIN?', parsed.role === UserRole.ADMIN);
          console.log('AuthContext - Role matches SUPER_ADMIN?', parsed.role === UserRole.SUPER_ADMIN);
        }
      } catch (saveError) {
        console.error('AuthContext - Error saving user:', saveError);
        setIsLoading(false);
        return false;
      }
      
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('AuthContext - Login exception:', error);
      if (error instanceof Error) {
        console.error('AuthContext - Error message:', error.message);
        console.error('AuthContext - Error stack:', error.stack);
      }
      setIsLoading(false);
      return false;
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: AuthUser = {
        id: Date.now().toString(),
        email: credentials.email,
        role: UserRole.PATIENT,
        firstName: credentials.firstName,
        lastName: credentials.lastName,
        phone: credentials.phone,
        isActive: true,
        createdAt: new Date().toISOString()
      };

      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      setIsLoading(false);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      setIsLoading(false);
      return false;
    }
  };

  // Generate a secure random password
  const generatePassword = (): string => {
    const length = 12;
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    // Ensure at least one of each type
    password += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
    password += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)];
    password += '0123456789'[Math.floor(Math.random() * 10)];
    password += '!@#$%^&*'[Math.floor(Math.random() * 8)];
    // Fill the rest
    for (let i = password.length; i < length; i++) {
      password += charset[Math.floor(Math.random() * charset.length)];
    }
    // Shuffle
    return password.split('').sort(() => Math.random() - 0.5).join('');
  };

  // Generate a unique ID based on role
  const generateUserId = (role: UserRole | string, index: number): string => {
    // Check if it's a custom role
    if (typeof role === 'string' && !Object.values(UserRole).includes(role as UserRole)) {
      // Custom role - use first 3 uppercase letters of role code
      const prefix = role.toUpperCase().substring(0, 3).padEnd(3, 'X');
      return `${prefix}${String(index).padStart(3, '0')}`;
    }
    
    const prefixes: Record<UserRole, string> = {
      [UserRole.ADMIN]: 'ADM',
      [UserRole.SUPER_ADMIN]: 'SUP',
      [UserRole.DOCTOR]: 'DOC',
      [UserRole.NURSE]: 'NUR',
      [UserRole.RECEPTIONIST]: 'REC',
      [UserRole.LAB_TECHNICIAN]: 'LAB',
      [UserRole.PHARMACIST]: 'PHARM',
      [UserRole.ACCOUNTANT]: 'ACC',
      [UserRole.HR_MANAGER]: 'HR',
      [UserRole.RADIOLOGIST]: 'RAD',
      [UserRole.PATIENT]: 'PAT'
    };
    const prefix = prefixes[role as UserRole] || 'USR';
    return `${prefix}${String(index).padStart(3, '0')}`;
  };

  const addUser = async (userData: NewUserData): Promise<CreatedUser | null> => {
    try {
      // Check if email already exists
      const existingUsers = JSON.parse(localStorage.getItem('createdUsers') || '{}');
      if (existingUsers[userData.email]) {
        throw new Error('User with this email already exists');
      }

      // Get current user count for ID generation
      const userCount = Object.keys(existingUsers).length;
      const userId = generateUserId(userData.role, userCount + 1);
      const password = generatePassword();

      // Create user object - allow custom role codes as strings
      const newUser: AuthUser = {
        id: userId,
        email: userData.email,
        role: userData.role as any, // Allow custom role codes
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        isActive: true,
        createdAt: new Date().toISOString()
      };

      // If it's a doctor, add to mockDoctors
      if (userData.role === UserRole.DOCTOR && userData.specialization) {
        const newDoctor: Doctor = {
          id: userId,
          email: userData.email,
          password: password,
          firstName: userData.firstName,
          lastName: userData.lastName,
          phone: userData.phone,
          specialization: userData.specialization,
          department: userData.department || 'General',
          licenseNumber: `MD${Math.floor(Math.random() * 1000000)}`,
          experience: 0,
          consultationFee: 150,
          isActive: true,
          workingHours: {
            start: '09:00',
            end: '17:00',
            days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
          },
          emergencyContact: {
            name: 'Emergency Contact',
            phone: userData.phone,
            relationship: 'Other'
          },
          qualifications: [],
          certifications: [],
          createdAt: new Date().toISOString()
        };

        // Store doctor in localStorage
        const doctors = JSON.parse(localStorage.getItem('createdDoctors') || '{}');
        doctors[userData.email] = newDoctor;
        localStorage.setItem('createdDoctors', JSON.stringify(doctors));
      } else {
        // Add to mockUsers structure
        const userEntry = {
          user: newUser,
          password: password
        };

        // Store in localStorage
        existingUsers[userData.email] = userEntry;
        localStorage.setItem('createdUsers', JSON.stringify(existingUsers));
      }

      return {
        id: userId,
        email: userData.email,
        password: password,
        user: newUser
      };
    } catch (error) {
      console.error('Error adding user:', error);
      return null;
    }
  };

  const logout = () => {
    setUser(null);
    setDoctor(null);
    setDoctorSession(null);
    localStorage.removeItem('user');
    localStorage.removeItem('doctor');
    localStorage.removeItem('doctorSession');
  };

  const getDoctorSpecialization = (): DoctorSpecialization | null => {
    return doctor?.specialization || null;
  };

  const getDoctorDepartment = (): string | null => {
    return doctor?.department || null;
  };

  const getDoctorPermissions = (): string[] => {
    return doctorSession?.permissions || [];
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    
    // For doctors, check specialization-based permissions
    if (user.role === UserRole.DOCTOR && doctorSession) {
      return doctorSession.permissions.includes(permission);
    }
    
    // For other roles, use standard permissions
    const rolePermissions: Partial<Record<UserRole, string[]>> = {
      [UserRole.ADMIN]: [
        'view_dashboard', 'manage_users', 'manage_doctors', 'manage_patients',
        'view_appointments', 'manage_appointments', 'view_billing', 'manage_billing',
        'view_reports', 'manage_settings', 'emergency_access'
      ],
      [UserRole.SUPER_ADMIN]: [
        'view_dashboard', 'manage_users', 'manage_doctors', 'manage_patients',
        'view_appointments', 'manage_appointments', 'view_billing', 'manage_billing',
        'view_reports', 'manage_settings', 'emergency_access', 'system_admin'
      ],
      [UserRole.DOCTOR]: [
        'view_dashboard', 'view_patients', 'view_appointments', 'manage_appointments',
        'view_medical_records', 'manage_medical_records', 'prescribe_medications',
        'view_lab_results', 'emergency_access'
      ],
      [UserRole.PATIENT]: [
        'view_dashboard', 'view_appointments', 'book_appointments', 'view_medical_records',
        'view_prescriptions', 'view_lab_results', 'emergency_access'
      ],
      [UserRole.NURSE]: [
        'view_dashboard', 'view_patients', 'view_appointments', 'manage_vital_signs',
        'view_medical_records', 'emergency_access'
      ],
      [UserRole.RECEPTIONIST]: [
        'view_dashboard', 'manage_appointments', 'register_patients', 'view_patients',
        'emergency_access'
      ],
      [UserRole.PHARMACIST]: [
        'view_dashboard', 'view_prescriptions', 'manage_medications', 'emergency_access'
      ],
      [UserRole.LAB_TECHNICIAN]: [
        'view_dashboard', 'view_lab_orders', 'manage_lab_tests', 'emergency_access'
      ],
      [UserRole.RADIOLOGIST]: [
        'view_dashboard', 'view_imaging_orders', 'manage_radiology', 'emergency_access'
      ],
      [UserRole.ACCOUNTANT]: [
        'view_dashboard', 'view_billing', 'manage_finances', 'emergency_access'
      ],
      [UserRole.HR_MANAGER]: [
        'view_dashboard', 'manage_users', 'manage_employees', 'emergency_access'
      ]
    };

    return rolePermissions[user.role]?.includes(permission) || false;
  };

  const isRole = (role: UserRole): boolean => {
    return user?.role === role;
  };

  const value: AuthContextType = {
    user,
    doctor,
    doctorSession,
    login,
    register,
    addUser,
    logout,
    isLoading,
    isDoctor: user?.role === UserRole.DOCTOR,
    isAdmin: user?.role === UserRole.ADMIN,
    isPatient: user?.role === UserRole.PATIENT,
    getDoctorSpecialization,
    getDoctorDepartment,
    getDoctorPermissions,
    hasPermission,
    isRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};