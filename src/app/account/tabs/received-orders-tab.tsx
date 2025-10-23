
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { Truck } from 'lucide-react';

export function ReceivedOrdersTab() {
  const { t } = useLanguage();

  // Mock data for received orders, since we removed Firebase.
  const receivedOrders: any[] = [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.received_orders.title')}</CardTitle>
        <CardDescription>{t('account.received_orders.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {receivedOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <Truck className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.received_orders.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.received_orders.empty_desc')}</p>
          </div>
        ) : (
          <div>
            {/* We would map over receivedOrders here */}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
