'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, 
  AlertTriangle, 
  Users,
  Activity,
  CheckCircle,
  XCircle,
  Plus,
  Eye,
  Edit,
  TrendingUp,
  MapPin,
  Calendar
} from 'lucide-react';
import { IsolationPatient, IsolationType, InfectionSurveillance, Outbreak, HandHygieneAudit } from '@/entities/InfectionControl';
import { format } from 'date-fns';

export default function InfectionControl() {
  const [isolationPatients, setIsolationPatients] = useState<IsolationPatient[]>([]);
  const [surveillance, setSurveillance] = useState<InfectionSurveillance[]>([]);
  const [outbreaks, setOutbreaks] = useState<Outbreak[]>([]);
  const [audits, setAudits] = useState<HandHygieneAudit[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<IsolationPatient | null>(null);
  const [isIsolationDialogOpen, setIsIsolationDialogOpen] = useState(false);

  useEffect(() => {
    const mockIsolation: IsolationPatient[] = [
      {
        id: '1',
        patientId: 'P001',
        patientName: 'John Smith',
        isolationType: IsolationType.CONTACT,
        reason: 'MRSA positive',
        diagnosis: 'MRSA infection',
        startedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        startedBy: 'Dr. Brown',
        location: {
          building: 'Main Building',
          floor: 3,
          room: '301',
          bed: '301-A'
        },
        precautions: [
          { id: '1', type: 'gown', required: true, description: 'Gown required' },
          { id: '2', type: 'gloves', required: true, description: 'Gloves required' },
          { id: '3', type: 'hand_hygiene', required: true, description: 'Hand hygiene before and after contact' }
        ],
        compliance: [],
        status: 'active'
      }
    ];
    setIsolationPatients(mockIsolation);
  }, []);

  const getIsolationColor = (type: IsolationType) => {
    switch (type) {
      case IsolationType.CONTACT:
        return 'bg-secondary text-yellow-800';
      case IsolationType.DROPLET:
        return 'bg-secondary text-blue-800';
      case IsolationType.AIRBORNE:
        return 'bg-secondary text-purple-800';
      case IsolationType.STRICT:
        return 'bg-secondary text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const activeIsolations = isolationPatients.filter(p => p.status === 'active').length;
  const activeOutbreaks = outbreaks.filter(o => o.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Isolations</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeIsolations}</div>
            <p className="text-xs text-muted-foreground">Patients in isolation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Outbreaks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{activeOutbreaks}</div>
            <p className="text-xs text-muted-foreground">Requiring investigation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hand Hygiene</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Compliance rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">HAI Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.1%</div>
            <p className="text-xs text-muted-foreground">Below target (3%)</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="isolation" className="w-full">
        <TabsList>
          <TabsTrigger value="isolation">Isolation Management</TabsTrigger>
          <TabsTrigger value="surveillance">Infection Surveillance</TabsTrigger>
          <TabsTrigger value="outbreaks">Outbreak Management</TabsTrigger>
          <TabsTrigger value="handHygiene">Hand Hygiene</TabsTrigger>
        </TabsList>

        <TabsContent value="isolation" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Isolation Patients</CardTitle>
                <Button onClick={() => setIsIsolationDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Isolation
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Isolation Type</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Started</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isolationPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-medium">{patient.patientName}</TableCell>
                      <TableCell>
                        <Badge className={getIsolationColor(patient.isolationType)}>
                          {patient.isolationType.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>{patient.reason}</TableCell>
                      <TableCell>
                        {patient.location.room} - {patient.location.bed}
                      </TableCell>
                      <TableCell>{format(patient.startedAt, 'MMM d, yyyy')}</TableCell>
                      <TableCell>
                        <Badge className={patient.status === 'active' ? 'bg-secondary text-red-800' : 'bg-secondary text-green-800'}>
                          {patient.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedPatient(patient)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="surveillance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Infection Surveillance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Infection surveillance data will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="outbreaks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Outbreak Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Outbreak management interface will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="handHygiene" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hand Hygiene Audits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Hand hygiene audit data will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

