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
import { DollarSign, Download, FileText, Search, CheckCircle2, Clock, XCircle, Calculator, Receipt } from 'lucide-react';
import { PayrollRecord, PayrollStatus, PaymentMethod } from '@/entities/HR';
import { format } from 'date-fns';

export default function PayrollProcessing() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedPayroll, setSelectedPayroll] = useState<PayrollRecord | null>(null);

  // Mock data
  const [payrollRecords] = useState<PayrollRecord[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Cardiology',
      designation: 'Senior Cardiologist',
      payPeriod: '2024-01',
      payDate: '2024-01-31',
      baseSalary: 15000,
      allowances: [
        { type: 'HOUSING' as any, amount: 2000, description: 'Housing allowance' },
        { type: 'TRANSPORT' as any, amount: 500, description: 'Transport allowance' },
        { type: 'MEDICAL' as any, amount: 1000, description: 'Medical allowance' }
      ],
      deductions: [
        { type: 'INCOME_TAX' as any, amount: 2000, description: 'Income tax' },
        { type: 'SOCIAL_SECURITY' as any, amount: 500, description: 'Social security' },
        { type: 'HEALTH_INSURANCE' as any, amount: 300, description: 'Health insurance' }
      ],
      overtimePay: 500,
      bonus: 1000,
      grossSalary: 20000,
      totalDeductions: 2800,
      netSalary: 17200,
      taxDetails: {
        taxableIncome: 18500,
        incomeTax: 2000,
        socialSecurityTax: 500,
        healthInsurance: 300,
        totalTax: 2800,
        taxSlab: '20%'
      },
      paymentMethod: PaymentMethod.BANK_TRANSFER,
      bankAccount: '****1234',
      status: PayrollStatus.PAID,
      payslipGenerated: true
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      department: 'Emergency',
      designation: 'Registered Nurse',
      payPeriod: '2024-01',
      payDate: '2024-01-31',
      baseSalary: 8000,
      allowances: [
        { type: 'HOUSING' as any, amount: 1000, description: 'Housing allowance' },
        { type: 'TRANSPORT' as any, amount: 300, description: 'Transport allowance' }
      ],
      deductions: [
        { type: 'INCOME_TAX' as any, amount: 800, description: 'Income tax' },
        { type: 'SOCIAL_SECURITY' as any, amount: 200, description: 'Social security' }
      ],
      overtimePay: 200,
      bonus: 0,
      grossSalary: 9500,
      totalDeductions: 1000,
      netSalary: 8500,
      taxDetails: {
        taxableIncome: 9300,
        incomeTax: 800,
        socialSecurityTax: 200,
        healthInsurance: 0,
        totalTax: 1000,
        taxSlab: '10%'
      },
      paymentMethod: PaymentMethod.BANK_TRANSFER,
      bankAccount: '****5678',
      status: PayrollStatus.PROCESSED,
      payslipGenerated: true
    }
  ]);

  const getStatusBadge = (status: PayrollStatus) => {
    const variants: Record<PayrollStatus, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      [PayrollStatus.DRAFT]: { variant: 'outline', icon: FileText },
      [PayrollStatus.PENDING_APPROVAL]: { variant: 'secondary', icon: Clock },
      [PayrollStatus.APPROVED]: { variant: 'default', icon: CheckCircle2 },
      [PayrollStatus.PROCESSED]: { variant: 'default', icon: CheckCircle2 },
      [PayrollStatus.PAID]: { variant: 'default', icon: CheckCircle2 },
      [PayrollStatus.CANCELLED]: { variant: 'destructive', icon: XCircle }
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

  const filteredRecords = payrollRecords.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const summary = {
    totalEmployees: 150,
    processed: 145,
    pending: 5,
    totalGrossSalary: 1500000,
    totalDeductions: 200000,
    totalNetSalary: 1300000
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Payroll Processing</h1>
        <p className="text-muted-foreground">Automated salary calculation, tax deductions, and payment processing</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalEmployees}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gross Salary</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${summary.totalGrossSalary.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Deductions</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${summary.totalDeductions.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Salary</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${summary.totalNetSalary.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current" className="space-y-4">
        <TabsList>
          <TabsTrigger value="current">Current Payroll</TabsTrigger>
          <TabsTrigger value="history">Payroll History</TabsTrigger>
          <TabsTrigger value="generate">Generate Payroll</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Payroll Period</CardTitle>
                  <CardDescription>January 2024</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button>
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate All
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
                    <SelectItem value={PayrollStatus.DRAFT}>Draft</SelectItem>
                    <SelectItem value={PayrollStatus.PENDING_APPROVAL}>Pending Approval</SelectItem>
                    <SelectItem value={PayrollStatus.APPROVED}>Approved</SelectItem>
                    <SelectItem value={PayrollStatus.PROCESSED}>Processed</SelectItem>
                    <SelectItem value={PayrollStatus.PAID}>Paid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Base Salary</TableHead>
                    <TableHead>Gross Salary</TableHead>
                    <TableHead>Deductions</TableHead>
                    <TableHead>Net Salary</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{record.employeeName}</div>
                          <div className="text-sm text-muted-foreground">{record.employeeId}</div>
                        </div>
                      </TableCell>
                      <TableCell>{record.department}</TableCell>
                      <TableCell>${record.baseSalary.toLocaleString()}</TableCell>
                      <TableCell>${record.grossSalary.toLocaleString()}</TableCell>
                      <TableCell>${record.totalDeductions.toLocaleString()}</TableCell>
                      <TableCell className="font-semibold">${record.netSalary.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedPayroll(record)}>
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>Payroll Details</DialogTitle>
                              <DialogDescription>
                                {record.employeeName} - {record.payPeriod}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Base Salary</Label>
                                  <div className="text-lg font-semibold">${record.baseSalary.toLocaleString()}</div>
                                </div>
                                <div>
                                  <Label>Overtime Pay</Label>
                                  <div className="text-lg font-semibold">${record.overtimePay.toLocaleString()}</div>
                                </div>
                              </div>
                              <div>
                                <Label>Allowances</Label>
                                <div className="space-y-2 mt-2">
                                  {record.allowances.map((allowance, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                      <span>{allowance.type.replace('_', ' ')}</span>
                                      <span>${allowance.amount.toLocaleString()}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <Label>Deductions</Label>
                                <div className="space-y-2 mt-2">
                                  {record.deductions.map((deduction, idx) => (
                                    <div key={idx} className="flex justify-between text-sm">
                                      <span>{deduction.type.replace('_', ' ')}</span>
                                      <span className="text-red-600">-${deduction.amount.toLocaleString()}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="border-t pt-4">
                                <div className="flex justify-between items-center">
                                  <Label className="text-lg">Net Salary</Label>
                                  <div className="text-2xl font-bold text-green-600">
                                    ${record.netSalary.toLocaleString()}
                                  </div>
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" className="flex-1">
                                  <FileText className="h-4 w-4 mr-2" />
                                  Generate Payslip
                                </Button>
                                <Button className="flex-1">
                                  <Download className="h-4 w-4 mr-2" />
                                  Download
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

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payroll History</CardTitle>
              <CardDescription>View historical payroll records</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Payroll history feature coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="generate" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generate Payroll</CardTitle>
              <CardDescription>Generate payroll for a specific period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Pay Period</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select period" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024-01">January 2024</SelectItem>
                        <SelectItem value="2024-02">February 2024</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Pay Date</Label>
                    <Input type="date" />
                  </div>
                </div>
                <Button className="w-full">
                  <Calculator className="h-4 w-4 mr-2" />
                  Generate Payroll
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}


