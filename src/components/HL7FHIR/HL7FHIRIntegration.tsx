'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link, Settings } from 'lucide-react';

export default function HL7FHIRIntegration() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>HL7/FHIR Integration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Link className="h-16 w-16 mx-auto mb-4 text-blue-500" />
            <h3 className="text-xl font-semibold mb-2">Health Information Exchange</h3>
            <p className="text-muted-foreground mb-4">
              Connect with external EMR systems, labs, and health information exchanges
            </p>
            <Button>
              <Settings className="h-4 w-4 mr-2" />
              Configure Integration
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

