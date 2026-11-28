'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  ClipboardCheck, 
  CheckCircle,
  Clock,
  Home,
  Phone
} from 'lucide-react';
import { DischargePlan } from '@/entities/CarePlans';

export default function DischargePlanning() {
  const [dischargePlans, setDischargePlans] = useState<DischargePlan[]>([]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Discharge Planning</CardTitle>
            <Button>
              <ClipboardCheck className="h-4 w-4 mr-2" />
              Create Discharge Plan
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Discharge Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Checklist Progress</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dischargePlans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No discharge plans found
                  </TableCell>
                </TableRow>
              ) : (
                dischargePlans.map((plan) => {
                  const completedItems = plan.checklist.filter(item => item.completed).length;
                  const totalItems = plan.checklist.length;
                  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
                  
                  return (
                    <TableRow key={plan.id}>
                      <TableCell className="font-medium">{plan.patientName}</TableCell>
                      <TableCell>{plan.dischargeDate.toLocaleDateString()}</TableCell>
                      <TableCell>{plan.dischargeType.replace('_', ' ')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-sm">{completedItems}/{totalItems}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={plan.completed ? 'bg-secondary text-green-800' : 'bg-secondary text-yellow-800'}>
                          {plan.completed ? 'Completed' : 'In Progress'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">View</Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

