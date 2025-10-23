'use client';

import { useState, useMemo, useEffect } from 'react';
import { Tag, Plus, Home, BadgeCheck, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import type { Product, Subscription } from '@/lib/types';
import { collection, query, where, doc } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from './product-form';
import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { SubscriptionPlans } from './subscription-plans';
import { useToast } from '@/hooks/use-toast';
import { add } from 'date-fns';

export function SellTab() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const subscriptionCollectionRef = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/subscription`);
  }, [firestore, user]);

  const { data: subscriptions, isLoading: isLoadingSubscription } = useCollection<Subscription>(subscriptionCollectionRef);
  const subscription = subscriptions?.[0];

  const productsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'products');
  }, [firestore]);
  
  const userProductsQuery = useMemoFirebase(() => {
    if (!user || !productsCollectionRef) return null;
    return query(productsCollectionRef, where('userId', '==', user.uid));
  }, [user, productsCollectionRef]);

  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(userProductsQuery);

  const handleAddProduct = (values: Omit<Product, 'id' | 'seller' | 'reviews'>) => {
    if (!user || !productsCollectionRef) return;
    
    addDocumentNonBlocking(productsCollectionRef, {
      ...values,
      userId: user.uid,
      seller: {
        id: user.uid,
        name: user.displayName || 'Anonymous',
        rating: 0,
        reviewCount: 0,
      },
      reviews: [],
    });
    setIsDialogOpen(false);
  };
  
  const handleSubscribe = (plan: 'basic' | 'premium') => {
    if (!user || !subscriptionCollectionRef) return;

    const newSubscription: Omit<Subscription, 'id'> = {
      plan,
      status: 'active',
      startDate: new Date().toISOString(),
      renewalDate: add(new Date(), { days: 30 }).toISOString(),
      paymentMethod: 'pix' // Simulating payment
    };
    
    // Using user uid as doc id to enforce one subscription
    const docRef = doc(firestore, `users/${user.uid}/subscription`, user.uid);
    setDocumentNonBlocking(docRef, newSubscription, { merge: true });

    toast({
      title: 'Assinatura Ativada!',
      description: `Você agora está no plano ${plan}.`
    });
  };

  const isSubscriptionActive = subscription?.status === 'active';
  const hasSubscription = !!subscription;
  const isLoading = isLoadingSubscription || isLoadingProducts;
  
  if (!isClient || isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!hasSubscription) {
    return <SubscriptionPlans onSubscribe={handleSubscribe} />;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{t('account.sell.title')}</CardTitle>
                <CardDescription>{t('account.sell.description')}</CardDescription>
            </div>
             {subscription && (
                <div className={`flex items-center gap-2 p-2 rounded-md text-sm ${isSubscriptionActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {isSubscriptionActive ? <BadgeCheck className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                <div>
                    <p className="font-semibold capitalize">{subscription.plan}</p>
                    <p className="text-xs">
                    {isSubscriptionActive 
                        ? `Renova em: ${new Date(subscription.renewalDate).toLocaleDateString()}` 
                        : 'Expirada'}
                    </p>
                </div>
                </div>
            )}
        </div>
      </CardHeader>
      <CardContent>
        {(!products || products.length === 0) && isSubscriptionActive && (
             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                 <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                    <Tag className="h-16 w-16 text-muted-foreground" />
                    <h2 className="mt-4 text-xl font-semibold">{t('account.sell.empty_title')}</h2>
                    <p className="mt-2 text-muted-foreground">{t('account.sell.empty_desc')}</p>
                    <DialogTrigger asChild>
                        <Button className="mt-4">
                           {t('account.sell.add_button')}
                        </Button>
                    </DialogTrigger>
                     <DialogContent className="sm:max-w-[425px] md:max-w-lg">
                        <DialogHeader>
                        <DialogTitle>{t('account.sell.add_title')}</DialogTitle>
                        </DialogHeader>
                        <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsDialogOpen(false)} />
                    </DialogContent>
                </div>
            </Dialog>
        )}
        {products && products.length > 0 && (
           <div className="space-y-4">
             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button disabled={!isSubscriptionActive}>
                  <Plus className="mr-2 h-4 w-4" /> {t('account.sell.add_button')}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>{t('account.sell.add_title')}</DialogTitle>
                </DialogHeader>
                <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsDialogOpen(false)} />
              </DialogContent>
            </Dialog>
            {!isSubscriptionActive && (
              <div className="p-4 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700">
                <p className="font-bold">Assinatura Expirada</p>
                <p>Sua assinatura expirou. Renove para adicionar ou gerenciar produtos.</p>
                <Button className="mt-2" onClick={() => handleSubscribe(subscription.plan)}>Renovar Agora</Button>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
