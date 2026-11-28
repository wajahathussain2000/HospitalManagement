'use client';

import { MainLayout } from '@/components/Layout/MainLayout';
import HL7FHIRIntegration from '@/components/HL7FHIR/HL7FHIRIntegration';

export default function HL7FHIRPage() {
  return (
    <MainLayout>
      <HL7FHIRIntegration />
    </MainLayout>
  );
}

