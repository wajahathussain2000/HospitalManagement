'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { Copy, Eye, EyeOff, Plus, CheckCircle, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { UserRole } from '@/entities';
import { DoctorSpecialization } from '@/entities/Doctor';
import { getAllAvailableRoles } from '@/components/Admin/RoleManagement';

interface Credential {
  role: string;
  email: string;
  password: string;
  name: string;
  description: string;
}

export default function LoginCredentials() {
  const authContext = useAuth();
  const { toast } = useToast();
  
  // Check if addUser is available
  if (!authContext.addUser) {
    return (
      <div className="p-6">
        <p className="text-red-600">Error: User creation feature is not available.</p>
      </div>
    );
  }
  
  const { addUser } = authContext;
  const [showPasswords, setShowPasswords] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isCredentialsDialogOpen, setIsCredentialsDialogOpen] = useState(false);
  const [createdCredentials, setCreatedCredentials] = useState<{ id: string; email: string; password: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [credentials, setCredentials] = useState<Credential[]>([
    {
      role: 'Admin',
      email: 'admin@hospital.com',
      password: 'password123',
      name: 'Hospital Admin',
      description: 'Full system access and management'
    },
    {
      role: 'Doctor (Cardiology)',
      email: 'cardio@hospital.com',
      password: 'password123',
      name: 'Dr. Sarah Johnson',
      description: 'Cardiologist with specialized permissions'
    },
    {
      role: 'Doctor (Neurology)',
      email: 'neuro@hospital.com',
      password: 'password123',
      name: 'Dr. Michael Chen',
      description: 'Neurologist with specialized permissions'
    },
    {
      role: 'Doctor (Orthopedics)',
      email: 'ortho@hospital.com',
      password: 'password123',
      name: 'Dr. Emily Rodriguez',
      description: 'Orthopedic surgeon with specialized permissions'
    },
    {
      role: 'Doctor (Pediatrics)',
      email: 'pediatric@hospital.com',
      password: 'password123',
      name: 'Dr. David Wilson',
      description: 'Pediatrician with specialized permissions'
    },
    {
      role: 'Doctor (Emergency)',
      email: 'emergency@hospital.com',
      password: 'password123',
      name: 'Dr. Lisa Anderson',
      description: 'Emergency medicine physician'
    },
    {
      role: 'Lab Technician',
      email: 'lab@hospital.com',
      password: 'password123',
      name: 'Dr. Alex Thompson',
      description: 'Laboratory operations and testing'
    },
    {
      role: 'Pharmacist',
      email: 'pharmacy@hospital.com',
      password: 'password123',
      name: 'Dr. Maria Garcia',
      description: 'Pharmacy management and medication dispensing'
    },
    {
      role: 'Nurse',
      email: 'nurse@hospital.com',
      password: 'password123',
      name: 'Sarah Williams',
      description: 'Patient care and nursing operations'
    },
    {
      role: 'Receptionist',
      email: 'reception@hospital.com',
      password: 'password123',
      name: 'John Brown',
      description: 'Front desk and appointment management'
    },
    {
      role: 'Radiologist',
      email: 'radiology@hospital.com',
      password: 'password123',
      name: 'Dr. Robert Davis',
      description: 'Medical imaging and radiology'
    },
    {
      role: 'Accountant',
      email: 'accounting@hospital.com',
      password: 'password123',
      name: 'Lisa Miller',
      description: 'Financial management and billing'
    },
    {
      role: 'Patient',
      email: 'patient@hospital.com',
      password: 'password123',
      name: 'Jane Doe',
      description: 'Patient portal access'
    }
  ]);

  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: '' as UserRole | '',
    department: '',
    specialization: '' as DoctorSpecialization | ''
  });

  // Load created users from localStorage
  useEffect(() => {
    const loadCreatedUsers = () => {
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '{}');
      const createdDoctors = JSON.parse(localStorage.getItem('createdDoctors') || '{}');
      
      const newCredentials: Credential[] = [];
      
      // Load regular users
      Object.values(createdUsers).forEach((entry: any) => {
        const roleName = entry.user.role.split('_').map((word: string) => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        
        newCredentials.push({
          role: roleName,
          email: entry.user.email,
          password: entry.password,
          name: `${entry.user.firstName} ${entry.user.lastName}`,
          description: `${roleName} account`
        });
      });
      
      // Load doctors
      Object.values(createdDoctors).forEach((doctor: any) => {
        const specName = doctor.specialization.split('_').map((word: string) => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
        
        newCredentials.push({
          role: `Doctor (${specName})`,
          email: doctor.email,
          password: doctor.password,
          name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
          description: `${specName} specialist`
        });
      });
      
      if (newCredentials.length > 0) {
        setCredentials(prev => {
          const existingEmails = new Set(prev.map(c => c.email));
          const uniqueNew = newCredentials.filter(c => !existingEmails.has(c.email));
          return [...prev, ...uniqueNew];
        });
      }
    };
    
    loadCreatedUsers();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Copied to clipboard",
    });
  };

  const getRoleColor = (role: string) => {
    if (role.includes('Admin')) return 'bg-secondary text-red-800';
    if (role.includes('Doctor')) return 'bg-secondary text-blue-800';
    if (role.includes('Lab')) return 'bg-secondary text-green-800';
    if (role.includes('Pharmacy')) return 'bg-secondary text-purple-800';
    if (role.includes('Nurse')) return 'bg-secondary text-pink-800';
    if (role.includes('Reception')) return 'bg-secondary text-yellow-800';
    if (role.includes('Radiology')) return 'bg-secondary text-indigo-800';
    if (role.includes('Accountant')) return 'bg-secondary text-orange-800';
    if (role.includes('Patient')) return 'bg-gray-100 text-gray-800';
    return 'bg-gray-100 text-gray-800';
  };

  const getRoleDisplayName = (role: UserRole) => {
    return role.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.role) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      if (credentials.some(c => c.email === formData.email)) {
        toast({
          title: "Error",
          description: "User with this email already exists",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      if (!addUser) {
        toast({
          title: "Error",
          description: "User creation feature is not available",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      const result = await addUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        role: formData.role as UserRole,
        department: formData.department || undefined,
        specialization: formData.role === UserRole.DOCTOR && formData.specialization 
          ? formData.specialization as DoctorSpecialization 
          : undefined
      });

      if (result) {
        // Add to credentials list
        const roleName = getRoleDisplayName(result.user.role);
        const specName = result.user.role === UserRole.DOCTOR && formData.specialization
          ? formData.specialization.split('_').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')
          : '';
        
        const newCredential: Credential = {
          role: result.user.role === UserRole.DOCTOR ? `Doctor (${specName})` : roleName,
          email: result.email,
          password: result.password,
          name: result.user.role === UserRole.DOCTOR 
            ? `Dr. ${result.user.firstName} ${result.user.lastName}`
            : `${result.user.firstName} ${result.user.lastName}`,
          description: result.user.role === UserRole.DOCTOR 
            ? `${specName} specialist`
            : `${roleName} account`
        };
        
        setCredentials(prev => [...prev, newCredential]);
        setCreatedCredentials({
          id: result.id,
          email: result.email,
          password: result.password
        });
        
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          role: '' as UserRole | '',
          department: '',
          specialization: '' as DoctorSpecialization | ''
        });
        
        setIsCreateDialogOpen(false);
        setIsCredentialsDialogOpen(true);
        
        toast({
          title: "Success",
          description: "User created successfully!",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to create user. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyCredentialToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: `${label} copied to clipboard`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Login Credentials</h1>
          <p className="text-gray-600 mt-1">All available login credentials for testing the system</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                <span>Add New User</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New User</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input 
                      id="firstName" 
                      placeholder="Enter first name" 
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input 
                      id="lastName" 
                      placeholder="Enter last name" 
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter email address" 
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input 
                    id="phone" 
                    placeholder="Enter phone number" 
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="role">Role *</Label>
                    <Select 
                      value={formData.role} 
                      onValueChange={(value) => handleInputChange('role', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {getAllAvailableRoles()
                          .filter(role => role.value !== UserRole.ADMIN && role.value !== UserRole.SUPER_ADMIN)
                          .map(role => (
                          <SelectItem key={role.value} value={role.value}>
                            <span className="flex items-center gap-2">
                              {role.label}
                              {role.isCustom && <span className="text-xs text-gray-500">(Custom)</span>}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Input 
                      id="department" 
                      placeholder="Enter department" 
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                    />
                  </div>
                </div>
                {formData.role === UserRole.DOCTOR && (
                  <div>
                    <Label htmlFor="specialization">Specialization *</Label>
                    <Select 
                      value={formData.specialization} 
                      onValueChange={(value) => handleInputChange('specialization', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select specialization" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(DoctorSpecialization).map(spec => (
                          <SelectItem key={spec} value={spec}>
                            {spec.split('_').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1)
                            ).join(' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div className="flex justify-end space-x-2 pt-4">
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        phone: '',
                        role: '' as UserRole | '',
                        department: '',
                        specialization: '' as DoctorSpecialization | ''
                      });
                    }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create User'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
          <Button
            variant="outline"
            onClick={() => setShowPasswords(!showPasswords)}
            className="flex items-center"
          >
            {showPasswords ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showPasswords ? 'Hide Passwords' : 'Show Passwords'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {credentials.map((cred, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{cred.name}</CardTitle>
                <Badge className={getRoleColor(cred.role)}>
                  {cred.role}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <div className="flex items-center space-x-2 mt-1">
                  <code className="flex-1 bg-gray-100 px-2 py-1 rounded text-sm">
                    {cred.email}
                  </code>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(cred.email)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Password</label>
                <div className="flex items-center space-x-2 mt-1">
                  <code className="flex-1 bg-gray-100 px-2 py-1 rounded text-sm">
                    {showPasswords ? cred.password : '•••••••••••'}
                  </code>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => copyToClipboard(cred.password)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">Description</label>
                <p className="text-sm text-gray-700 mt-1">{cred.description}</p>
              </div>

              <div className="pt-2 border-t">
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => copyToClipboard(`${cred.email}\n${cred.password}`)}
                  >
                    Copy Both
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-secondary border-border">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Quick Access</h3>
          <p className="text-blue-800 mb-4">
            Use these credentials to test different roles and their specific permissions:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong className="text-blue-900">Lab Management:</strong>
              <p className="text-blue-700">lab@hospital.com / password123</p>
            </div>
            <div>
              <strong className="text-blue-900">Pharmacy Management:</strong>
              <p className="text-blue-700">pharmacy@hospital.com / password123</p>
            </div>
            <div>
              <strong className="text-blue-900">Doctor Dashboard:</strong>
              <p className="text-blue-700">cardio@hospital.com / password123</p>
            </div>
            <div>
              <strong className="text-blue-900">Admin Panel:</strong>
              <p className="text-blue-700">admin@hospital.com / password123</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Credentials Display Dialog */}
      <Dialog open={isCredentialsDialogOpen} onOpenChange={setIsCredentialsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              User Created Successfully!
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="bg-secondary border border-border rounded-lg p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <p className="text-sm text-yellow-800">
                  Please save these credentials. They will not be shown again.
                </p>
              </div>
            </div>
            
            {createdCredentials && (
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium text-gray-700">User ID</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input 
                      value={createdCredentials.id} 
                      readOnly 
                      className="font-mono"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyCredentialToClipboard(createdCredentials.id, 'User ID')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-gray-700">Email</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input 
                      value={createdCredentials.email} 
                      readOnly 
                      className="font-mono"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyCredentialToClipboard(createdCredentials.email, 'Email')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium text-gray-700">Password</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input 
                      type="password"
                      value={createdCredentials.password} 
                      readOnly 
                      className="font-mono"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => copyCredentialToClipboard(createdCredentials.password, 'Password')}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex justify-end pt-2">
              <Button onClick={() => setIsCredentialsDialogOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
