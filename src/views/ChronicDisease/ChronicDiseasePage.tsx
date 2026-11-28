'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import ChronicDiseaseManagement from '@/components/ChronicDisease/ChronicDiseaseManagement';

export default function ChronicDiseasePage() {
  return (
    <MainLayout>
      <ChronicDiseaseManagement />
    </MainLayout>
  );
}

