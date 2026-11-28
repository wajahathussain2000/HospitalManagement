'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <p className="font-mono text-xs text-muted-foreground tabular-nums">404</p>
          <CardTitle className="text-xl font-medium">
            {t('errors.pageNotFound', 'Page not found')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t('errors.pageNotFoundDesc', 'The requested page does not exist.')}
          </p>
          <Button asChild className="w-full">
            <Link href="/">{t('errors.goBackHome', 'Return to dashboard')}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
