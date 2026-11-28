'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';
import { useDataTranslation } from '@/utils/dataTranslation';
import { 
  User, 
  Calendar, 
  FileText, 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Edit,
  AlertCircle,
  Clock,
  Shield,
  Stethoscope,
  Activity,
  TrendingUp,
  Users,
  ChevronRight,
  Plus,
  Download,
  Eye,
  MessageSquare,
  Bell,
  Star,
  Award,
  Zap
} from 'lucide-react';

interface PatientData {
  id: string;
  name: string;
  age: number;
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  insurance: string;
  status: 'active' | 'inactive';
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  medicalInfo: {
    allergies: string[];
    medications: string[];
    conditions: string[];
  };
  appointments: Array<{
    date: string;
    time: string;
    type: string;
    status: string;
    provider: string;
  }>;
  documents: Array<{
    name: string;
    type: string;
    date: string;
  }>;
  nextAppointment?: string | null;
  totalVisits?: number;
  outstandingBalance?: number;
  riskLevel?: 'low' | 'medium' | 'high';
  preferredProvider?: string;
}

interface PatientDashboardProps {
  patient: PatientData;
  onEdit: () => void;
  onScheduleAppointment: () => void;
  onViewMedicalHistory: () => void;
  onVitalSigns: () => void;
  onProgressNotes: () => void;
  onTreatmentPlan: () => void;
  onSendMessage: () => void;
  onVerifyCoverage: () => void;
  onDownloadCard: () => void;
  onUploadDocument: () => void;
  onViewDocument: (documentName: string) => void;
  onDownloadDocument: (documentName: string) => void;
}

