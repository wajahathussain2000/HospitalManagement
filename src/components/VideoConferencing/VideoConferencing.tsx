'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Video, Users, Phone } from 'lucide-react';

export default function VideoConferencing() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Video Conferencing</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Video className="h-16 w-16 mx-auto mb-4 text-blue-500" />
            <h3 className="text-xl font-semibold mb-2">Telemedicine Consultation</h3>
            <p className="text-muted-foreground mb-4">
              Start or join a video consultation with patients or colleagues
            </p>
            <div className="flex gap-4 justify-center">
              <Button>
                <Video className="h-4 w-4 mr-2" />
                Start Meeting
              </Button>
              <Button variant="outline">
                <Users className="h-4 w-4 mr-2" />
                Join Meeting
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

