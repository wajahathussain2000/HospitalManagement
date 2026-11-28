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
  Pill, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  Search,
  Scan,
  Shield,
  Activity,
  FileText,
  User,
  Clock,
  TrendingUp
} from 'lucide-react';
import { 
  DrugInteraction, 
  Allergy, 
  MedicationReconciliation,
  MedicationAdministration,
  DrugInteractionCheck
} from '@/entities/MedicationSafety';
import { format } from 'date-fns';

export default function MedicationSafetyDashboard() {
  const [interactions, setInteractions] = useState<DrugInteraction[]>([]);
  const [allergies, setAllergies] = useState<Allergy[]>([]);
  const [reconciliations, setReconciliations] = useState<MedicationReconciliation[]>([]);
  const [administrations, setAdministrations] = useState<MedicationAdministration[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [isCheckDialogOpen, setIsCheckDialogOpen] = useState(false);
  const [isReconciliationDialogOpen, setIsReconciliationDialogOpen] = useState(false);
  const [medicationsToCheck, setMedicationsToCheck] = useState<string[]>([]);

  // Mock data
  useEffect(() => {
    const mockInteractions: DrugInteraction[] = [
      {
        id: '1',
        drug1: 'Warfarin',
        drug2: 'Aspirin',
        severity: 'major',
        description: 'Increased risk of bleeding',
        clinicalSignificance: 'Both medications increase bleeding risk. Concurrent use significantly increases the risk of serious bleeding events.',
        management: 'Monitor closely for signs of bleeding. Consider alternative antiplatelet therapy or adjust warfarin dose.',
        references: ['Drug Interaction Database v2.1']
      },
      {
        id: '2',
        drug1: 'Metformin',
        drug2: 'Contrast Dye',
        severity: 'major',
        description: 'Risk of lactic acidosis',
        clinicalSignificance: 'Contrast agents can cause acute kidney injury, increasing risk of metformin-induced lactic acidosis.',
        management: 'Discontinue metformin 48 hours before contrast study and resume 48 hours after if renal function is normal.',
        references: ['FDA Drug Safety Communication']
      }
    ];
    setInteractions(mockInteractions);

    const mockAllergies: Allergy[] = [
      {
        id: '1',
        patientId: 'P001',
        allergen: 'Penicillin',
        allergenType: 'medication',
        reaction: 'Rash, hives',
        severity: 'moderate',
        verified: true,
        verifiedBy: 'Dr. Smith',
        verifiedAt: new Date('2023-01-15'),
        createdAt: new Date('2023-01-15'),
        updatedAt: new Date('2023-01-15')
      },
      {
        id: '2',
        patientId: 'P001',
        allergen: 'Sulfa drugs',
        allergenType: 'medication',
        reaction: 'Anaphylaxis',
        severity: 'life_threatening',
        verified: true,
        verifiedBy: 'Dr. Smith',
        verifiedAt: new Date('2023-01-15'),
        createdAt: new Date('2023-01-15'),
        updatedAt: new Date('2023-01-15')
      }
    ];
    setAllergies(mockAllergies);
  }, []);

  const handleCheckInteractions = () => {
    setIsCheckDialogOpen(true);
  };

  const handleBarcodeScan = () => {
    // In real app, this would trigger barcode scanner
    alert('Barcode scanner would be activated here');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'contraindicated':
        return 'bg-red-500 text-white';
      case 'major':
        return 'bg-primary text-white';
      case 'moderate':
        return 'bg-primary text-black';
      case 'minor':
        return 'bg-primary text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getSeverityLabel = (severity: string) => {
    return severity.charAt(0).toUpperCase() + severity.slice(1);
  };

  const criticalInteractions = interactions.filter(i => 
    i.severity === 'contraindicated' || i.severity === 'major'
  ).length;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Drug Interactions</CardTitle>
            <Pill className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{interactions.length}</div>
            <p className="text-xs text-muted-foreground">
              {criticalInteractions} critical
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Allergies Recorded</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{allergies.length}</div>
            <p className="text-xs text-muted-foreground">
              Across all patients
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reconciliations</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reconciliations.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Safety Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98%</div>
            <p className="text-xs text-muted-foreground">
              Medication safety compliance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button onClick={handleCheckInteractions}>
              <Search className="h-4 w-4 mr-2" />
              Check Drug Interactions
            </Button>
            <Button onClick={handleBarcodeScan} variant="outline">
              <Scan className="h-4 w-4 mr-2" />
              Scan Barcode
            </Button>
            <Button onClick={() => setIsReconciliationDialogOpen(true)} variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Medication Reconciliation
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Drug Interactions */}
      <Card>
        <CardHeader>
          <CardTitle>Drug Interactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Drug 1</TableHead>
                <TableHead>Drug 2</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Management</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {interactions.map((interaction) => (
                <TableRow key={interaction.id}>
                  <TableCell className="font-medium">{interaction.drug1}</TableCell>
                  <TableCell className="font-medium">{interaction.drug2}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(interaction.severity)}>
                      {getSeverityLabel(interaction.severity)}
                    </Badge>
                  </TableCell>
                  <TableCell>{interaction.description}</TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        // Show details
                      }}
                    >
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Patient Allergies */}
      <Card>
        <CardHeader>
          <CardTitle>Patient Allergies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <Input
              placeholder="Search by patient ID..."
              className="w-full"
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Allergen</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Reaction</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Verified</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allergies.map((allergy) => (
                <TableRow key={allergy.id}>
                  <TableCell>{allergy.patientId}</TableCell>
                  <TableCell className="font-medium">{allergy.allergen}</TableCell>
                  <TableCell>{allergy.allergenType}</TableCell>
                  <TableCell>{allergy.reaction}</TableCell>
                  <TableCell>
                    <Badge className={
                      allergy.severity === 'life_threatening'
                        ? 'bg-red-500 text-white'
                        : allergy.severity === 'severe'
                        ? 'bg-primary text-white'
                        : 'bg-primary text-black'
                    }>
                      {allergy.severity.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {allergy.verified ? (
                      <Badge className="bg-secondary text-green-800">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge className="bg-secondary text-yellow-800">
                        Pending
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Drug Interaction Check Dialog */}
      <Dialog open={isCheckDialogOpen} onOpenChange={setIsCheckDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Check Drug Interactions</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="patient">Patient ID</Label>
              <Input id="patient" placeholder="Enter patient ID" />
            </div>
            <div>
              <Label>Medications</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select medication" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="warfarin">Warfarin</SelectItem>
                  <SelectItem value="aspirin">Aspirin</SelectItem>
                  <SelectItem value="metformin">Metformin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCheckDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // Check interactions
                setIsCheckDialogOpen(false);
              }}>
                Check Interactions
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

