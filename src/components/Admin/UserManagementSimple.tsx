import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Users, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Shield,
  UserCheck, 
  UserX,
  Mail,
  Phone,
  Calendar,
  Filter,
  Copy,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { UserRole } from '@/entities';
import { DoctorSpecialization } from '@/entities/Doctor';
import { getAllAvailableRoles } from '@/components/Admin/RoleManagement';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  department?: string;
  lastLoginAt?: Date;
  createdAt: Date;
}

export default function UserManagementSimple() {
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
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      firstName: 'Dr. John',
      lastName: 'Doe',
      email: 'john.doe@hospital.com',
      phone: '+1-555-0123',
      role: UserRole.DOCTOR,
      isActive: true,
      department: 'Cardiology',
      lastLoginAt: new Date('2024-01-15T08:30:00'),
      createdAt: new Date('2020-03-15')
    },
    {
      id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@hospital.com',
      phone: '+1-555-0125',
      role: UserRole.NURSE,
      isActive: true,
      department: 'Emergency',
      lastLoginAt: new Date('2024-01-15T06:00:00'),
      createdAt: new Date('2021-06-01')
    },
    {
      id: '3',
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@hospital.com',
      phone: '+1-555-0127',
      role: UserRole.RECEPTIONIST,
      isActive: false,
      department: 'Front Desk',
      lastLoginAt: new Date('2024-01-10T09:15:00'),
      createdAt: new Date('2022-01-10')
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isCredentialsDialogOpen, setIsCredentialsDialogOpen] = useState(false);
  const [createdCredentials, setCreatedCredentials] = useState<{ id: string; email: string; password: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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

  // Load users from localStorage on mount
  useEffect(() => {
    const loadUsers = () => {
      const createdUsers = JSON.parse(localStorage.getItem('createdUsers') || '{}');
      const createdDoctors = JSON.parse(localStorage.getItem('createdDoctors') || '{}');
      
      const loadedUsers: User[] = [];
      
      // Load regular users
      Object.values(createdUsers).forEach((entry: any) => {
        loadedUsers.push({
          id: entry.user.id,
          firstName: entry.user.firstName,
          lastName: entry.user.lastName,
          email: entry.user.email,
          phone: entry.user.phone,
          role: entry.user.role,
          isActive: entry.user.isActive,
          department: '',
          createdAt: new Date(entry.user.createdAt)
        });
      });
      
      // Load doctors
      Object.values(createdDoctors).forEach((doctor: any) => {
        loadedUsers.push({
          id: doctor.id,
          firstName: doctor.firstName,
          lastName: doctor.lastName,
          email: doctor.email,
          phone: doctor.phone,
          role: UserRole.DOCTOR,
          isActive: doctor.isActive,
          department: doctor.department,
          createdAt: new Date(doctor.createdAt)
        });
      });
      
      if (loadedUsers.length > 0) {
        setUsers(prev => {
          const existingEmails = new Set(prev.map(u => u.email));
          const newUsers = loadedUsers.filter(u => !existingEmails.has(u.email));
          return [...prev, ...newUsers];
        });
      }
    };
    
    loadUsers();
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && user.isActive) ||
                         (statusFilter === 'inactive' && !user.isActive);
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
      case UserRole.SUPER_ADMIN:
        return 'bg-red-100 text-red-800 border-red-200';
      case UserRole.DOCTOR:
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case UserRole.NURSE:
        return 'bg-green-100 text-green-800 border-green-200';
      case UserRole.RECEPTIONIST:
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case UserRole.LAB_TECHNICIAN:
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case UserRole.PHARMACIST:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case UserRole.ACCOUNTANT:
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case UserRole.HR_MANAGER:
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case UserRole.RADIOLOGIST:
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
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
      // Validate form
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.role) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }

      // Check if email already exists
      if (users.some(u => u.email === formData.email)) {
        toast({
          title: "Error",
          description: "User with this email already exists",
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
        // Add to users list
        const newUser: User = {
          id: result.id,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          role: formData.role as UserRole,
          isActive: true,
          department: formData.department || undefined,
          createdAt: new Date()
        };
        
        setUsers(prev => [...prev, newUser]);
        setCreatedCredentials({
          id: result.id,
          email: result.email,
          password: result.password
        });
        
        // Reset form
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

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: `${label} copied to clipboard`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600 mt-1">Manage hospital staff and user accounts</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add User</span>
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
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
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
                        onClick={() => copyToClipboard(createdCredentials.id, 'User ID')}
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
                        onClick={() => copyToClipboard(createdCredentials.email, 'Email')}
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
                        onClick={() => copyToClipboard(createdCredentials.password, 'Password')}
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

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Total Users</p>
                <p className="text-3xl font-bold text-blue-900">{users.length}</p>
                <p className="text-xs text-blue-600 mt-1">Active staff members</p>
              </div>
              <div className="p-3 rounded-full bg-blue-200">
                <Users className="h-6 w-6 text-blue-700" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Active Users</p>
                <p className="text-3xl font-bold text-green-900">{users.filter(u => u.isActive).length}</p>
                <p className="text-xs text-green-600 mt-1">Currently active</p>
              </div>
              <div className="p-3 rounded-full bg-green-200">
                <UserCheck className="h-6 w-6 text-green-700" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">Departments</p>
                <p className="text-3xl font-bold text-purple-900">{new Set(users.map(u => u.department).filter(Boolean)).size}</p>
                <p className="text-xs text-purple-600 mt-1">Different departments</p>
              </div>
              <div className="p-3 rounded-full bg-purple-200">
                <Shield className="h-6 w-6 text-purple-700" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Doctors</p>
                <p className="text-3xl font-bold text-orange-900">{users.filter(u => u.role === UserRole.DOCTOR).length}</p>
                <p className="text-xs text-orange-600 mt-1">Medical professionals</p>
              </div>
              <div className="p-3 rounded-full bg-orange-200">
                <Shield className="h-6 w-6 text-orange-700" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {Object.values(UserRole).map(role => (
                    <SelectItem key={role} value={role}>
                      {getRoleDisplayName(role)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Users ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">
                    {user.firstName} {user.lastName}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{user.email}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{user.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleBadgeColor(user.role)}>
                      {getRoleDisplayName(user.role)}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.department || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={user.isActive ? 'default' : 'secondary'}>
                      {user.isActive ? (
                        <><UserCheck className="h-3 w-3 mr-1" /> Active</>
                      ) : (
                        <><UserX className="h-3 w-3 mr-1" /> Inactive</>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.lastLoginAt ? (
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{user.lastLoginAt.toLocaleDateString()}</span>
                      </div>
                    ) : (
                      'Never'
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
