
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { ShieldCheck } from 'lucide-react';

export function SecurityTab() {
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.security.title')}</CardTitle>
        <CardDescription>{t('account.security.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
          <ShieldCheck className="h-16 w-16 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-semibold">{t('account.security.empty_title')}</h2>
          <p className="mt-2 text-muted-foreground">{t('account.security.empty_desc')}</p>
        </div>
      </CardContent>
    </Card>
  );
}
