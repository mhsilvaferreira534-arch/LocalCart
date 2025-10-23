
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { CreditCard, Landmark } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function PaymentTab() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const handleComingSoon = () => {
    toast({
      title: t('account.payment.coming_soon'),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.payment.title')}</CardTitle>
        <CardDescription>{t('account.payment.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-12 text-center">
          <p className="text-muted-foreground">{t('account.payment.empty_desc')}</p>
          <div className="mt-4 flex gap-4">
            <Button onClick={handleComingSoon}>
              <CreditCard className="mr-2 h-4 w-4" />
              {t('account.payment.add_card_button')}
            </Button>
            <Button onClick={handleComingSoon}>
              <Landmark className="mr-2 h-4 w-4" />
              {t('account.payment.add_pix_button')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
