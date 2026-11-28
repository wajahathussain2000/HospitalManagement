'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import ComplianceDashboard from '@/components/Compliance/ComplianceDashboard';

export default function CompliancePage() {
  return (
    <MainLayout>
      <ComplianceDashboard />
    </MainLayout>
  );
}

