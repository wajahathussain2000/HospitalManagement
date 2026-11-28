'use client';

import { Bell, Search, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();
  const isRTL = i18n.language === 'ar';

  return (
    <header className="h-14 bg-card border-b border-border px-6 flex items-center justify-between gap-4">
      <div className={cn('flex items-center gap-3', isRTL && 'flex-row-reverse')}>
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          aria-label="Toggle navigation"
          className="text-muted-foreground hover:text-foreground"
        >
          <Menu className="h-4 w-4" strokeWidth={1.5} />
        </Button>

        <div className="relative w-64 sm:w-80">
          <Search
            className={cn(
              'absolute top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none',
              isRTL ? 'right-3' : 'left-3'
            )}
            strokeWidth={1.5}
          />
          <Input
            placeholder={t('common.search', 'Search')}
            className={cn('h-9 bg-background', isRTL ? 'pr-9' : 'pl-9')}
          />
        </div>
      </div>

      <div className={cn('flex items-center gap-2', isRTL && 'flex-row-reverse')}>
        <LanguageToggle />
        <ThemeToggle />
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground hover:text-foreground">
          <Bell className="h-4 w-4" strokeWidth={1.5} />
          <span className="font-mono text-xs tabular-nums">3</span>
        </Button>
        <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
          <User className="h-4 w-4" strokeWidth={1.5} />
          <span className="hidden md:inline text-sm text-foreground">
            {user ? `${user.firstName} ${user.lastName}` : t('common.hospitalAdmin')}
          </span>
        </Button>
      </div>
    </header>
  );
}
