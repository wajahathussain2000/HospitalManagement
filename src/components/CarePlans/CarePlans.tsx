'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { 
  ClipboardList, 
  Target,
  CheckCircle,
  Clock,
  TrendingUp
} from 'lucide-react';
import { CarePlan } from '@/entities/CarePlans';

export default function CarePlans() {
  const [carePlans, setCarePlans] = useState<CarePlan[]>([]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Care Plans</CardTitle>
            <Button>
              <ClipboardList className="h-4 w-4 mr-2" />
              Create Care Plan
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Condition</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Goals</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {carePlans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground">
                    No care plans found
                  </TableCell>
                </TableRow>
              ) : (
                carePlans.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell className="font-medium">{plan.patientName}</TableCell>
                    <TableCell>{plan.condition}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{plan.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={
                        plan.status === 'active' ? 'bg-secondary text-green-800' :
                        plan.status === 'completed' ? 'bg-secondary text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {plan.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{plan.goals.length}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">View</Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

