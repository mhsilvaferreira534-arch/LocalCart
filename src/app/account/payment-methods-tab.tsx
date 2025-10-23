'use client';

import { useState } from 'react';
import { CreditCard, QrCode } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function PaymentMethodsTab() {
  const { t } = useLanguage();
  const [paymentMethods] = useState<any[]>([]); 

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.payment.title')}</CardTitle>
        <CardDescription>{t('account.payment.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {paymentMethods.length > 0 ? (
          <div className="space-y-4">
            {/* Payment methods list will go here */}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <CreditCard className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.payment.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.payment.empty_desc')}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button>
                      <CreditCard className="mr-2 h-4 w-4" /> {t('account.payment.add_card_button')}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t('account.payment.add_card_button')}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {t('account.payment.coming_soon')}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogAction>Ok</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline">
                        <QrCode className="mr-2 h-4 w-4" /> {t('account.payment.add_pix_button')}
                    </Button>
                  </AlertDialogTrigger>
                   <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t('account.payment.add_pix_button')}</AlertDialogTitle>
                      <AlertDialogDescription>
                         {t('account.payment.coming_soon')}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogAction>Ok</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
