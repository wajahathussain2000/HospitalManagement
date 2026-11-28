'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, Brain, Image } from 'lucide-react';

export default function AIImageAnalysis() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>AI Image Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Brain className="h-16 w-16 mx-auto mb-4 text-purple-500" />
            <h3 className="text-xl font-semibold mb-2">Medical Image Analysis</h3>
            <p className="text-muted-foreground mb-4">
              Upload X-ray, CT scan, or other medical images for AI-powered analysis
            </p>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Image
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

