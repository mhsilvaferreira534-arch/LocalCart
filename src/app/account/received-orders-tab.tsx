'use client';

import { useState, useEffect } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { useUser } from '@/firebase';
import type { Order } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ShoppingBasket } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';

export function ReceivedOrdersTab() {
  const { user } = useUser();
  const { t } = useLanguage();
  const [allOrders] = useLocalStorage<Order[]>('orders', []);
  const [sellerOrders, setSellerOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (user) {
      const filteredOrders = allOrders
        .map(order => {
          const sellerItems = order.items.filter(item => item.sellerId === user.uid);
          if (sellerItems.length > 0) {
            return {
              ...order,
              items: sellerItems,
              // Optional: recalculate total if you only want to show seller's total
              // total: sellerItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
            };
          }
          return null;
        })
        .filter((order): order is Order => order !== null)
        .reverse();
      setSellerOrders(filteredOrders);
    }
  }, [allOrders, user]);

  if (!mounted) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.received_orders.title')}</CardTitle>
        <CardDescription>{t('account.received_orders.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {sellerOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <ShoppingBasket className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.received_orders.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.received_orders.empty_desc')}</p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="w-full">
            {sellerOrders.map(order => (
              <AccordionItem value={order.id} key={order.id}>
                <AccordionTrigger className="px-6 py-4 hover:bg-muted/50">
                  <div className="flex w-full items-center justify-between">
                    <div className="text-left">
                      <p className="font-medium">
                        {t('account.received_orders.order_from', { name: order.buyer.name })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t('orders.placed_on', { date: order.date })}
                      </p>
                    </div>
                    <p className="text-lg font-semibold text-primary">
                      ${order.items.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
                    </p>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="space-y-4">
                    <Separator />
                    <div className="space-y-1">
                      <h4 className="font-semibold">{t('account.received_orders.buyer')}</h4>
                      <p className="text-sm text-muted-foreground">{order.buyer.name}</p>
                      <p className="text-sm text-muted-foreground">{order.buyer.email}</p>
                    </div>
                    <Separator />
                    <h4 className="font-semibold">{t('orders.items')}</h4>
                    {order.items.map(item => {
                      const image = getPlaceholderImage(item.imageUrlId);
                      return (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            {image && (
                              <Image
                                src={image.imageUrl}
                                alt={item.name}
                                width={64}
                                height={64}
                                className="rounded-md object-cover"
                                data-ai-hint={image.imageHint}
                              />
                            )}
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {item.quantity} x ${item.price.toFixed(2)}
                              </p>
                            </div>
                          </div>
                          <p className="font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}