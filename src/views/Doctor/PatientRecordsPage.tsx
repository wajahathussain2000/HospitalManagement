'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import PatientRecords from '@/components/Doctor/PatientRecords';

export default function PatientRecordsPage() {
  return (
    <MainLayout>
      <PatientRecords />
    </MainLayout>
  );
}