export function PatientDashboard({ 
  patient, 
  onEdit, 
  onScheduleAppointment, 
  onViewMedicalHistory,
  onVitalSigns,
  onProgressNotes,
  onTreatmentPlan,
  onSendMessage,
  onVerifyCoverage,
  onDownloadCard,
  onUploadDocument,
  onViewDocument,
  onDownloadDocument
}: PatientDashboardProps) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const { translatePatientData } = useDataTranslation();
  
  // Translate patient data
  const translatedPatient = translatePatientData(patient);
  
  const upcomingAppointments = translatedPatient.appointments
    .filter(apt => new Date(apt.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  const recentDocuments = patient.documents
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getRiskColor = (riskLevel?: string) => {
    switch (riskLevel) {
      case 'high': return 'bg-secondary text-red-800 border-border';
      case 'medium': return 'bg-secondary text-yellow-800 border-border';
      case 'low': return 'bg-secondary text-green-800 border-border';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-secondary text-emerald-800 border-border';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-card">
      <div className="space-y-8 p-6">
        {/* Enhanced Patient Header */}
        <Card className="border-0 shadow-xl bg-card">
          <CardContent className="p-8">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-6">
                <div className="relative">
                  <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                    <AvatarFallback className="bg-card text-white text-2xl font-bold">
                      {patient.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
                    <div className={`h-4 w-4 rounded-full ${patient.status === 'active' ? 'bg-primary' : 'bg-gray-400'}`}></div>
                  </div>
              </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h1 className="text-3xl font-bold text-gray-900">{patient.name}</h1>
                    <Badge className={`${getStatusColor(patient.status)} border font-semibold`}>
                    {patient.status}
                  </Badge>
                    {patient.riskLevel && (
                      <Badge className={`${getRiskColor(patient.riskLevel)} border font-semibold`}>
                        {patient.riskLevel} risk
                      </Badge>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                      <p className="text-xs font-medium text-gray-600 ">Patient ID</p>
                      <p className="text-lg font-semibold text-gray-900">{patient.id}</p>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                      <p className="text-xs font-medium text-gray-600 ">Age</p>
                      <p className="text-lg font-semibold text-gray-900">{patient.age} years</p>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                      <p className="text-xs font-medium text-gray-600 ">DOB</p>
                      <p className="text-lg font-semibold text-gray-900">{patient.dateOfBirth}</p>
                    </div>
                    <div className="bg-white/70 backdrop-blur-sm rounded-lg p-3 border border-white/50">
                      <p className="text-xs font-medium text-gray-600 ">Total Visits</p>
                      <p className="text-lg font-semibold text-gray-900">{patient.totalVisits || 0}</p>
                    </div>
                  </div>

                  {patient.outstandingBalance && patient.outstandingBalance > 0 && (
                    <div className="bg-secondary border border-border rounded-lg p-3 flex items-center space-x-2">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                      <span className="text-sm font-medium text-red-800">
                        Outstanding Balance: ${patient.outstandingBalance.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col space-y-3">
                <Button 
                  variant="outline" 
                  onClick={onEdit}
                  className="bg-white/80 backdrop-blur-sm border-border hover:bg-secondary text-blue-700"
                >
                <Edit className="h-4 w-4 mr-2" />
                Edit Patient
              </Button>
                <Button 
                  onClick={onScheduleAppointment}
                  className="bg-card hover: hover: text-white shadow-lg"
                >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Appointment
              </Button>
            </div>
          </div>
          </CardContent>
      </Card>

        {/* Enhanced Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enhanced Contact Information */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-card text-white rounded-t-lg">
              <CardTitle className="flex items-center text-lg">
                <Users className="h-5 w-5 mr-2" />
                Contact Information
              </CardTitle>
          </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                  <div className="bg-secondary p-2 rounded-lg">
                    <Phone className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{patient.phone}</p>
                    <p className="text-xs text-gray-600">Primary Phone</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-secondary rounded-lg">
                  <div className="bg-secondary p-2 rounded-lg">
                    <Mail className="h-4 w-4 text-green-600" />
            </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{patient.email}</p>
                    <p className="text-xs text-gray-600">Email Address</p>
            </div>
            </div>
            
                <div className="flex items-start space-x-3 p-3 bg-secondary rounded-lg">
                  <div className="bg-secondary p-2 rounded-lg">
                    <MapPin className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{patient.address}</p>
                    <p className="text-xs text-gray-600">Home Address</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <AlertCircle className="h-4 w-4 mr-2 text-orange-500" />
                  Emergency Contact
                </h4>
                <div className="bg-secondary p-4 rounded-lg border border-border">
                  <p className="font-medium text-gray-900">{patient.emergencyContact.name}</p>
                  <p className="text-sm text-gray-600">{patient.emergencyContact.phone}</p>
                  <p className="text-xs text-orange-600 font-medium">{patient.emergencyContact.relation}</p>
              </div>
            </div>
          </CardContent>
        </Card>

          {/* Enhanced Insurance Information */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-card text-white rounded-t-lg">
              <CardTitle className="flex items-center text-lg">
                <Shield className="h-5 w-5 mr-2" />
                Insurance & Billing
              </CardTitle>
          </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-4">
                <div className="bg-secondary p-4 rounded-lg border border-border">
                  <p className="text-sm font-medium text-gray-600 mb-1">Primary Insurance</p>
                  <p className="text-lg font-semibold text-gray-900">{patient.insurance}</p>
                  {patient.preferredProvider && (
                    <p className="text-xs text-emerald-600 mt-1">Provider: {patient.preferredProvider}</p>
                  )}
                </div>
                
                {patient.nextAppointment && (
                  <div className="bg-secondary p-4 rounded-lg border border-border">
                    <div className="flex items-center justify-between">
              <div>
                        <p className="text-sm font-medium text-blue-800">Next Appointment</p>
                        <p className="text-sm text-blue-600">{patient.nextAppointment}</p>
                      </div>
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full bg-white hover:bg-secondary border-border text-emerald-700"
                  onClick={onVerifyCoverage}
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Verify Coverage
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full bg-white hover:bg-secondary border-border text-blue-700"
                  onClick={onDownloadCard}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Download Card
                </Button>
            </div>
          </CardContent>
        </Card>

          {/* Enhanced Quick Actions */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="bg-card text-white rounded-t-lg">
              <CardTitle className="flex items-center text-lg">
                <Zap className="h-5 w-5 mr-2" />
                Quick Actions
              </CardTitle>
          </CardHeader>
            <CardContent className="p-6 space-y-3">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-white hover:bg-secondary border-border text-purple-700"
                onClick={onViewMedicalHistory}
              >
                <FileText className="h-4 w-4 mr-3" />
              Medical History
                <ChevronRight className="h-4 w-4 ml-auto" />
            </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-white hover:bg-secondary border-border text-red-700"
                onClick={onVitalSigns}
              >
                <Heart className="h-4 w-4 mr-3" />
                Vital Signs
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-white hover:bg-secondary border-border text-blue-700"
                onClick={onProgressNotes}
              >
                <FileText className="h-4 w-4 mr-3" />
                Progress Notes
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-white hover:bg-secondary border-border text-green-700"
                onClick={onTreatmentPlan}
              >
                <Calendar className="h-4 w-4 mr-3" />
                Treatment Plan
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full justify-start bg-white hover:bg-secondary border-border text-orange-700"
                onClick={onSendMessage}
              >
                <MessageSquare className="h-4 w-4 mr-3" />
                Send Message
                <ChevronRight className="h-4 w-4 ml-auto" />
              </Button>
          </CardContent>
        </Card>
      </div>

        {/* Enhanced Detailed Information Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white shadow-lg border border-gray-200 p-1 rounded-xl">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-6"
            >
              <Activity className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="appointments"
              className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-6"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Appointments
            </TabsTrigger>
            <TabsTrigger 
              value="medical"
              className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-6"
            >
              <Stethoscope className="h-4 w-4 mr-2" />
              Medical Info
            </TabsTrigger>
            <TabsTrigger 
              value="documents"
              className="data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg px-6"
            >
              <FileText className="h-4 w-4 mr-2" />
              Documents
            </TabsTrigger>
        </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enhanced Upcoming Appointments */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-card text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-lg">
                  <Calendar className="h-5 w-5 mr-2" />
                  Upcoming Appointments
                </CardTitle>
              </CardHeader>
                <CardContent className="p-6">
                {upcomingAppointments.length > 0 ? (
                    <div className="space-y-4">
                    {upcomingAppointments.map((appointment, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
                          <div className="flex items-start space-x-3">
                            <div className="bg-secondary p-2 rounded-lg">
                              <Calendar className="h-4 w-4 text-blue-600" />
                            </div>
                        <div>
                              <p className="font-semibold text-gray-900">{appointment.type}</p>
                              <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
                              <p className="text-xs text-blue-600">{appointment.provider}</p>
                            </div>
                        </div>
                          <Badge className={`${appointment.status === 'confirmed' ? 'bg-secondary text-emerald-800' : 'bg-secondary text-yellow-800'} border-0`}>
                          {appointment.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                    <div className="text-center py-8">
                      <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Clock className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 font-medium">No upcoming appointments</p>
                      <p className="text-sm text-gray-400">Schedule an appointment to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>

              {/* Enhanced Medical Alerts */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-card text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-lg">
                  <AlertCircle className={cn("h-5 w-5", isRTL ? "ml-2" : "mr-2")} />
                  {t('patient.medicalAlerts')}
                </CardTitle>
              </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                  {patient.medicalInfo.allergies.length > 0 && (
                      <div className="p-4 bg-secondary border border-border rounded-xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <AlertCircle className="h-4 w-4 text-red-600" />
                          <p className="font-semibold text-red-800">{t('patient.allergies')}</p>
                        </div>
                        <p className="text-sm text-red-700">{translatedPatient.medicalInfo.allergies.join(', ')}</p>
                    </div>
                  )}
                  
                  {translatedPatient.medicalInfo.conditions.length > 0 && (
                      <div className="p-4 bg-secondary border border-border rounded-xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <Stethoscope className="h-4 w-4 text-yellow-600" />
                          <p className="font-semibold text-yellow-800">{t('patient.medicalConditions')}</p>
                        </div>
                        <p className="text-sm text-yellow-700">{translatedPatient.medicalInfo.conditions.slice(0, 3).join(', ')}</p>
                      {translatedPatient.medicalInfo.conditions.length > 3 && (
                          <p className="text-xs text-yellow-600 mt-1">+{translatedPatient.medicalInfo.conditions.length - 3} {t('common.more')}</p>
                      )}
                    </div>
                  )}
                  
                  {patient.medicalInfo.medications.length > 0 && (
                      <div className="p-4 bg-secondary border border-border rounded-xl">
                        <div className="flex items-center space-x-2 mb-2">
                          <Heart className="h-4 w-4 text-blue-600" />
                          <p className="font-semibold text-blue-800">Current Medications</p>
                        </div>
                        <p className="text-sm text-blue-700">{patient.medicalInfo.medications.slice(0, 2).join(', ')}</p>
                      {patient.medicalInfo.medications.length > 2 && (
                          <p className="text-xs text-blue-600 mt-1">+{patient.medicalInfo.medications.length - 2} more</p>
                      )}
                    </div>
                  )}

                    {patient.medicalInfo.allergies.length === 0 && patient.medicalInfo.conditions.length === 0 && patient.medicalInfo.medications.length === 0 && (
                      <div className="text-center py-8">
                        <div className="bg-secondary rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                          <Award className="h-8 w-8 text-green-600" />
                        </div>
                        <p className="text-gray-500 font-medium">No medical alerts</p>
                        <p className="text-sm text-gray-400">Patient has no known allergies, conditions, or medications</p>
                      </div>
                    )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="appointments">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-card text-white rounded-t-lg">
                <CardTitle className="flex items-center text-lg">
                  <Calendar className="h-5 w-5 mr-2" />
                  Appointment History
                </CardTitle>
            </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                {patient.appointments.map((appointment, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex items-start space-x-3">
                        <div className="bg-secondary p-2 rounded-lg">
                          <Calendar className="h-4 w-4 text-blue-600" />
                        </div>
                    <div>
                          <p className="font-semibold text-gray-900">{appointment.type}</p>
                      <p className="text-sm text-gray-600">{appointment.date} at {appointment.time}</p>
                      <p className="text-sm text-gray-500">with {appointment.provider}</p>
                    </div>
                      </div>
                      <Badge className={`${appointment.status === 'completed' ? 'bg-secondary text-emerald-800' : 'bg-secondary text-yellow-800'} border-0`}>
                      {appointment.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="medical">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-card text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-lg">
                    <AlertCircle className="h-5 w-5 mr-2" />
                    Allergies
                  </CardTitle>
              </CardHeader>
                <CardContent className="p-6">
                {patient.medicalInfo.allergies.length > 0 ? (
                    <div className="space-y-3">
                    {patient.medicalInfo.allergies.map((allergy, index) => (
                        <Badge key={index} variant="destructive" className="mr-2 mb-2 bg-secondary text-red-800 border-border">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                ) : (
                    <div className="text-center py-8">
                      <div className="bg-secondary rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Award className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-gray-500 font-medium">No known allergies</p>
                    </div>
                )}
              </CardContent>
            </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-card text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-lg">
                    <Heart className="h-5 w-5 mr-2" />
                    Current Medications
                  </CardTitle>
              </CardHeader>
                <CardContent className="p-6">
                {patient.medicalInfo.medications.length > 0 ? (
                    <div className="space-y-3">
                    {patient.medicalInfo.medications.map((medication, index) => (
                        <div key={index} className="text-sm p-3 bg-secondary border border-border rounded-lg">
                        {medication}
                      </div>
                    ))}
                  </div>
                ) : (
                    <div className="text-center py-8">
                      <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Heart className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-gray-500 font-medium">No current medications</p>
                    </div>
                )}
              </CardContent>
            </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader className="bg-card text-white rounded-t-lg">
                  <CardTitle className="flex items-center text-lg">
                    <Stethoscope className="h-5 w-5 mr-2" />
                    Medical Conditions
                  </CardTitle>
              </CardHeader>
                <CardContent className="p-6">
                {patient.medicalInfo.conditions.length > 0 ? (
                    <div className="space-y-3">
                    {patient.medicalInfo.conditions.map((condition, index) => (
                        <div key={index} className="text-sm p-3 bg-secondary border border-border rounded-lg">
                        {condition}
                      </div>
                    ))}
                  </div>
                ) : (
                    <div className="text-center py-8">
                      <div className="bg-secondary rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Award className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-gray-500 font-medium">No known conditions</p>
                    </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="documents">
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-card text-white rounded-t-lg">
                <CardTitle className="flex items-center justify-between text-lg">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-2" />
                    Patient Documents
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    onClick={onUploadDocument}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                </CardTitle>
            </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                {recentDocuments.map((document, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="bg-secondary p-3 rounded-lg">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                      <div>
                          <p className="font-semibold text-gray-900">{document.name}</p>
                          <p className="text-sm text-gray-600">{document.type} • {document.date}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-blue-600 hover:bg-secondary"
                          onClick={() => onViewDocument(document.name)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-600 hover:bg-gray-50"
                          onClick={() => onDownloadDocument(document.name)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}