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
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Search, Download, CheckCircle2, XCircle, Clock, FileText, Plus, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { LeaveRequest, LeaveType, LeaveStatus, LeaveBalance } from '@/entities/HR';

export default function LeaveManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
  const [isNewLeaveDialogOpen, setIsNewLeaveDialogOpen] = useState(false);

  // Mock data
  const [leaveRequests] = useState<LeaveRequest[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Cardiology',
      leaveType: LeaveType.ANNUAL,
      startDate: '2024-02-01',
      endDate: '2024-02-05',
      totalDays: 5,
      reason: 'Family vacation',
      status: LeaveStatus.PENDING,
      appliedDate: '2024-01-15',
      coverage: 'Dr. Michael Brown'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      department: 'Emergency',
      leaveType: LeaveType.SICK,
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      totalDays: 3,
      reason: 'Medical treatment',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-01-18',
      approvedBy: 'HR Manager',
      approvedDate: '2024-01-19'
    },
    {
      id: '3',
      employeeId: 'EMP003',
      employeeName: 'Dr. Michael Brown',
      department: 'Surgery',
      leaveType: LeaveType.MATERNITY,
      startDate: '2024-03-01',
      endDate: '2024-06-01',
      totalDays: 90,
      reason: 'Maternity leave',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-01-10',
      approvedBy: 'HR Manager',
      approvedDate: '2024-01-12'
    }
  ]);

  const [leaveBalances] = useState<LeaveBalance[]>([
    {
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      leaveType: LeaveType.ANNUAL,
      totalAllocated: 25,
      used: 5,
      pending: 5,
      available: 15
    },
    {
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      leaveType: LeaveType.SICK,
      totalAllocated: 15,
      used: 2,
      pending: 0,
      available: 13
    },
    {
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      leaveType: LeaveType.ANNUAL,
      totalAllocated: 20,
      used: 3,
      pending: 0,
      available: 17
    }
  ]);

  const getStatusBadge = (status: LeaveStatus) => {
    const variants: Record<LeaveStatus, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      [LeaveStatus.PENDING]: { variant: 'outline', icon: Clock },
      [LeaveStatus.APPROVED]: { variant: 'default', icon: CheckCircle2 },
      [LeaveStatus.REJECTED]: { variant: 'destructive', icon: XCircle },
      [LeaveStatus.CANCELLED]: { variant: 'secondary', icon: XCircle },
      [LeaveStatus.TAKEN]: { variant: 'default', icon: CheckCircle2 }
    };
    const config = variants[status];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const getLeaveTypeBadge = (type: LeaveType) => {
    return <Badge variant="secondary">{type.replace('_', ' ')}</Badge>;
  };

  const filteredRequests = leaveRequests.filter(request => {
    const matchesSearch = request.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesType = typeFilter === 'all' || request.leaveType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const summary = {
    pending: leaveRequests.filter(r => r.status === LeaveStatus.PENDING).length,
    approved: leaveRequests.filter(r => r.status === LeaveStatus.APPROVED).length,
    rejected: leaveRequests.filter(r => r.status === LeaveStatus.REJECTED).length,
    totalRequests: leaveRequests.length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leave Management</h1>
          <p className="text-muted-foreground">Manage leave requests, approvals, and balance tracking</p>
        </div>
        <Dialog open={isNewLeaveDialogOpen} onOpenChange={setIsNewLeaveDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Leave Request
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Leave Request</DialogTitle>
              <DialogDescription>Submit a new leave request</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Leave Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select leave type" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(LeaveType).map(type => (
                      <SelectItem key={type} value={type}>{type.replace('_', ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Date</Label>
                  <Input type="date" />
                </div>
                <div>
                  <Label>End Date</Label>
                  <Input type="date" />
                </div>
              </div>
              <div>
                <Label>Reason</Label>
                <Textarea placeholder="Enter reason for leave..." />
              </div>
              <Button className="w-full">Submit Request</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summary.approved}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{summary.rejected}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalRequests}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="requests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="requests">Leave Requests</TabsTrigger>
          <TabsTrigger value="balances">Leave Balances</TabsTrigger>
          <TabsTrigger value="policies">Leave Policies</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Leave Requests</CardTitle>
                  <CardDescription>Manage employee leave requests</CardDescription>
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
                      placeholder="Search employee..."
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
                    <SelectItem value={LeaveStatus.PENDING}>Pending</SelectItem>
                    <SelectItem value={LeaveStatus.APPROVED}>Approved</SelectItem>
                    <SelectItem value={LeaveStatus.REJECTED}>Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {Object.values(LeaveType).map(type => (
                      <SelectItem key={type} value={type}>{type.replace('_', ' ')}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Days</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{request.employeeName}</div>
                          <div className="text-sm text-muted-foreground">{request.department}</div>
                        </div>
                      </TableCell>
                      <TableCell>{getLeaveTypeBadge(request.leaveType)}</TableCell>
                      <TableCell>{format(new Date(request.startDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>{format(new Date(request.endDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>{request.totalDays} days</TableCell>
                      <TableCell>{getStatusBadge(request.status)}</TableCell>
                      <TableCell>{format(new Date(request.appliedDate), 'MMM dd, yyyy')}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedLeave(request)}>
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Leave Request Details</DialogTitle>
                              <DialogDescription>
                                {request.employeeName} - {request.leaveType.replace('_', ' ')}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Start Date</Label>
                                  <div>{format(new Date(request.startDate), 'MMM dd, yyyy')}</div>
                                </div>
                                <div>
                                  <Label>End Date</Label>
                                  <div>{format(new Date(request.endDate), 'MMM dd, yyyy')}</div>
                                </div>
                              </div>
                              <div>
                                <Label>Reason</Label>
                                <div className="mt-1">{request.reason}</div>
                              </div>
                              {request.coverage && (
                                <div>
                                  <Label>Coverage</Label>
                                  <div className="mt-1">{request.coverage}</div>
                                </div>
                              )}
                              {request.status === LeaveStatus.PENDING && (
                                <div className="flex gap-2">
                                  <Button className="flex-1" variant="default">
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Approve
                                  </Button>
                                  <Button className="flex-1" variant="destructive">
                                    <XCircle className="h-4 w-4 mr-2" />
                                    Reject
                                  </Button>
                                </div>
                              )}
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

        <TabsContent value="balances" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave Balances</CardTitle>
              <CardDescription>View employee leave balances</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Total Allocated</TableHead>
                    <TableHead>Used</TableHead>
                    <TableHead>Pending</TableHead>
                    <TableHead>Available</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaveBalances.map((balance, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{balance.employeeName}</TableCell>
                      <TableCell>{getLeaveTypeBadge(balance.leaveType)}</TableCell>
                      <TableCell>{balance.totalAllocated}</TableCell>
                      <TableCell>{balance.used}</TableCell>
                      <TableCell>{balance.pending}</TableCell>
                      <TableCell className="font-semibold">{balance.available}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="policies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave Policies</CardTitle>
              <CardDescription>Configure leave policies and rules</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Leave policies configuration coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


