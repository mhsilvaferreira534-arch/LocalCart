
"use client";

import Image from 'next/image';
import useLocalStorage from '@/hooks/use-local-storage';
import type { Order } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { PackageSearch } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';
import { useState, useEffect } from 'react';

export default function OrdersPage() {
  const [orders] = useLocalStorage<Order[]>('orders', []);
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const sortedOrders = [...orders].reverse();

  if (!mounted) {
    return (
       <div className="container mx-auto max-w-4xl px-4 py-8">
          <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">{t('orders.title')}</h1>
           <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
              <PackageSearch className="h-16 w-16 text-muted-foreground" />
              <h2 className="mt-4 text-xl font-semibold">{t('orders.no_orders_title')}</h2>
              <p className="mt-2 text-muted-foreground">{t('orders.no_orders_desc')}</p>
          </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">{t('orders.title')}</h1>
      {sortedOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <PackageSearch className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('orders.no_orders_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('orders.no_orders_desc')}</p>
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <Accordion type="single" collapsible className="w-full">
              {sortedOrders.map((order) => (
                <AccordionItem value={order.id} key={order.id}>
                  <AccordionTrigger className="px-6 py-4 hover:bg-muted/50">
                    <div className="flex w-full items-center justify-between">
                      <div className='text-left'>
                        <p className="font-medium">{t('orders.order_id', { id: order.id.slice(0, 8) })}</p>
                        <p className="text-sm text-muted-foreground">{t('orders.placed_on', { date: order.date })}</p>
                      </div>
                      <p className="text-lg font-semibold text-primary">${order.total.toFixed(2)}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="space-y-4">
                      <h4 className="font-semibold">{t('orders.items')}</h4>
                      {order.items.map((item) => {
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
                      <Separator />
                       <div className="space-y-2">
                          <div className="flex justify-between">
                              <span>{t('cart.subtotal')}</span>
                              <span>${(order.subtotal ?? 0).toFixed(2)}</span>
                          </div>
                           <div className="flex justify-between">
                              <span>{t('shipping.label')}</span>
                              <span>{(order.shippingCost ?? 0) === 0 ? t('shipping.free') : `$${(order.shippingCost ?? 0).toFixed(2)}`}</span>
                          </div>
                           <div className="flex justify-between font-bold">
                              <span>{t('cart.total')}</span>
                              <span>${order.total.toFixed(2)}</span>
                          </div>
                       </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

    