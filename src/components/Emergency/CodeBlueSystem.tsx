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
import { 
  AlertTriangle, 
  Clock, 
  Users, 
  Activity, 
  Plus, 
  CheckCircle,
  XCircle,
  Bell,
  MapPin,
  Phone,
  User,
  Zap,
  TrendingUp
} from 'lucide-react';
import { CodeBlue, CodeBlueTeamMember } from '@/entities/Emergency';
import { format } from 'date-fns';

export default function CodeBlueSystem() {
  const [activeCodes, setActiveCodes] = useState<CodeBlue[]>([]);
  const [selectedCode, setSelectedCode] = useState<CodeBlue | null>(null);
  const [isActivateDialogOpen, setIsActivateDialogOpen] = useState(false);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);

  // Mock data
  useEffect(() => {
    const mockCodes: CodeBlue[] = [
      {
        id: '1',
        patientId: 'P001',
        patientName: 'John Smith',
        location: {
          building: 'Main Building',
          floor: 3,
          room: '301',
          bed: '301-A'
        },
        activatedAt: new Date(Date.now() - 5 * 60000), // 5 minutes ago
        activatedBy: 'Nurse Jane',
        status: 'active',
        responseTeam: [
          {
            id: '1',
            name: 'Dr. Brown',
            role: 'physician',
            status: 'arrived',
            arrivedAt: new Date(Date.now() - 2 * 60000),
            responseTime: 180
          },
          {
            id: '2',
            name: 'Nurse Sarah',
            role: 'nurse',
            status: 'arrived',
            arrivedAt: new Date(Date.now() - 3 * 60000),
            responseTime: 120
          },
          {
            id: '3',
            name: 'Respiratory Therapist Mike',
            role: 'respiratory_therapist',
            status: 'en_route',
            responseTime: undefined
          }
        ],
        responseTime: 120
      }
    ];
    setActiveCodes(mockCodes);
  }, []);

  const handleActivateCodeBlue = () => {
    // In real app, this would trigger alerts and notifications
    setIsActivateDialogOpen(true);
  };

  const handleResolve = (codeId: string) => {
    setActiveCodes(prev => prev.map(code => 
      code.id === codeId 
        ? { ...code, status: 'resolved', resolutionTime: 15 }
        : code
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-red-500 text-white animate-pulse';
      case 'resolved':
        return 'bg-green-500 text-white';
      case 'cancelled':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTeamMemberStatusColor = (status: string) => {
    switch (status) {
      case 'arrived':
        return 'bg-green-100 text-green-800';
      case 'en_route':
        return 'bg-yellow-100 text-yellow-800';
      case 'dispatched':
        return 'bg-blue-100 text-blue-800';
      case 'not_available':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const activeCount = activeCodes.filter(c => c.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Alert Banner for Active Codes */}
      {activeCount > 0 && (
        <Card className="border-red-500 border-2 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-8 w-8 text-red-500 animate-pulse" />
                <div>
                  <h3 className="text-xl font-bold text-red-700">
                    {activeCount} ACTIVE CODE BLUE{activeCount > 1 ? 'S' : ''}
                  </h3>
                  <p className="text-sm text-red-600">Immediate response required</p>
                </div>
              </div>
              <Button 
                variant="destructive" 
                size="lg"
                onClick={handleActivateCodeBlue}
              >
                <Plus className="h-4 w-4 mr-2" />
                Activate Code Blue
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Codes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{activeCount}</div>
            <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.5 min</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Available now</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">Survival rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Code Blue Events */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Active Code Blue Events</CardTitle>
            <Button onClick={handleActivateCodeBlue}>
              <Plus className="h-4 w-4 mr-2" />
              Activate Code Blue
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {activeCodes.filter(c => c.status === 'active').length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No active Code Blue events
            </div>
          ) : (
            <div className="space-y-4">
              {activeCodes
                .filter(c => c.status === 'active')
                .map((code) => {
                  const duration = Math.floor(
                    (Date.now() - code.activatedAt.getTime()) / 60000
                  );
                  return (
                    <Card key={code.id} className="border-red-500 border-2">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              <Bell className="h-5 w-5 text-red-500 animate-pulse" />
                              CODE BLUE - {code.patientName}
                            </CardTitle>
                            <div className="flex items-center gap-4 mt-2 text-sm">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {code.location.building}, Floor {code.location.floor}, Room {code.location.room}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {duration} minutes
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(code.status)}>
                            {code.status.toUpperCase()}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <Label className="text-sm font-medium">Response Team</Label>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Team Member</TableHead>
                                  <TableHead>Role</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Response Time</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {code.responseTeam.map((member) => (
                                  <TableRow key={member.id}>
                                    <TableCell className="font-medium">{member.name}</TableCell>
                                    <TableCell>{member.role.replace('_', ' ')}</TableCell>
                                    <TableCell>
                                      <Badge className={getTeamMemberStatusColor(member.status)}>
                                        {member.status.replace('_', ' ').toUpperCase()}
                                      </Badge>
                                    </TableCell>
                                    <TableCell>
                                      {member.responseTime 
                                        ? `${Math.floor(member.responseTime / 60)}:${(member.responseTime % 60).toString().padStart(2, '0')}`
                                        : 'N/A'
                                      }
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              onClick={() => setSelectedCode(code)}
                            >
                              View Details
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setSelectedCode(code);
                                setIsReviewDialogOpen(true);
                              }}
                            >
                              Post-Event Review
                            </Button>
                            <Button
                              variant="default"
                              onClick={() => handleResolve(code.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Resolve
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Activate Code Blue Dialog */}
      <Dialog open={isActivateDialogOpen} onOpenChange={setIsActivateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Activate Code Blue</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="patient">Patient</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="p1">John Smith (P001)</SelectItem>
                  <SelectItem value="p2">Sarah Johnson (P002)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="building">Building</Label>
                <Input id="building" />
              </div>
              <div>
                <Label htmlFor="floor">Floor</Label>
                <Input id="floor" type="number" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="room">Room</Label>
                <Input id="room" />
              </div>
              <div>
                <Label htmlFor="bed">Bed (Optional)</Label>
                <Input id="bed" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsActivateDialogOpen(false)}>
                Cancel
              </Button>
              <Button 
                variant="destructive"
                onClick={() => {
                  // In real app, this would trigger alerts
                  setIsActivateDialogOpen(false);
                }}
              >
                <Bell className="h-4 w-4 mr-2" />
                Activate Code Blue
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Post-Event Review Dialog */}
      <Dialog open={isReviewDialogOpen} onOpenChange={setIsReviewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Post-Event Review</DialogTitle>
          </DialogHeader>
          {selectedCode && (
            <div className="space-y-4">
              <div>
                <Label>Patient</Label>
                <p className="font-medium">{selectedCode.patientName}</p>
              </div>
              <div>
                <Label htmlFor="outcome">Outcome</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select outcome" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="survived">Survived</SelectItem>
                    <SelectItem value="deceased">Deceased</SelectItem>
                    <SelectItem value="transferred">Transferred</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="findings">Findings</Label>
                <Textarea id="findings" rows={4} />
              </div>
              <div>
                <Label htmlFor="recommendations">Recommendations</Label>
                <Textarea id="recommendations" rows={4} />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsReviewDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsReviewDialogOpen(false)}>
                  Save Review
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

