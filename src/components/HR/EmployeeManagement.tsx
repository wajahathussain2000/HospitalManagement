'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Search, Download, Plus, Edit, Trash2, Mail, Phone, MapPin, Calendar, User, Building2, Briefcase, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { UserRole } from '@/entities';

// Extended Employee interface for display
interface EmployeeDisplay {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: string;
  address: string;
  department: string;
  position: string;
  role: UserRole;
  hireDate: Date;
  salary: number;
  status: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  bankDetails?: {
    bankName: string;
    accountNumber: string;
    routingNumber: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export default function EmployeeManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDisplay | null>(null);
  const [isNewEmployeeDialogOpen, setIsNewEmployeeDialogOpen] = useState(false);

  // Mock data
  const [employees] = useState<EmployeeDisplay[]>([
    {
      id: 'EMP001',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@hospital.com',
      phone: '+1-555-0101',
      dateOfBirth: new Date('1980-05-15'),
      gender: 'Male',
      address: '123 Main St, City, State 12345',
      department: 'Cardiology',
      position: 'Senior Cardiologist',
      role: UserRole.DOCTOR,
      hireDate: new Date('2015-03-01'),
      salary: 150000,
      status: 'Active',
      emergencyContact: {
        name: 'Jane Smith',
        relationship: 'Spouse',
        phone: '+1-555-0102'
      },
      bankDetails: {
        bankName: 'First National Bank',
        accountNumber: '****1234',
        routingNumber: '123456789'
      },
      createdAt: new Date('2015-03-01'),
      updatedAt: new Date('2024-01-15')
    },
    {
      id: 'EMP002',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@hospital.com',
      phone: '+1-555-0201',
      dateOfBirth: new Date('1990-08-22'),
      gender: 'Female',
      address: '456 Oak Ave, City, State 12345',
      department: 'Emergency',
      position: 'Registered Nurse',
      role: UserRole.NURSE,
      hireDate: new Date('2018-06-15'),
      salary: 75000,
      status: 'Active',
      emergencyContact: {
        name: 'Michael Johnson',
        relationship: 'Brother',
        phone: '+1-555-0202'
      },
      bankDetails: {
        bankName: 'City Bank',
        accountNumber: '****5678',
        routingNumber: '987654321'
      },
      createdAt: new Date('2018-06-15'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: 'EMP003',
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.brown@hospital.com',
      phone: '+1-555-0301',
      dateOfBirth: new Date('1975-11-30'),
      gender: 'Male',
      address: '789 Pine Rd, City, State 12345',
      department: 'Surgery',
      position: 'Chief Surgeon',
      role: UserRole.DOCTOR,
      hireDate: new Date('2010-01-10'),
      salary: 200000,
      status: 'Active',
      emergencyContact: {
        name: 'Emily Brown',
        relationship: 'Spouse',
        phone: '+1-555-0302'
      },
      bankDetails: {
        bankName: 'Regional Bank',
        accountNumber: '****9012',
        routingNumber: '456789123'
      },
      createdAt: new Date('2010-01-10'),
      updatedAt: new Date('2024-01-20')
    }
  ]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      'Active': 'default',
      'On Leave': 'secondary',
      'Terminated': 'destructive',
      'Suspended': 'outline'
    };
    return <Badge variant={variants[status] || 'secondary'}>{status}</Badge>;
  };

  const getRoleBadge = (role: UserRole) => {
    return <Badge variant="outline">{role.replace('_', ' ')}</Badge>;
  };

  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || employee.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || employee.status === statusFilter;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departments = Array.from(new Set(employees.map(e => e.department)));
  const summary = {
    total: employees.length,
    active: employees.filter(e => e.status === 'Active').length,
    onLeave: employees.filter(e => e.status === 'On Leave').length,
    departments: departments.length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Employee Management</h1>
          <p className="text-muted-foreground">Manage employee information, profiles, and records</p>
        </div>
        <Dialog open={isNewEmployeeDialogOpen} onOpenChange={setIsNewEmployeeDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Employee
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Employee</DialogTitle>
              <DialogDescription>Enter employee information</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input placeholder="John" />
                </div>
                <div>
                  <Label>Last Name</Label>
                  <Input placeholder="Doe" />
                </div>
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" placeholder="john.doe@hospital.com" />
              </div>
              <div>
                <Label>Phone</Label>
                <Input type="tel" placeholder="+1-555-0100" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map(dept => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Position</Label>
                  <Input placeholder="Position" />
                </div>
              </div>
              <div>
                <Label>Role</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(UserRole).map(role => (
                      <SelectItem key={role} value={role}>{role.replace('_', ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Hire Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>Salary</Label>
                  <Input type="number" placeholder="50000" />
                </div>
              </div>
              <Button className="w-full">Add Employee</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <Briefcase className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summary.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <Calendar className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.onLeave}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.departments}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Employees</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="on-leave">On Leave</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Employee Directory</CardTitle>
                  <CardDescription>View and manage all employees</CardDescription>
                </div>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Terminated">Terminated</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Hire Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.id}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{employee.firstName} {employee.lastName}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {employee.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{employee.department}</TableCell>
                      <TableCell>{employee.position}</TableCell>
                      <TableCell>{getRoleBadge(employee.role)}</TableCell>
                      <TableCell>{getStatusBadge(employee.status)}</TableCell>
                      <TableCell>{format(new Date(employee.hireDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedEmployee(employee)}>
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Employee Details</DialogTitle>
                              <DialogDescription>
                                {employee.firstName} {employee.lastName} - {employee.id}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Full Name</Label>
                                  <div className="mt-1">{employee.firstName} {employee.lastName}</div>
                                </div>
                                <div>
                                  <Label>Employee ID</Label>
                                  <div className="mt-1">{employee.id}</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    Email
                                  </Label>
                                  <div className="mt-1">{employee.email}</div>
                                </div>
                                <div>
                                  <Label className="flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    Phone
                                  </Label>
                                  <div className="mt-1">{employee.phone}</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Department</Label>
                                  <div className="mt-1">{employee.department}</div>
                                </div>
                                <div>
                                  <Label>Position</Label>
                                  <div className="mt-1">{employee.position}</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Role</Label>
                                  <div className="mt-1">{getRoleBadge(employee.role)}</div>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <div className="mt-1">{getStatusBadge(employee.status)}</div>
                                </div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Hire Date</Label>
                                  <div className="mt-1">{format(new Date(employee.hireDate), 'MMM dd, yyyy')}</div>
                                </div>
                                <div>
                                  <Label>Salary</Label>
                                  <div className="mt-1">${employee.salary.toLocaleString()}</div>
                                </div>
                              </div>
                              {employee.emergencyContact && (
                                <div>
                                  <Label>Emergency Contact</Label>
                                  <div className="mt-1">
                                    {employee.emergencyContact.name} ({employee.emergencyContact.relationship})
                                    <br />
                                    <span className="text-sm text-muted-foreground">{employee.emergencyContact.phone}</span>
                                  </div>
                                </div>
                              )}
                              <div className="flex gap-2">
                                <Button variant="outline" className="flex-1">
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                                <Button variant="outline" className="flex-1">
                                  <FileText className="h-4 w-4 mr-2" />
                                  View Documents
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Active Employees</CardTitle>
              <CardDescription>Employees currently active</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {employees.filter(e => e.status === 'Active').length} active employees
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="on-leave" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employees On Leave</CardTitle>
              <CardDescription>Employees currently on leave</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {employees.filter(e => e.status === 'On Leave').length} employees on leave
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

