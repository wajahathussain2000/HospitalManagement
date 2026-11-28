'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import DoctorSchedule from '@/components/Doctor/DoctorSchedule';

export default function DoctorSchedulePage() {
  return (
    <MainLayout>
      <DoctorSchedule />
    </MainLayout>
  );
}
