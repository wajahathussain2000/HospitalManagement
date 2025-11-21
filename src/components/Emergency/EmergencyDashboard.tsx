import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Clock, 
  Users, 
  Activity, 
  Plus, 
  Search, 
  Filter,
  Edit,
  Eye,
  Stethoscope,
  Heart,
  Thermometer,
  Droplets,
  Zap,
  TrendingUp,
  Bell,
  User,
  Phone,
  MapPin
} from 'lucide-react';
import { EmergencyPatient, TriageLevel } from '@/entities/Emergency';
import { format } from 'date-fns';

export default function EmergencyDashboard() {
  const [patients, setPatients] = useState<EmergencyPatient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<EmergencyPatient | null>(null);
  const [isAdmitDialogOpen, setIsAdmitDialogOpen] = useState(false);
  const [isTriageDialogOpen, setIsTriageDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTriage, setFilterTriage] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Mock data - in real app, fetch from API
  useEffect(() => {
    const mockPatients: EmergencyPatient[] = [
      {
        id: '1',
        patientId: 'P001',
        firstName: 'John',
        lastName: 'Smith',
        age: 45,
        gender: 'male',
        arrivalTime: new Date(Date.now() - 30 * 60000), // 30 minutes ago
        triageLevel: TriageLevel.EMERGENT,
        chiefComplaint: 'Chest pain',
        vitalSigns: {
          bloodPressure: '150/90',
          heartRate: 95,
          temperature: 98.6,
          respiratoryRate: 20,
          oxygenSaturation: 96,
          painScore: 7,
          recordedAt: new Date(),
          recordedBy: 'Nurse Jane'
        },
        status: 'waiting',
        priority: 8,
        estimatedWaitTime: 15,
        allergies: ['Penicillin'],
        currentMedications: ['Aspirin', 'Lisinopril']
      },
      {
        id: '2',
        patientId: 'P002',
        firstName: 'Sarah',
        lastName: 'Johnson',
        age: 32,
        gender: 'female',
        arrivalTime: new Date(Date.now() - 10 * 60000), // 10 minutes ago
        triageLevel: TriageLevel.RESUSCITATION,
        chiefComplaint: 'Difficulty breathing',
        vitalSigns: {
          bloodPressure: '110/70',
          heartRate: 120,
          temperature: 99.2,
          respiratoryRate: 28,
          oxygenSaturation: 88,
          painScore: 9,
          glasgowComaScale: 14,
          recordedAt: new Date(),
          recordedBy: 'Nurse Mike'
        },
        status: 'in_treatment',
        priority: 10,
        assignedDoctor: 'Dr. Brown',
        assignedNurse: 'Nurse Sarah',
        allergies: []
      }
    ];
    setPatients(mockPatients);
  }, []);

  const getTriageColor = (level: TriageLevel) => {
    switch (level) {
      case TriageLevel.RESUSCITATION:
        return 'bg-red-500 text-white';
      case TriageLevel.EMERGENT:
        return 'bg-orange-500 text-white';
      case TriageLevel.URGENT:
        return 'bg-yellow-500 text-black';
      case TriageLevel.LESS_URGENT:
        return 'bg-green-500 text-white';
      case TriageLevel.NON_URGENT:
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTriageLabel = (level: TriageLevel) => {
    switch (level) {
      case TriageLevel.RESUSCITATION:
        return 'Resuscitation';
      case TriageLevel.EMERGENT:
        return 'Emergent';
      case TriageLevel.URGENT:
        return 'Urgent';
      case TriageLevel.LESS_URGENT:
        return 'Less Urgent';
      case TriageLevel.NON_URGENT:
        return 'Non-Urgent';
      default:
        return level;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'waiting':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_treatment':
        return 'bg-blue-100 text-blue-800';
      case 'admitted':
        return 'bg-green-100 text-green-800';
      case 'discharged':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = 
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.patientId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTriage = filterTriage === 'all' || patient.triageLevel === filterTriage;
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesTriage && matchesStatus;
  });

  const waitingPatients = filteredPatients.filter(p => p.status === 'waiting');
  const inTreatmentPatients = filteredPatients.filter(p => p.status === 'in_treatment');
  const criticalPatients = filteredPatients.filter(p => 
    p.triageLevel === TriageLevel.RESUSCITATION || p.triageLevel === TriageLevel.EMERGENT
  );

  const averageWaitTime = waitingPatients.length > 0
    ? Math.round(waitingPatients.reduce((sum, p) => sum + (p.estimatedWaitTime || 0), 0) / waitingPatients.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.length}</div>
            <p className="text-xs text-muted-foreground">
              {waitingPatients.length} waiting
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Cases</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalPatients.length}</div>
            <p className="text-xs text-muted-foreground">
              Immediate attention required
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Wait Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageWaitTime} min</div>
            <p className="text-xs text-muted-foreground">
              Current average
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Treatment</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inTreatmentPatients.length}</div>
            <p className="text-xs text-muted-foreground">
              Active cases
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Emergency Department Queue</CardTitle>
            <div className="flex gap-2">
              <Button onClick={() => setIsTriageDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Patient
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={filterTriage} onValueChange={setFilterTriage}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by triage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Triage Levels</SelectItem>
                <SelectItem value={TriageLevel.RESUSCITATION}>Resuscitation</SelectItem>
                <SelectItem value={TriageLevel.EMERGENT}>Emergent</SelectItem>
                <SelectItem value={TriageLevel.URGENT}>Urgent</SelectItem>
                <SelectItem value={TriageLevel.LESS_URGENT}>Less Urgent</SelectItem>
                <SelectItem value={TriageLevel.NON_URGENT}>Non-Urgent</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="waiting">Waiting</SelectItem>
                <SelectItem value="in_treatment">In Treatment</SelectItem>
                <SelectItem value="admitted">Admitted</SelectItem>
                <SelectItem value="discharged">Discharged</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Patient Queue Table */}
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Priority</TableHead>
                  <TableHead>Patient</TableHead>
                  <TableHead>Triage</TableHead>
                  <TableHead>Chief Complaint</TableHead>
                  <TableHead>Vital Signs</TableHead>
                  <TableHead>Wait Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPatients
                  .sort((a, b) => b.priority - a.priority)
                  .map((patient) => {
                    const waitTime = Math.floor(
                      (Date.now() - patient.arrivalTime.getTime()) / 60000
                    );
                    return (
                      <TableRow key={patient.id} className={patient.triageLevel === TriageLevel.RESUSCITATION ? 'bg-red-50' : ''}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-lg">{patient.priority}</span>
                            {patient.triageLevel === TriageLevel.RESUSCITATION && (
                              <Bell className="h-4 w-4 text-red-500 animate-pulse" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{patient.firstName} {patient.lastName}</div>
                            <div className="text-sm text-muted-foreground">
                              {patient.patientId} • {patient.age}y, {patient.gender}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getTriageColor(patient.triageLevel)}>
                            {getTriageLabel(patient.triageLevel)}
                          </Badge>
                        </TableCell>
                        <TableCell>{patient.chiefComplaint}</TableCell>
                        <TableCell>
                          <div className="text-sm space-y-1">
                            <div>BP: {patient.vitalSigns.bloodPressure || 'N/A'}</div>
                            <div>HR: {patient.vitalSigns.heartRate || 'N/A'} bpm</div>
                            <div>O2: {patient.vitalSigns.oxygenSaturation || 'N/A'}%</div>
                            {patient.vitalSigns.painScore !== undefined && (
                              <div>Pain: {patient.vitalSigns.painScore}/10</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{waitTime} min</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(patient.status)}>
                            {patient.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedPatient(patient)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedPatient(patient);
                                setIsAdmitDialogOpen(true);
                              }}
                            >
                              <Stethoscope className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Patient Detail Dialog */}
      <Dialog open={!!selectedPatient && !isAdmitDialogOpen} onOpenChange={() => setSelectedPatient(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedPatient && (
            <>
              <DialogHeader>
                <DialogTitle>Patient Details - {selectedPatient.firstName} {selectedPatient.lastName}</DialogTitle>
              </DialogHeader>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Patient ID</Label>
                      <p className="font-medium">{selectedPatient.patientId}</p>
                    </div>
                    <div>
                      <Label>Age / Gender</Label>
                      <p className="font-medium">{selectedPatient.age} years, {selectedPatient.gender}</p>
                    </div>
                    <div>
                      <Label>Arrival Time</Label>
                      <p className="font-medium">{format(selectedPatient.arrivalTime, 'PPpp')}</p>
                    </div>
                    <div>
                      <Label>Triage Level</Label>
                      <Badge className={getTriageColor(selectedPatient.triageLevel)}>
                        {getTriageLabel(selectedPatient.triageLevel)}
                      </Badge>
                    </div>
                    <div>
                      <Label>Chief Complaint</Label>
                      <p className="font-medium">{selectedPatient.chiefComplaint}</p>
                    </div>
                    <div>
                      <Label>Status</Label>
                      <Badge className={getStatusColor(selectedPatient.status)}>
                        {selectedPatient.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  {selectedPatient.allergies && selectedPatient.allergies.length > 0 && (
                    <div>
                      <Label>Allergies</Label>
                      <div className="flex gap-2 mt-1">
                        {selectedPatient.allergies.map((allergy, idx) => (
                          <Badge key={idx} variant="destructive">{allergy}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedPatient.currentMedications && selectedPatient.currentMedications.length > 0 && (
                    <div>
                      <Label>Current Medications</Label>
                      <div className="flex gap-2 mt-1">
                        {selectedPatient.currentMedications.map((med, idx) => (
                          <Badge key={idx} variant="secondary">{med}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="vitals" className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Blood Pressure</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">{selectedPatient.vitalSigns.bloodPressure || 'N/A'}</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Heart Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">{selectedPatient.vitalSigns.heartRate || 'N/A'} bpm</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Temperature</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">{selectedPatient.vitalSigns.temperature || 'N/A'} °F</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Respiratory Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">{selectedPatient.vitalSigns.respiratoryRate || 'N/A'} /min</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">O2 Saturation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">{selectedPatient.vitalSigns.oxygenSaturation || 'N/A'}%</p>
                      </CardContent>
                    </Card>
                    {selectedPatient.vitalSigns.painScore !== undefined && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">Pain Score</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-2xl font-bold">{selectedPatient.vitalSigns.painScore}/10</p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  <div>
                    <Label>Recorded By</Label>
                    <p className="font-medium">{selectedPatient.vitalSigns.recordedBy}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(selectedPatient.vitalSigns.recordedAt, 'PPpp')}
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="history" className="space-y-4">
                  <div>
                    <Label>Notes</Label>
                    <Textarea
                      value={selectedPatient.notes || ''}
                      readOnly
                      className="mt-1"
                      rows={6}
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Admit Patient Dialog */}
      <Dialog open={isAdmitDialogOpen} onOpenChange={setIsAdmitDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Admit Patient</DialogTitle>
          </DialogHeader>
          {selectedPatient && (
            <div className="space-y-4">
              <div>
                <Label>Patient</Label>
                <p className="font-medium">{selectedPatient.firstName} {selectedPatient.lastName}</p>
              </div>
              <div>
                <Label htmlFor="ward">Ward</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ward" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="icu">ICU</SelectItem>
                    <SelectItem value="general">General Ward</SelectItem>
                    <SelectItem value="cardiac">Cardiac Ward</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="doctor">Attending Physician</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dr1">Dr. Smith</SelectItem>
                    <SelectItem value="dr2">Dr. Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAdmitDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => {
                  // Handle admission
                  setIsAdmitDialogOpen(false);
                }}>
                  Admit Patient
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Triage Dialog - Simplified for now */}
      <Dialog open={isTriageDialogOpen} onOpenChange={setIsTriageDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>New Patient Triage</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" />
              </div>
            </div>
            <div>
              <Label htmlFor="complaint">Chief Complaint</Label>
              <Textarea id="complaint" />
            </div>
            <div>
              <Label htmlFor="triage">Triage Level</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select triage level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TriageLevel.RESUSCITATION}>Resuscitation (Red)</SelectItem>
                  <SelectItem value={TriageLevel.EMERGENT}>Emergent (Orange)</SelectItem>
                  <SelectItem value={TriageLevel.URGENT}>Urgent (Yellow)</SelectItem>
                  <SelectItem value={TriageLevel.LESS_URGENT}>Less Urgent (Green)</SelectItem>
                  <SelectItem value={TriageLevel.NON_URGENT}>Non-Urgent (Blue)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsTriageDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsTriageDialogOpen(false)}>
                Add Patient
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

