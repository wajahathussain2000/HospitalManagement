'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Target, 
  TrendingUp,
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Activity,
  FileText,
  Users
} from 'lucide-react';
import { HEDISMeasure, ReadmissionTracking, PatientSafetyIndicator, QualityScorecard } from '@/entities/QualityMetrics';

export default function QualityMetrics() {
  const [hedisMeasures, setHedisMeasures] = useState<HEDISMeasure[]>([]);
  const [readmissions, setReadmissions] = useState<ReadmissionTracking[]>([]);
  const [safetyIndicators, setSafetyIndicators] = useState<PatientSafetyIndicator[]>([]);
  const [scorecards, setScorecards] = useState<QualityScorecard[]>([]);

  useEffect(() => {
    const mockHEDIS: HEDISMeasure[] = [
      {
        id: '1',
        name: 'Breast Cancer Screening',
        category: 'cancer_screening',
        description: 'Women 50-74 years who had a mammogram',
        numerator: 850,
        denominator: 1000,
        rate: 85,
        target: 80,
        metTarget: true,
        period: {
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31')
        },
        lastCalculated: new Date()
      }
    ];
    setHedisMeasures(mockHEDIS);

    const mockSafety: PatientSafetyIndicator[] = [
      {
        id: '1',
        name: 'Falls',
        category: 'falls',
        description: 'Patient falls per 1000 patient days',
        occurrences: 5,
        denominator: 10000,
        rate: 0.5,
        severity: 'minor',
        period: {
          startDate: new Date('2024-01-01'),
          endDate: new Date('2024-12-31')
        },
        trend: 'improving',
        benchmark: 0.8,
        comparedToBenchmark: 'better',
        lastUpdated: new Date()
      }
    ];
    setSafetyIndicators(mockSafety);
  }, []);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Quality Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.5</div>
            <p className="text-xs text-muted-foreground">Out of 100</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">HEDIS Measures</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {hedisMeasures.filter(m => m.metTarget).length}/{hedisMeasures.length}
            </div>
            <p className="text-xs text-muted-foreground">Meeting targets</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Readmission Rate</CardTitle>
            <TrendingDown className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">8.2%</div>
            <p className="text-xs text-muted-foreground">Below target (10%)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Safety Events</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{safetyIndicators.length}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="hedis" className="w-full">
        <TabsList>
          <TabsTrigger value="hedis">HEDIS Measures</TabsTrigger>
          <TabsTrigger value="readmissions">Readmissions</TabsTrigger>
          <TabsTrigger value="safety">Safety Indicators</TabsTrigger>
          <TabsTrigger value="scorecards">Quality Scorecards</TabsTrigger>
        </TabsList>

        <TabsContent value="hedis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>HEDIS Measures</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Measure</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {hedisMeasures.map((measure) => (
                    <TableRow key={measure.id}>
                      <TableCell className="font-medium">{measure.name}</TableCell>
                      <TableCell>{measure.rate}%</TableCell>
                      <TableCell>{measure.target}%</TableCell>
                      <TableCell>
                        <Badge className={measure.metTarget ? 'bg-secondary text-green-800' : 'bg-secondary text-red-800'}>
                          {measure.metTarget ? 'Met' : 'Not Met'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="readmissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Readmission Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Readmission tracking data will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="safety" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Patient Safety Indicators</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Indicator</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Benchmark</TableHead>
                    <TableHead>Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {safetyIndicators.map((indicator) => (
                    <TableRow key={indicator.id}>
                      <TableCell className="font-medium">{indicator.name}</TableCell>
                      <TableCell>{indicator.rate}</TableCell>
                      <TableCell>{indicator.benchmark}</TableCell>
                      <TableCell>
                        <Badge className={
                          indicator.trend === 'improving' ? 'bg-secondary text-green-800' :
                          indicator.trend === 'worsening' ? 'bg-secondary text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {indicator.trend}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scorecards" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quality Scorecards</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                Quality scorecards will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

