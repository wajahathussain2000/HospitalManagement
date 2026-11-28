'use client';

import { useTranslation } from 'react-i18next';
import { useLocaleFormatting } from '@/utils/locale';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { formatNumber } = useLocaleFormatting();

  const stats = [
    { title: t('dashboard.totalPatients'), value: formatNumber(2847), change: '+12% vs last month', positive: true },
    { title: t('dashboard.activeDoctors'), value: formatNumber(45), change: '+3 vs last month', positive: true },
    { title: t('dashboard.todaysAppointments'), value: formatNumber(127), change: '+8% vs yesterday', positive: true },
    { title: t('dashboard.monthlyRevenue'), value: `$${formatNumber(245680)}`, change: '+15% vs last month', positive: true },
    { title: t('dashboard.pendingClaims'), value: formatNumber(89), change: '12 fewer vs last week', positive: true },
    { title: t('dashboard.emergencyCases'), value: formatNumber(7), change: '+2 vs yesterday', positive: false },
  ];

  const quickActions = [
    { title: t('dashboard.manageUsers'), description: t('dashboard.manageUsersDesc') },
    { title: t('dashboard.doctorManagement'), description: t('dashboard.doctorManagementDesc') },
    { title: t('dashboard.systemSettings'), description: t('dashboard.systemSettingsDesc') },
    { title: t('dashboard.reportsAnalytics'), description: t('dashboard.reportsAnalyticsDesc') },
    { title: t('dashboard.emergencyProtocol'), description: t('dashboard.emergencyProtocolDesc') },
    { title: t('dashboard.financialOverview'), description: t('dashboard.financialOverviewDesc') },
  ];

  const recentActivities = [
    { action: 'New patient registered', user: 'John Doe', time: '2m ago', status: 'normal' },
    { action: 'Doctor schedule updated', user: 'Dr. Johnson', time: '15m ago', status: 'normal' },
    { action: 'Emergency case reported', user: 'Emergency Dept', time: '1h ago', status: 'alert' },
    { action: 'Payment received', user: 'Patient #1234', time: '2h ago', status: 'normal' },
    { action: 'Lab results uploaded', user: 'Lab Technician', time: '3h ago', status: 'normal' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium text-foreground">
            {t('dashboard.adminDashboard')}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {t('dashboard.completeOverview')}
          </p>
        </div>
        <Badge variant="outline">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {t('dashboard.adminAccess')}
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-5">
              <p className="text-xs text-muted-foreground truncate">{stat.title}</p>
              <p className="text-2xl font-medium text-foreground tabular-nums mt-2">
                {stat.value}
              </p>
              <p
                className={
                  stat.positive
                    ? 'text-xs text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums'
                    : 'text-xs text-destructive mt-1 tabular-nums'
                }
              >
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-start justify-start text-left gap-1"
                  >
                    <span className="text-sm font-medium text-foreground">{action.title}</span>
                    <span className="text-xs font-normal text-muted-foreground whitespace-normal">
                      {action.description}
                    </span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={
                          activity.status === 'alert'
                            ? 'h-1.5 w-1.5 rounded-full bg-destructive mt-2 shrink-0'
                            : 'h-1.5 w-1.5 rounded-full bg-muted-foreground/50 mt-2 shrink-0'
                        }
                      />
                      <div className="min-w-0">
                        <p className="text-sm text-foreground truncate">{activity.action}</p>
                        <p className="text-xs text-muted-foreground truncate">{activity.user}</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
