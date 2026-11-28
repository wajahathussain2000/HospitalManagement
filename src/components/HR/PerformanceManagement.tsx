'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Search, Download, Star, TrendingUp, TrendingDown, Target, Plus, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { PerformanceReview, ReviewType, ReviewStatus, KPIMetric, KPIStatus, RatingCategory } from '@/entities/HR';

export default function PerformanceManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedReview, setSelectedReview] = useState<PerformanceReview | null>(null);

  // Mock data
  const [performanceReviews] = useState<PerformanceReview[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      department: 'Cardiology',
      designation: 'Senior Cardiologist',
      reviewPeriod: '2024-Q1',
      reviewDate: '2024-03-31',
      reviewerId: 'HR001',
      reviewerName: 'HR Manager',
      reviewType: ReviewType.QUARTERLY,
      goals: [
        {
          id: '1',
          title: 'Increase patient satisfaction',
          description: 'Achieve 95% patient satisfaction rating',
          target: '95%',
          achieved: '97%',
          weight: 30,
          status: 'COMPLETED' as any,
          deadline: '2024-03-31'
        },
        {
          id: '2',
          title: 'Complete 200 consultations',
          description: 'Complete at least 200 patient consultations',
          target: '200',
          achieved: '215',
          weight: 40,
          status: 'COMPLETED' as any,
          deadline: '2024-03-31'
        }
      ],
      achievements: [
        'Exceeded patient satisfaction target',
        'Completed additional training in advanced cardiology',
        'Published research paper'
      ],
      areasForImprovement: [
        'Improve documentation timeliness',
        'Enhance team collaboration'
      ],
      ratings: [
        { category: RatingCategory.JOB_KNOWLEDGE, rating: 5, comments: 'Excellent knowledge' },
        { category: RatingCategory.QUALITY_OF_WORK, rating: 5, comments: 'High quality work' },
        { category: RatingCategory.PRODUCTIVITY, rating: 4, comments: 'Very productive' },
        { category: RatingCategory.COMMUNICATION, rating: 4, comments: 'Good communication skills' }
      ],
      overallRating: 4.5,
      comments: 'Outstanding performance this quarter',
      status: ReviewStatus.COMPLETED,
      nextReviewDate: '2024-06-30'
    },
    {
      id: '2',
      employeeId: 'EMP002',
      employeeName: 'Nurse Sarah Johnson',
      department: 'Emergency',
      designation: 'Registered Nurse',
      reviewPeriod: '2024-Q1',
      reviewDate: '2024-03-31',
      reviewerId: 'HR001',
      reviewerName: 'HR Manager',
      reviewType: ReviewType.QUARTERLY,
      goals: [
        {
          id: '1',
          title: 'Complete CPR certification',
          description: 'Renew CPR certification',
          target: 'Certified',
          achieved: 'Certified',
          weight: 20,
          status: 'COMPLETED' as any,
          deadline: '2024-03-31'
        }
      ],
      achievements: [
        'Renewed CPR certification',
        'Improved patient care documentation'
      ],
      areasForImprovement: [
        'Time management during peak hours'
      ],
      ratings: [
        { category: RatingCategory.JOB_KNOWLEDGE, rating: 4, comments: 'Good knowledge' },
        { category: RatingCategory.QUALITY_OF_WORK, rating: 4, comments: 'Consistent quality' },
        { category: RatingCategory.PRODUCTIVITY, rating: 3, comments: 'Can improve efficiency' }
      ],
      overallRating: 3.7,
      comments: 'Good performance with room for improvement',
      status: ReviewStatus.COMPLETED,
      nextReviewDate: '2024-06-30'
    }
  ]);

  const [kpiMetrics] = useState<KPIMetric[]>([
    {
      id: '1',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      metricName: 'Patient Consultations',
      category: 'PRODUCTIVITY' as any,
      target: 200,
      actual: 215,
      unit: 'consultations',
      period: '2024-Q1',
      status: 'EXCEEDED' as any,
      trend: 'UP' as any
    },
    {
      id: '2',
      employeeId: 'EMP001',
      employeeName: 'Dr. John Smith',
      metricName: 'Patient Satisfaction',
      category: 'CUSTOMER_SATISFACTION' as any,
      target: 95,
      actual: 97,
      unit: '%',
      period: '2024-Q1',
      status: 'EXCEEDED' as any,
      trend: 'UP' as any
    }
  ]);

  const getStatusBadge = (status: ReviewStatus) => {
    const variants: Record<ReviewStatus, { variant: "default" | "secondary" | "destructive" | "outline" }> = {
      [ReviewStatus.DRAFT]: { variant: 'outline' },
      [ReviewStatus.IN_PROGRESS]: { variant: 'secondary' },
      [ReviewStatus.PENDING_EMPLOYEE]: { variant: 'outline' },
      [ReviewStatus.COMPLETED]: { variant: 'default' },
      [ReviewStatus.ARCHIVED]: { variant: 'secondary' }
    };
    return <Badge variant={variants[status].variant}>{status.replace('_', ' ')}</Badge>;
  };

  const getKPIStatusBadge = (status: KPIStatus) => {
    const variants: Record<KPIStatus, { variant: "default" | "secondary" | "destructive" | "outline", icon: any }> = {
      [KPIStatus.ON_TRACK]: { variant: 'default', icon: TrendingUp },
      [KPIStatus.AT_RISK]: { variant: 'outline', icon: TrendingDown },
      [KPIStatus.BEHIND]: { variant: 'destructive', icon: TrendingDown },
      [KPIStatus.EXCEEDED]: { variant: 'default', icon: TrendingUp }
    };
    const config = variants[status];
    const Icon = config.icon;
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        <Icon className="h-3 w-3" />
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4 w-4",
          i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        )}
      />
    ));
  };

  const filteredReviews = performanceReviews.filter(review => {
    const matchesSearch = review.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || review.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const summary = {
    totalReviews: performanceReviews.length,
    completed: performanceReviews.filter(r => r.status === ReviewStatus.COMPLETED).length,
    inProgress: performanceReviews.filter(r => r.status === ReviewStatus.IN_PROGRESS).length,
    averageRating: performanceReviews.reduce((sum, r) => sum + r.overallRating, 0) / performanceReviews.length
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Performance Management</h1>
        <p className="text-muted-foreground">Employee evaluations, KPI tracking, and performance reviews</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reviews</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{summary.totalReviews}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{summary.completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.inProgress}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{summary.averageRating.toFixed(1)}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reviews" className="space-y-4">
        <TabsList>
          <TabsTrigger value="reviews">Performance Reviews</TabsTrigger>
          <TabsTrigger value="kpi">KPI Metrics</TabsTrigger>
          <TabsTrigger value="goals">Goals Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Performance Reviews</CardTitle>
                  <CardDescription>Employee performance evaluations</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Review
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search employee..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value={ReviewStatus.DRAFT}>Draft</SelectItem>
                    <SelectItem value={ReviewStatus.IN_PROGRESS}>In Progress</SelectItem>
                    <SelectItem value={ReviewStatus.COMPLETED}>Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Review Period</TableHead>
                    <TableHead>Review Type</TableHead>
                    <TableHead>Overall Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reviewer</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReviews.map((review) => (
                    <TableRow key={review.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{review.employeeName}</div>
                          <div className="text-sm text-muted-foreground">{review.department}</div>
                        </div>
                      </TableCell>
                      <TableCell>{review.reviewPeriod}</TableCell>
                      <TableCell>{review.reviewType.replace('_', ' ')}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getRatingStars(review.overallRating)}
                          <span className="font-semibold">{review.overallRating.toFixed(1)}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(review.status)}</TableCell>
                      <TableCell>{review.reviewerName}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedReview(review)}>
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Performance Review Details</DialogTitle>
                              <DialogDescription>
                                {review.employeeName} - {review.reviewPeriod}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Overall Rating</Label>
                                  <div className="flex items-center gap-2 mt-1">
                                    {getRatingStars(review.overallRating)}
                                    <span className="text-lg font-semibold">{review.overallRating.toFixed(1)}/5.0</span>
                                  </div>
                                </div>
                                <div>
                                  <Label>Review Date</Label>
                                  <div className="mt-1">{format(new Date(review.reviewDate), 'MMM dd, yyyy')}</div>
                                </div>
                              </div>
                              <div>
                                <Label>Goals</Label>
                                <div className="space-y-2 mt-2">
                                  {review.goals.map((goal) => (
                                    <div key={goal.id} className="border rounded p-3">
                                      <div className="flex justify-between items-start mb-2">
                                        <div>
                                          <div className="font-medium">{goal.title}</div>
                                          <div className="text-sm text-muted-foreground">{goal.description}</div>
                                        </div>
                                        <Badge variant={goal.status === 'COMPLETED' ? 'default' : 'outline'}>
                                          {goal.status.replace('_', ' ')}
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between text-sm">
                                        <span>Target: {goal.target}</span>
                                        <span className="font-semibold">Achieved: {goal.achieved}</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <Label>Ratings by Category</Label>
                                <div className="space-y-2 mt-2">
                                  {review.ratings.map((rating, idx) => (
                                    <div key={idx} className="flex items-center justify-between">
                                      <span className="text-sm">{rating.category.replace('_', ' ')}</span>
                                      <div className="flex items-center gap-2">
                                        {getRatingStars(rating.rating)}
                                        <span className="text-sm font-medium">{rating.rating}/5</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div>
                                <Label>Comments</Label>
                                <div className="mt-1">{review.comments}</div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kpi" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>KPI Metrics</CardTitle>
              <CardDescription>Track key performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Metric</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Actual</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {kpiMetrics.map((metric) => {
                    const progress = (metric.actual / metric.target) * 100;
                    return (
                      <TableRow key={metric.id}>
                        <TableCell>{metric.employeeName}</TableCell>
                        <TableCell>{metric.metricName}</TableCell>
                        <TableCell>{metric.target} {metric.unit}</TableCell>
                        <TableCell className="font-semibold">{metric.actual} {metric.unit}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={Math.min(progress, 100)} className="w-24" />
                            <span className="text-sm">{progress.toFixed(0)}%</span>
                          </div>
                        </TableCell>
                        <TableCell>{getKPIStatusBadge(metric.status)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Goals Tracking</CardTitle>
              <CardDescription>Monitor employee goals and objectives</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Goals tracking feature coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Add missing import
import { cn } from '@/lib/utils';


