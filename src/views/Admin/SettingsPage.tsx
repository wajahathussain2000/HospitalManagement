'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import SystemSettings from '@/components/Admin/SystemSettingsEnhanced';

export default function SettingsPage() {
  return (
    <MainLayout>
      <SystemSettings />
    </MainLayout>
  );
}
