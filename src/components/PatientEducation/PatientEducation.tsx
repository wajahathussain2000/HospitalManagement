'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  BookOpen, 
  Video,
  FileText,
  Search,
  Download,
  Play
} from 'lucide-react';

export default function PatientEducation() {
  const [searchTerm, setSearchTerm] = useState('');

  const materials = [
    { id: '1', title: 'Diabetes Management Guide', type: 'document', category: 'chronic_disease' },
    { id: '2', title: 'Medication Safety Video', type: 'video', category: 'medication' },
    { id: '3', title: 'Post-Surgery Care Instructions', type: 'document', category: 'surgery' }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Patient Education Materials</CardTitle>
            <Input
              placeholder="Search materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {materials.map((material) => (
              <Card key={material.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{material.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-4">
                    {material.type === 'video' ? (
                      <Video className="h-5 w-5 text-blue-500" />
                    ) : (
                      <FileText className="h-5 w-5 text-green-500" />
                    )}
                    <span className="text-sm text-muted-foreground">{material.type}</span>
                  </div>
                  <Button className="w-full">
                    {material.type === 'video' ? (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Watch
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

