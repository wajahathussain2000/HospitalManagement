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
  Bed, 
  Activity, 
  AlertTriangle, 
  CheckCircle,
  Clock,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  Monitor,
  Stethoscope,
  User,
  Phone,
  TrendingUp,
  TrendingDown,
  Bell,
  Eye,
  Edit
} from 'lucide-react';
import { ICUBed, ICUPatient, VentilatorSettings, ICUAlarm } from '@/entities/ICU';
import { format } from 'date-fns';

export default function ICUManagement() {
  const [beds, setBeds] = useState<ICUBed[]>([]);
  const [patients, setPatients] = useState<ICUPatient[]>([]);
  const [selectedBed, setSelectedBed] = useState<ICUBed | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<ICUPatient | null>(null);
  const [isAdmitDialogOpen, setIsAdmitDialogOpen] = useState(false);
  const [filterWard, setFilterWard] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Mock data
  useEffect(() => {
    const mockBeds: ICUBed[] = [
      {
        id: '1',
        bedNumber: 'ICU-01',
        wardId: 'ward1',
        wardName: 'Medical ICU',
        status: 'occupied',
        patientId: 'P001',
        patientName: 'John Smith',
        admissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        expectedDischargeDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        acuityLevel: 'critical',
        equipment: [
          {
            id: '1',
            type: 'ventilator',
            name: 'Ventilator',
            model: 'Servo-U',
            serialNumber: 'V-001',
            status: 'operational'
          },
          {
            id: '2',
            type: 'monitor',
            name: 'Patient Monitor',
            model: 'IntelliVue',
            serialNumber: 'M-001',
            status: 'operational'
          }
        ],
        monitoring: {
          patientId: 'P001',
          vitalSigns: {
            bloodPressure: { systolic: 120, diastolic: 80 },
            heartRate: 85,
            temperature: 98.6,
            respiratoryRate: 18,
            oxygenSaturation: 96,
            endTidalCO2: 40,
            centralVenousPressure: 8,
            lastUpdated: new Date()
          },
          ventilatorSettings: {
            mode: 'SIMV',
            fio2: 40,
            peep: 5,
            tidalVolume: 500,
            respiratoryRate: 12,
            ieratio: '1:2',
            lastUpdated: new Date(),
            updatedBy: 'Respiratory Therapist'
          },
          medications: [],
          labResults: [],
          alarms: [
            {
              id: '1',
              type: 'warning',
              parameter: 'Heart Rate',
              message: 'Heart rate elevated',
              triggeredAt: new Date(Date.now() - 10 * 60000),
              status: 'acknowledged',
              acknowledgedAt: new Date(Date.now() - 5 * 60000),
              acknowledgedBy: 'Nurse Sarah'
            }
          ]
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        bedNumber: 'ICU-02',
        wardId: 'ward1',
        wardName: 'Medical ICU',
        status: 'available',
        acuityLevel: 'high',
        equipment: [
          {
            id: '3',
            type: 'ventilator',
            name: 'Ventilator',
            model: 'Servo-U',
            serialNumber: 'V-002',
            status: 'operational'
          }
        ],
        monitoring: {
          patientId: '',
          vitalSigns: {
            bloodPressure: { systolic: 0, diastolic: 0 },
            heartRate: 0,
            temperature: 0,
            respiratoryRate: 0,
            oxygenSaturation: 0,
            lastUpdated: new Date()
          },
          medications: [],
          labResults: [],
          alarms: []
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    setBeds(mockBeds);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'occupied':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      case 'reserved':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getAcuityColor = (acuity: string) => {
    switch (acuity) {
      case 'critical':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      case 'moderate':
        return 'bg-yellow-500 text-black';
      case 'low':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const filteredBeds = beds.filter(bed => {
    const matchesWard = filterWard === 'all' || bed.wardId === filterWard;
    const matchesStatus = filterStatus === 'all' || bed.status === filterStatus;
    return matchesWard && matchesStatus;
  });

  const occupiedBeds = beds.filter(b => b.status === 'occupied');
  const availableBeds = beds.filter(b => b.status === 'available');
  const criticalPatients = occupiedBeds.filter(b => b.acuityLevel === 'critical');
  const activeAlarms = beds.reduce((count, bed) => 
    count + bed.monitoring.alarms.filter(a => a.status === 'active').length, 0
  );

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Beds</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{beds.length}</div>
            <p className="text-xs text-muted-foreground">
              {availableBeds.length} available
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupied</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{occupiedBeds.length}</div>
            <p className="text-xs text-muted-foreground">
              {criticalPatients.length} critical
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alarms</CardTitle>
            <Bell className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{activeAlarms}</div>
            <p className="text-xs text-muted-foreground">
              Requiring attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {beds.length > 0 ? Math.round((occupiedBeds.length / beds.length) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Current utilization
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ICU Beds Grid */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>ICU Beds</CardTitle>
            <div className="flex gap-2">
              <Select value={filterWard} onValueChange={setFilterWard}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by ward" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Wards</SelectItem>
                  <SelectItem value="ward1">Medical ICU</SelectItem>
                  <SelectItem value="ward2">Surgical ICU</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBeds.map((bed) => (
              <Card 
                key={bed.id} 
                className={`cursor-pointer hover:shadow-lg transition-shadow ${
                  bed.status === 'occupied' && bed.acuityLevel === 'critical' ? 'border-red-500 border-2' : ''
                }`}
                onClick={() => {
                  setSelectedBed(bed);
                  if (bed.patientId) {
                    // Load patient details
                  }
                }}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{bed.bedNumber}</CardTitle>
                      <p className="text-sm text-muted-foreground">{bed.wardName}</p>
                    </div>
                    <Badge className={getStatusColor(bed.status)}>
                      {bed.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {bed.status === 'occupied' && bed.patientId ? (
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium">{bed.patientName}</p>
                        <p className="text-sm text-muted-foreground">
                          Admitted {format(bed.admissionDate!, 'MMM d, yyyy')}
                        </p>
                      </div>
                      <Badge className={getAcuityColor(bed.acuityLevel)}>
                        {bed.acuityLevel.toUpperCase()}
                      </Badge>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-muted-foreground">HR</p>
                          <p className="font-medium">{bed.monitoring.vitalSigns.heartRate} bpm</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">BP</p>
                          <p className="font-medium">
                            {bed.monitoring.vitalSigns.bloodPressure.systolic}/
                            {bed.monitoring.vitalSigns.bloodPressure.diastolic}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">O2 Sat</p>
                          <p className="font-medium">
                            {bed.monitoring.vitalSigns.oxygenSaturation}%
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Temp</p>
                          <p className="font-medium">
                            {bed.monitoring.vitalSigns.temperature}°F
                          </p>
                        </div>
                      </div>
                      {bed.monitoring.ventilatorSettings && (
                        <div className="pt-2 border-t">
                          <div className="flex items-center gap-2 text-sm">
                            <Wind className="h-4 w-4" />
                            <span>Ventilated - {bed.monitoring.ventilatorSettings.mode}</span>
                          </div>
                        </div>
                      )}
                      {bed.monitoring.alarms.filter(a => a.status === 'active').length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-red-600">
                          <Bell className="h-4 w-4 animate-pulse" />
                          <span>
                            {bed.monitoring.alarms.filter(a => a.status === 'active').length} active alarm(s)
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-4 text-muted-foreground">
                      <Bed className="h-8 w-8 mx-auto mb-2 opacity-50" />
                      <p>Bed Available</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bed Detail Dialog */}
      <Dialog open={!!selectedBed} onOpenChange={() => setSelectedBed(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedBed && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selectedBed.bedNumber} - {selectedBed.wardName}
                </DialogTitle>
              </DialogHeader>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
                  <TabsTrigger value="ventilator">Ventilator</TabsTrigger>
                  <TabsTrigger value="medications">Medications</TabsTrigger>
                  <TabsTrigger value="alarms">Alarms</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                  {selectedBed.status === 'occupied' && selectedBed.patientId ? (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Patient</Label>
                          <p className="font-medium">{selectedBed.patientName}</p>
                        </div>
                        <div>
                          <Label>Acuity Level</Label>
                          <Badge className={getAcuityColor(selectedBed.acuityLevel)}>
                            {selectedBed.acuityLevel.toUpperCase()}
                          </Badge>
                        </div>
                        <div>
                          <Label>Admission Date</Label>
                          <p className="font-medium">
                            {format(selectedBed.admissionDate!, 'PPpp')}
                          </p>
                        </div>
                        <div>
                          <Label>Expected Discharge</Label>
                          <p className="font-medium">
                            {selectedBed.expectedDischargeDate 
                              ? format(selectedBed.expectedDischargeDate, 'PP')
                              : 'TBD'
                            }
                          </p>
                        </div>
                      </div>
                      <div>
                        <Label>Equipment</Label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {selectedBed.equipment.map((eq) => (
                            <Card key={eq.id}>
                              <CardContent className="pt-4">
                                <p className="font-medium">{eq.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  {eq.model} - {eq.serialNumber}
                                </p>
                                <Badge className={
                                  eq.status === 'operational' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                                }>
                                  {eq.status}
                                </Badge>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Bed is available</p>
                      <Button 
                        className="mt-4"
                        onClick={() => setIsAdmitDialogOpen(true)}
                      >
                        Admit Patient
                      </Button>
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
                        <p className="text-2xl font-bold">
                          {selectedBed.monitoring.vitalSigns.bloodPressure.systolic}/
                          {selectedBed.monitoring.vitalSigns.bloodPressure.diastolic}
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Heart Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">
                          {selectedBed.monitoring.vitalSigns.heartRate} bpm
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Temperature</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">
                          {selectedBed.monitoring.vitalSigns.temperature}°F
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Respiratory Rate</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">
                          {selectedBed.monitoring.vitalSigns.respiratoryRate} /min
                        </p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">O2 Saturation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-2xl font-bold">
                          {selectedBed.monitoring.vitalSigns.oxygenSaturation}%
                        </p>
                      </CardContent>
                    </Card>
                    {selectedBed.monitoring.vitalSigns.endTidalCO2 !== undefined && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-sm">ETCO2</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-2xl font-bold">
                            {selectedBed.monitoring.vitalSigns.endTidalCO2} mmHg
                          </p>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                  <div>
                    <Label>Last Updated</Label>
                    <p className="text-sm text-muted-foreground">
                      {format(selectedBed.monitoring.vitalSigns.lastUpdated, 'PPpp')}
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="ventilator" className="space-y-4">
                  {selectedBed.monitoring.ventilatorSettings ? (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Mode</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.mode}</p>
                      </div>
                      <div>
                        <Label>FiO2</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.fio2}%</p>
                      </div>
                      <div>
                        <Label>PEEP</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.peep} cmH2O</p>
                      </div>
                      <div>
                        <Label>Tidal Volume</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.tidalVolume} mL</p>
                      </div>
                      <div>
                        <Label>Respiratory Rate</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.respiratoryRate} /min</p>
                      </div>
                      <div>
                        <Label>I:E Ratio</Label>
                        <p className="font-medium">{selectedBed.monitoring.ventilatorSettings.ieratio}</p>
                      </div>
                      <div>
                        <Label>Last Updated</Label>
                        <p className="text-sm text-muted-foreground">
                          {format(selectedBed.monitoring.ventilatorSettings.lastUpdated, 'PPpp')}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          by {selectedBed.monitoring.ventilatorSettings.updatedBy}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      Patient not on ventilator
                    </div>
                  )}
                </TabsContent>
                <TabsContent value="alarms" className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Parameter</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {selectedBed.monitoring.alarms.map((alarm) => (
                        <TableRow key={alarm.id}>
                          <TableCell>
                            <Badge className={
                              alarm.type === 'critical' 
                                ? 'bg-red-500 text-white'
                                : alarm.type === 'warning'
                                ? 'bg-yellow-500 text-black'
                                : 'bg-blue-500 text-white'
                            }>
                              {alarm.type}
                            </Badge>
                          </TableCell>
                          <TableCell>{alarm.parameter}</TableCell>
                          <TableCell>{alarm.message}</TableCell>
                          <TableCell>
                            {format(alarm.triggeredAt, 'PPpp')}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              alarm.status === 'active'
                                ? 'bg-red-100 text-red-800'
                                : alarm.status === 'acknowledged'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }>
                              {alarm.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {alarm.status === 'active' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  // Acknowledge alarm
                                }}
                              >
                                Acknowledge
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                      {selectedBed.monitoring.alarms.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center text-muted-foreground">
                            No alarms
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TabsContent>
              </Tabs>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

