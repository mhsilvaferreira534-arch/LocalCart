"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Subscription } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { SubscriptionCard } from '@/components/subscription-card';

export function SubscriptionTab() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();

  const subscriptionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    // Query for active subscriptions, limit 1
    return collection(firestore, 'users', user.uid, 'subscriptions');
  }, [firestore, user]);

  const { data: subscriptions, isLoading } = useCollection<Subscription>(subscriptionsQuery);

  const activeSubscription = subscriptions?.find(sub => sub.status === 'active');
  
  if (isLoading) {
      return (
          <Card>
              <CardHeader>
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-4 w-2/3" />
              </CardHeader>
              <CardContent className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                   <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
              </CardContent>
          </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.subscription.title')}</CardTitle>
        <CardDescription>{t('account.subscription.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {activeSubscription ? (
          <div className="space-y-4">
             <h3 className="text-lg font-semibold text-primary">{t('account.subscription.active_title')}</h3>
             <p className="text-muted-foreground">{t('account.subscription.active_desc')}</p>
             <div className="rounded-lg border bg-secondary/50 p-4 space-y-3">
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">{t('account.subscription.current_plan')}</p>
                    <p className="font-semibold capitalize">{activeSubscription.plan}</p>
                 </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{t('account.subscription.status')}</p>
                    <p className="font-semibold capitalize">{activeSubscription.status}</p>
                 </div>
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">{t('account.subscription.renewal_date')}</p>
                    <p className="font-semibold">{new Date(activeSubscription.renewalDate).toLocaleDateString()}</p>
                 </div>
             </div>
             <Button variant="outline">{t('account.subscription.manage_button')}</Button>
          </div>
        ) : (
          <SubscriptionCard />
        )}
      </CardContent>
    </Card>
  );
}
