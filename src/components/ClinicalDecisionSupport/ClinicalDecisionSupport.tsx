'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  Calculator, 
  TrendingUp,
  FileText,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Target,
  Activity
} from 'lucide-react';
import { ClinicalRecommendation, RiskCalculator, RiskAssessment } from '@/entities/ClinicalDecisionSupport';

export default function ClinicalDecisionSupport() {
  const [selectedCalculator, setSelectedCalculator] = useState<string | null>(null);
  const [calculatorInputs, setCalculatorInputs] = useState<{ [key: string]: any }>({});
  const [recommendations, setRecommendations] = useState<ClinicalRecommendation[]>([]);
  const [assessments, setAssessments] = useState<RiskAssessment[]>([]);

  // Mock calculators
  const calculators: RiskCalculator[] = [
    {
      id: '1',
      name: 'CHADS2-VASc Score',
      description: 'Stroke risk in atrial fibrillation',
      category: 'cardiovascular',
      inputs: [
        { id: 'age', name: 'age', type: 'number', label: 'Age', required: true, min: 0, max: 120 },
        { id: 'female', name: 'female', type: 'boolean', label: 'Female', required: false },
        { id: 'chf', name: 'chf', type: 'boolean', label: 'Congestive Heart Failure', required: false },
        { id: 'hypertension', name: 'hypertension', type: 'boolean', label: 'Hypertension', required: false },
        { id: 'stroke', name: 'stroke', type: 'boolean', label: 'Previous Stroke/TIA', required: false },
        { id: 'vascular', name: 'vascular', type: 'boolean', label: 'Vascular Disease', required: false },
        { id: 'diabetes', name: 'diabetes', type: 'boolean', label: 'Diabetes', required: false }
      ],
      outputs: [
        {
          id: 'score',
          name: 'score',
          type: 'score',
          label: 'CHADS2-VASc Score',
          interpretation: {
            '0': 'Low risk - No anticoagulation needed',
            '1': 'Low risk - Consider anticoagulation',
            '2-4': 'Moderate risk - Anticoagulation recommended',
            '5+': 'High risk - Anticoagulation strongly recommended'
          }
        }
      ],
      references: ['European Heart Journal 2010']
    },
    {
      id: '2',
      name: 'TIMI Risk Score',
      description: 'Risk of death/MI in unstable angina/NSTEMI',
      category: 'cardiovascular',
      inputs: [
        { id: 'age65', name: 'age65', type: 'boolean', label: 'Age ≥ 65', required: false },
        { id: 'risk_factors', name: 'risk_factors', type: 'number', label: 'Risk Factors (≥3)', required: false, min: 0, max: 10 },
        { id: 'stenosis', name: 'stenosis', type: 'boolean', label: 'Known CAD (≥50% stenosis)', required: false },
        { id: 'aspirin', name: 'aspirin', type: 'boolean', label: 'Aspirin use in last 7 days', required: false },
        { id: 'elevated_enzymes', name: 'elevated_enzymes', type: 'boolean', label: 'Elevated cardiac enzymes', required: false },
        { id: 'st_depression', name: 'st_depression', type: 'boolean', label: 'ST depression ≥0.5mm', required: false }
      ],
      outputs: [
        {
          id: 'score',
          name: 'score',
          type: 'score',
          label: 'TIMI Risk Score',
          interpretation: {
            '0-1': 'Low risk - 3.0% risk of death/MI at 14 days',
            '2': 'Low risk - 3.0% risk',
            '3-4': 'Intermediate risk - 5.4% risk',
            '5-7': 'High risk - 12.5% risk'
          }
        }
      ],
      references: ['JAMA 2000']
    }
  ];

  const mockRecommendations: ClinicalRecommendation[] = [
    {
      id: '1',
      patientId: 'P001',
      type: 'therapeutic',
      title: 'Anticoagulation for Atrial Fibrillation',
      description: 'Patient with CHADS2-VASc score of 4 should be on anticoagulation',
      evidenceLevel: 'A',
      recommendation: 'Start warfarin or DOAC (apixaban, rivaroxaban, or dabigatran)',
      rationale: 'High risk of stroke based on CHADS2-VASc score. Anticoagulation reduces stroke risk by 64%.',
      references: ['AHA/ACC/HRS Guidelines 2019'],
      applicable: true,
      dismissed: false,
      createdAt: new Date()
    },
    {
      id: '2',
      patientId: 'P001',
      type: 'preventive',
      title: 'Statin Therapy',
      description: 'Patient with cardiovascular risk factors should be on statin',
      evidenceLevel: 'A',
      recommendation: 'Start atorvastatin 40mg daily',
      rationale: 'Primary prevention in patient with diabetes and hypertension',
      references: ['ACC/AHA Cholesterol Guidelines 2018'],
      applicable: true,
      dismissed: false,
      createdAt: new Date()
    }
  ];

  const handleCalculate = () => {
    if (!selectedCalculator) return;
    
    const calculator = calculators.find(c => c.id === selectedCalculator);
    if (!calculator) return;

    // Simple calculation logic (in real app, this would be more sophisticated)
    let score = 0;
    if (calculator.id === '1') {
      // CHADS2-VASc calculation
      if (calculatorInputs.age >= 75) score += 2;
      else if (calculatorInputs.age >= 65) score += 1;
      if (calculatorInputs.female) score += 1;
      if (calculatorInputs.chf) score += 1;
      if (calculatorInputs.hypertension) score += 1;
      if (calculatorInputs.stroke) score += 2;
      if (calculatorInputs.vascular) score += 1;
      if (calculatorInputs.diabetes) score += 1;
    }

    const assessment: RiskAssessment = {
      id: Date.now().toString(),
      patientId: 'P001',
      calculatorId: calculator.id,
      calculatorName: calculator.name,
      inputs: calculatorInputs,
      results: { score },
      calculatedAt: new Date(),
      calculatedBy: 'Current User',
      interpretation: calculator.outputs[0].interpretation[score.toString()] || 'See interpretation guide',
      recommendations: []
    };

    setAssessments([...assessments, assessment]);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Calculators</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{calculators.length}</div>
            <p className="text-xs text-muted-foreground">Risk calculators</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Recommendations</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockRecommendations.filter(r => !r.dismissed).length}
            </div>
            <p className="text-xs text-muted-foreground">For current patients</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Assessments</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assessments.length}</div>
            <p className="text-xs text-muted-foreground">Calculated today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Evidence Level A</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockRecommendations.filter(r => r.evidenceLevel === 'A').length}
            </div>
            <p className="text-xs text-muted-foreground">Strong recommendations</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calculators" className="w-full">
        <TabsList>
          <TabsTrigger value="calculators">Risk Calculators</TabsTrigger>
          <TabsTrigger value="recommendations">Clinical Recommendations</TabsTrigger>
          <TabsTrigger value="assessments">Risk Assessments</TabsTrigger>
        </TabsList>

        <TabsContent value="calculators" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Select Risk Calculator</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Select value={selectedCalculator || ''} onValueChange={setSelectedCalculator}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a calculator" />
                  </SelectTrigger>
                  <SelectContent>
                    {calculators.map((calc) => (
                      <SelectItem key={calc.id} value={calc.id}>
                        {calc.name} - {calc.description}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedCalculator && (
                  <div className="space-y-4">
                    {calculators
                      .find(c => c.id === selectedCalculator)
                      ?.inputs.map((input) => (
                        <div key={input.id}>
                          <Label htmlFor={input.id}>{input.label}</Label>
                          {input.type === 'boolean' ? (
                            <Select
                              value={calculatorInputs[input.name]?.toString() || ''}
                              onValueChange={(value) =>
                                setCalculatorInputs({
                                  ...calculatorInputs,
                                  [input.name]: value === 'true'
                                })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Yes</SelectItem>
                                <SelectItem value="false">No</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input
                              id={input.id}
                              type={input.type}
                              value={calculatorInputs[input.name] || ''}
                              onChange={(e) =>
                                setCalculatorInputs({
                                  ...calculatorInputs,
                                  [input.name]: input.type === 'number' 
                                    ? parseFloat(e.target.value) || 0
                                    : e.target.value
                                })
                              }
                              min={input.min}
                              max={input.max}
                            />
                          )}
                        </div>
                      ))}
                    <Button onClick={handleCalculate} className="w-full">
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Risk
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Clinical Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Evidence</TableHead>
                    <TableHead>Recommendation</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockRecommendations
                    .filter(r => !r.dismissed)
                    .map((rec) => (
                      <TableRow key={rec.id}>
                        <TableCell>
                          <Badge variant="outline">{rec.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{rec.title}</p>
                            <p className="text-sm text-muted-foreground">{rec.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={
                            rec.evidenceLevel === 'A' 
                              ? 'bg-primary text-white'
                              : rec.evidenceLevel === 'B'
                              ? 'bg-primary text-white'
                              : 'bg-primary text-black'
                          }>
                            Level {rec.evidenceLevel}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-md">{rec.recommendation}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                // View details
                              }}
                            >
                              View
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setRecommendations(prev =>
                                  prev.map(r =>
                                    r.id === rec.id ? { ...r, dismissed: true } : r
                                  )
                                );
                              }}
                            >
                              Dismiss
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assessments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Risk Assessments</CardTitle>
            </CardHeader>
            <CardContent>
              {assessments.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No assessments calculated yet
                </div>
              ) : (
                <div className="space-y-4">
                  {assessments.map((assessment) => (
                    <Card key={assessment.id}>
                      <CardHeader>
                        <CardTitle>{assessment.calculatorName}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div>
                            <Label>Score</Label>
                            <p className="text-2xl font-bold">{assessment.results.score}</p>
                          </div>
                          <div>
                            <Label>Interpretation</Label>
                            <p className="font-medium">{assessment.interpretation}</p>
                          </div>
                          <div>
                            <Label>Calculated</Label>
                            <p className="text-sm text-muted-foreground">
                              {assessment.calculatedAt.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

