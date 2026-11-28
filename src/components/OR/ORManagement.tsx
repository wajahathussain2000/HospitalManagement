'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Scissors, 
  Calendar,
  Clock,
  Users,
  Activity,
  CheckCircle,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { OperatingRoom, ORCase, ORSchedule } from '@/entities/ORManagement';
import { format } from 'date-fns';

export default function ORManagement() {
  const [rooms, setRooms] = useState<OperatingRoom[]>([]);
  const [cases, setCases] = useState<ORCase[]>([]);
  const [schedules, setSchedules] = useState<ORSchedule[]>([]);

  useEffect(() => {
    const mockRooms: OperatingRoom[] = [
      {
        id: '1',
        roomNumber: 'OR-01',
        name: 'Operating Room 1',
        location: { building: 'Surgical Tower', floor: 2 },
        type: 'general',
        status: 'in_use',
        equipment: [],
        capabilities: ['General Surgery', 'Laparoscopic'],
        size: 500,
        capacity: 8,
        currentCase: 'CASE001',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    setRooms(mockRooms);

    const mockCases: ORCase[] = [
      {
        id: 'CASE001',
        caseNumber: 'CASE-2024-001',
        patientId: 'P001',
        patientName: 'John Smith',
        procedure: 'Appendectomy',
        icd10Codes: ['K35.80'],
        scheduledDate: new Date(),
        scheduledStartTime: new Date(Date.now() + 3600000),
        estimatedDuration: 60,
        status: 'scheduled',
        priority: 'urgent',
        roomId: '1',
        roomNumber: 'OR-01',
        surgeon: { id: 'D001', name: 'Dr. Johnson', specialty: 'General Surgery' },
        preoperativeChecklist: {
          patientVerification: true,
          consentSigned: true,
          siteMarked: true,
          allergiesChecked: true,
          medicationsReviewed: true,
          labResultsReviewed: true,
          bloodAvailable: false,
          equipmentChecked: false,
          teamBriefing: false,
          timeOut: false
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    setCases(mockCases);
  }, []);

  const activeCases = cases.filter(c => c.status === 'in_progress').length;
  const scheduledToday = cases.filter(c => {
    const today = new Date();
    return c.scheduledDate.toDateString() === today.toDateString();
  }).length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Operating Rooms</CardTitle>
            <Scissors className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rooms.length}</div>
            <p className="text-xs text-muted-foreground">
              {rooms.filter(r => r.status === 'in_use').length} in use
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Cases</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCases}</div>
            <p className="text-xs text-muted-foreground">Currently in progress</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Today</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledToday}</div>
            <p className="text-xs text-muted-foreground">Cases scheduled</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilization</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="rooms" className="w-full">
        <TabsList>
          <TabsTrigger value="rooms">Operating Rooms</TabsTrigger>
          <TabsTrigger value="cases">Cases</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
        </TabsList>

        <TabsContent value="rooms" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Operating Rooms</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Current Case</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="font-medium">{room.roomNumber}</TableCell>
                      <TableCell>{room.type}</TableCell>
                      <TableCell>
                        <Badge className={
                          room.status === 'in_use' ? 'bg-secondary text-blue-800' :
                          room.status === 'available' ? 'bg-secondary text-green-800' :
                          'bg-secondary text-yellow-800'
                        }>
                          {room.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>{room.currentCase || 'None'}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">View</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cases" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Surgical Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Case #</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Procedure</TableHead>
                    <TableHead>Surgeon</TableHead>
                    <TableHead>Scheduled</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cases.map((caseItem) => (
                    <TableRow key={caseItem.id}>
                      <TableCell className="font-medium">{caseItem.caseNumber}</TableCell>
                      <TableCell>{caseItem.patientName}</TableCell>
                      <TableCell>{caseItem.procedure}</TableCell>
                      <TableCell>{caseItem.surgeon.name}</TableCell>
                      <TableCell>
                        {format(caseItem.scheduledStartTime, 'PPp')}
                      </TableCell>
                      <TableCell>
                        <Badge className={
                          caseItem.status === 'in_progress' ? 'bg-secondary text-blue-800' :
                          caseItem.status === 'completed' ? 'bg-secondary text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {caseItem.status.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>OR Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                OR schedule calendar will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

