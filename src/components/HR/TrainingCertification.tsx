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
import { Progress } from '@/components/ui/progress';
import { Search, Download, GraduationCap, Award, AlertTriangle, CheckCircle2, Clock, Plus, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { TrainingRecord, TrainingType, TrainingStatus, Certification, CertificationStatus } from '@/entities/HR';

export default function TrainingCertification() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  // Mock data
  const [trainingRecords] = useState<TrainingRecord[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Cardiology',
      trainingTitle: 'Advanced Cardiac Life Support (ACLS)',
      trainingType: TrainingType.CERTIFICATION,
      provider: 'American Heart Association',
      startDate: '2024-01-15',
      endDate: '2024-01-17',
      duration: 16,
      status: TrainingStatus.COMPLETED,
      completionDate: '2024-01-17',
      score: 95,
      certificateIssued: true,
      certificateNumber: 'ACLS-2024-001',
      cost: 500,
      location: 'Training Center',
      instructor: 'Dr. Jane Doe'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      department: 'Emergency',
      trainingTitle: 'Emergency Response Training',
      trainingType: TrainingType.SAFETY,
      provider: 'Hospital Training Department',
      startDate: '2024-02-01',
      endDate: '2024-02-01',
      duration: 8,
      status: TrainingStatus.IN_PROGRESS,
      cost: 0,
      location: 'Hospital Auditorium'
    }
  ]);

  const [certifications] = useState<Certification[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Cardiology',
      certificationName: 'Board Certified Cardiologist',
      issuingOrganization: 'American Board of Cardiology',
      issueDate: '2020-01-15',
      expiryDate: '2025-01-15',
      certificateNumber: 'ABC-2020-001',
      status: CertificationStatus.ACTIVE,
      renewalRequired: true,
      renewalDate: '2025-01-15',
      cost: 1000
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      department: 'Emergency',
      certificationName: 'Registered Nurse License',
      issuingOrganization: 'State Nursing Board',
      issueDate: '2019-06-01',
      expiryDate: '2024-06-01',
      certificateNumber: 'RN-2019-002',
      status: CertificationStatus.EXPIRING_SOON,
      renewalRequired: true,
      renewalDate: '2024-06-01',
      cost: 200
    },
    {
      id: '3',
      employeeId: 'EMP003',
      employeeName: 'Dr. Michael Brown',
      department: 'Surgery',
      certificationName: 'Advanced Trauma Life Support',
      issuingOrganization: 'American College of Surgeons',
      issueDate: '2018-03-10',
      expiryDate: '2023-03-10',
      certificateNumber: 'ATLS-2018-003',
      status: CertificationStatus.EXPIRED,
      renewalRequired: true,
      renewalDate: '2024-03-10',
      cost: 600
    }
  ]);

  const getTrainingStatusBadge = (status: TrainingStatus) => {
    const variants: Record<TrainingStatus, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      [TrainingStatus.SCHEDULED]: { variant: 'outline', icon: Clock },
      [TrainingStatus.IN_PROGRESS]: { variant: 'secondary', icon: Clock },
      [TrainingStatus.COMPLETED]: { variant: 'default', icon: CheckCircle2 },
      [TrainingStatus.CANCELLED]: { variant: 'destructive', icon: AlertTriangle },
      [TrainingStatus.FAILED]: { variant: 'destructive', icon: AlertTriangle }
    };
    const config = variants[status];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getCertificationStatusBadge = (status: CertificationStatus) => {
    const variants: Record<CertificationStatus, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      [CertificationStatus.ACTIVE]: { variant: 'default', icon: CheckCircle2 },
      [CertificationStatus.EXPIRED]: { variant: 'destructive', icon: AlertTriangle },
      [CertificationStatus.EXPIRING_SOON]: { variant: 'outline', icon: AlertTriangle },
      [CertificationStatus.RENEWED]: { variant: 'default', icon: CheckCircle2 },
      [CertificationStatus.REVOKED]: { variant: 'destructive', icon: AlertTriangle }
    };
    const config = variants[status];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredTrainings = trainingRecords.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.trainingTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesType = typeFilter === 'all' || record.trainingType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const filteredCertifications = certifications.filter(cert => {
    const matchesSearch = cert.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.certificationName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const expiringSoon = certifications.filter(cert => {
    const daysUntil = getDaysUntilExpiry(cert.expiryDate);
    return daysUntil > 0 && daysUntil <= 90;
  });

  const expired = certifications.filter(cert => cert.status === CertificationStatus.EXPIRED);

  const summary = {
    totalTrainings: trainingRecords.length,
    completed: trainingRecords.filter(t => t.status === TrainingStatus.COMPLETED).length,
    inProgress: trainingRecords.filter(t => t.status === TrainingStatus.IN_PROGRESS).length,
    totalCertifications: certifications.length,
    expiringSoon: expiringSoon.length,
    expired: expired.length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Training & Certification</h1>
        <p className="text-muted-foreground">Staff training records, certification expiry alerts, and tracking</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Trainings</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalTrainings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summary.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.inProgress}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certifications</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalCertifications}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.expiringSoon}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{summary.expired}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trainings" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trainings">Training Records</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="expiring">Expiring Soon</TabsTrigger>
        </TabsList>

        <TabsContent value="trainings" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Training Records</CardTitle>
                  <CardDescription>Track employee training and development</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Training
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search training or employee..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value={TrainingStatus.SCHEDULED}>Scheduled</SelectItem>
                    <SelectItem value={TrainingStatus.IN_PROGRESS}>In Progress</SelectItem>
                    <SelectItem value={TrainingStatus.COMPLETED}>Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {Object.values(TrainingType).map(type => (
                      <SelectItem key={type} value={type}>{type.replace('_', ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Training</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTrainings.map((training) => (
                    <TableRow key={training.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{training.employeeName}</div>
                          <div className="text-sm text-muted-foreground">{training.department}</div>
                        </div>
                      </TableCell>
                      <TableCell>{training.trainingTitle}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{training.trainingType.replace('_', ' ')}</Badge>
                      </TableCell>
                      <TableCell>{training.provider}</TableCell>
                      <TableCell>{training.duration} hours</TableCell>
                      <TableCell>{getTrainingStatusBadge(training.status)}</TableCell>
                      <TableCell>
                        {training.score ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{training.score}%</span>
                            {training.score >= 80 && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Certifications</CardTitle>
              <CardDescription>Track employee certifications and licenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search certification or employee..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Certification</TableHead>
                    <TableHead>Issuing Organization</TableHead>
                    <TableHead>Issue Date</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Days Until Expiry</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCertifications.map((cert) => {
                    const daysUntil = getDaysUntilExpiry(cert.expiryDate);
                    return (
                      <TableRow key={cert.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{cert.employeeName}</div>
                            <div className="text-sm text-muted-foreground">{cert.department}</div>
                          </div>
                        </TableCell>
                        <TableCell>{cert.certificationName}</TableCell>
                        <TableCell>{cert.issuingOrganization}</TableCell>
                        <TableCell>{format(new Date(cert.issueDate), 'MMM dd, yyyy')}</TableCell>
                        <TableCell>{format(new Date(cert.expiryDate), 'MMM dd, yyyy')}</TableCell>
                        <TableCell>
                          {daysUntil > 0 ? (
                            <span className={daysUntil <= 90 ? 'text-yellow-600 font-semibold' : ''}>
                              {daysUntil} days
                            </span>
                          ) : (
                            <span className="text-red-600 font-semibold">Expired</span>
                          )}
                        </TableCell>
                        <TableCell>{getCertificationStatusBadge(cert.status)}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">View</Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expiring" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Certifications Expiring Soon</CardTitle>
              <CardDescription>Certifications expiring within 90 days</CardDescription>
            </CardHeader>
            <CardContent>
              {expiringSoon.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Certification</TableHead>
                      <TableHead>Expiry Date</TableHead>
                      <TableHead>Days Remaining</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expiringSoon.map((cert) => {
                      const daysUntil = getDaysUntilExpiry(cert.expiryDate);
                      return (
                        <TableRow key={cert.id}>
                          <TableCell>{cert.employeeName}</TableCell>
                          <TableCell>{cert.certificationName}</TableCell>
                          <TableCell>{format(new Date(cert.expiryDate), 'MMM dd, yyyy')}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-yellow-600">
                              {daysUntil} days
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">Send Reminder</Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground">No certifications expiring soon.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


