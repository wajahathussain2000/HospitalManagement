'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Eye,
  Download,
  Calendar,
  User,
  Activity
} from 'lucide-react';
import { HIPAAAuditLog, ComplianceDashboard, ComplianceAlert, ComplianceReport } from '@/entities/Compliance';
import { format } from 'date-fns';

export default function ComplianceDashboard() {
  const [auditLogs, setAuditLogs] = useState<HIPAAAuditLog[]>([]);
  const [alerts, setAlerts] = useState<ComplianceAlert[]>([]);
  const [reports, setReports] = useState<ComplianceReport[]>([]);
  const [dashboard, setDashboard] = useState<ComplianceDashboard | null>(null);

  useEffect(() => {
    const mockLogs: HIPAAAuditLog[] = [
      {
        id: '1',
        timestamp: new Date(Date.now() - 3600000),
        userId: 'U001',
        userName: 'Dr. Smith',
        userRole: 'doctor',
        action: 'view',
        resourceType: 'medical_record',
        resourceId: 'MR001',
        patientId: 'P001',
        ipAddress: '192.168.1.100',
        userAgent: 'Chrome',
        success: true
      }
    ];
    setAuditLogs(mockLogs);

    const mockAlerts: ComplianceAlert[] = [
      {
        id: '1',
        type: 'unauthorized_access',
        severity: 'high',
        title: 'Unauthorized Access Attempt',
        description: 'User attempted to access patient record without authorization',
        detectedAt: new Date(),
        status: 'open'
      }
    ];
    setAlerts(mockAlerts);

    const mockDashboard: ComplianceDashboard = {
      id: '1',
      date: new Date(),
      metrics: {
        hipaaViolations: 2,
        accessDenials: 15,
        unauthorizedAccess: 1,
        dataBreaches: 0,
        policyCompliance: 98,
        trainingCompliance: 95
      },
      alerts: mockAlerts,
      lastUpdated: new Date()
    };
    setDashboard(mockDashboard);
  }, []);

  const criticalAlerts = alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Policy Compliance</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboard?.metrics.policyCompliance || 0}%</div>
            <p className="text-xs text-muted-foreground">Above target (95%)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">HIPAA Violations</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{dashboard?.metrics.hipaaViolations || 0}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{criticalAlerts}</div>
            <p className="text-xs text-muted-foreground">Requiring attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Training Compliance</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboard?.metrics.trainingCompliance || 0}%</div>
            <p className="text-xs text-muted-foreground">Staff trained</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="audit" className="w-full">
        <TabsList>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>HIPAA Audit Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Resource</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>{format(log.timestamp, 'PPpp')}</TableCell>
                      <TableCell>{log.userName} ({log.userRole})</TableCell>
                      <TableCell>{log.action}</TableCell>
                      <TableCell>{log.resourceType}</TableCell>
                      <TableCell>{log.patientId || 'N/A'}</TableCell>
                      <TableCell>
                        <Badge className={log.success ? 'bg-secondary text-green-800' : 'bg-secondary text-red-800'}>
                          {log.success ? 'Success' : 'Failed'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Detected</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {alerts.map((alert) => (
                    <TableRow key={alert.id}>
                      <TableCell>{alert.type.replace('_', ' ')}</TableCell>
                      <TableCell>
                        <Badge className={
                          alert.severity === 'critical' ? 'bg-red-500 text-white' :
                          alert.severity === 'high' ? 'bg-primary text-white' :
                          'bg-primary text-black'
                        }>
                          {alert.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{alert.title}</TableCell>
                      <TableCell>{format(alert.detectedAt, 'PPpp')}</TableCell>
                      <TableCell>
                        <Badge className={alert.status === 'open' ? 'bg-secondary text-red-800' : 'bg-secondary text-green-800'}>
                          {alert.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Compliance reports will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

