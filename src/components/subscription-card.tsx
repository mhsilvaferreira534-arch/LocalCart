"use client";

import { useLanguage } from '@/context/language-context';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Check, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { useRouter } from 'next/navigation';

export function SubscriptionCard() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const handleSubscribe = () => {
    if (!user) {
      router.push('/login');
      return;
    }
    
    // This is a simulation. In a real app, you would handle payment here.
    const subscriptionData = {
        plan: 'premium',
        status: 'active',
        startDate: new Date().toISOString(),
        renewalDate: new Date(new Date().setMonth(new Date().getMonth() + 1)).toISOString()
    };
    
    const newSubRef = doc(collection(firestore, 'users', user.uid, 'subscriptions'));
    setDocumentNonBlocking(newSubRef, subscriptionData, {});

    toast({
      title: t('account.subscription.subscribed_toast_title'),
      description: t('account.subscription.subscribed_toast_desc'),
    });
  };

  const benefits = [
    t('account.subscription.benefit1'),
    t('account.subscription.benefit2'),
    t('account.subscription.benefit3'),
    t('account.subscription.benefit4'),
  ];

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-background to-background shadow-lg border-primary/20">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/20 text-primary rounded-full p-3 w-fit">
            <Star className="h-8 w-8" />
        </div>
        <CardTitle className="text-2xl font-headline mt-4">{t('account.subscription.plus_title')}</CardTitle>
        <CardDescription>{t('account.subscription.not_subscribed_desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-left">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-center">
              <Check className="mr-2 h-5 w-5 text-green-500" />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex-col gap-4">
        <p className="text-3xl font-bold">{t('account.subscription.price')}</p>
        <Button size="lg" className="w-full" onClick={handleSubscribe}>
          {t('account.subscription.subscribe_button')}
        </Button>
      </CardFooter>
    </Card>
  );
}
