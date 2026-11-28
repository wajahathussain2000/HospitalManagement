'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock,
  Users,
  Plus,
  Edit,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { StaffSchedule, ScheduledShift, LeaveRequest, OnCallSchedule } from '@/entities/StaffScheduling';
import { format } from 'date-fns';

export default function StaffScheduling() {
  const [schedules, setSchedules] = useState<StaffSchedule[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [onCallSchedules, setOnCallSchedules] = useState<OnCallSchedule[]>([]);

  useEffect(() => {
    const mockSchedules: StaffSchedule[] = [
      {
        id: '1',
        staffId: 'N001',
        staffName: 'Nurse Jane',
        staffRole: 'nurse',
        department: 'ICU',
        period: {
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-01-31')
        },
        shifts: [
          {
            id: '1',
            date: new Date('2024-01-15'),
            shiftId: 'shift1',
            shiftName: 'Day Shift',
            startTime: new Date('2024-01-15T07:00:00'),
            endTime: new Date('2024-01-15T19:00:00'),
            type: 'regular',
            status: 'scheduled',
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ],
        totalHours: 120,
        overtimeHours: 0,
        leaveDays: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    setSchedules(mockSchedules);
  }, []);

  const totalStaff = schedules.length;
  const onLeave = leaveRequests.filter(l => l.status === 'approved').length;
  const onCallToday = onCallSchedules.filter(o => {
    const today = new Date();
    return o.date.toDateString() === today.toDateString() && o.status === 'active';
  }).length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStaff}</div>
            <p className="text-xs text-muted-foreground">Scheduled this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onLeave}</div>
            <p className="text-xs text-muted-foreground">Approved leave requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Call Today</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onCallToday}</div>
            <p className="text-xs text-muted-foreground">Active on-call staff</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Coverage</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground">Shift coverage rate</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="schedules" className="w-full">
        <TabsList>
          <TabsTrigger value="schedules">Schedules</TabsTrigger>
          <TabsTrigger value="leave">Leave Requests</TabsTrigger>
          <TabsTrigger value="oncall">On-Call</TabsTrigger>
        </TabsList>

        <TabsContent value="schedules" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Staff Schedules</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Schedule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Staff</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Total Hours</TableHead>
                    <TableHead>Overtime</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.staffName}</TableCell>
                      <TableCell>{schedule.department}</TableCell>
                      <TableCell>{schedule.totalHours} hrs</TableCell>
                      <TableCell>{schedule.overtimeHours} hrs</TableCell>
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

        <TabsContent value="leave" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Leave Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Leave requests will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="oncall" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>On-Call Schedules</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                On-call schedules will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

