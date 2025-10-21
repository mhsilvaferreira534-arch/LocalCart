'use client';

import { useUser, useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { PrivateRoute } from '@/components/private-route';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CreditCard, Home, Bell, PackageSearch, Tag, ShoppingBasket, Shield } from 'lucide-react';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useMemo } from 'react';
import { doc, getFirestore } from 'firebase/firestore';
import type { UserAccount } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import OrdersPage from '../orders/page';
import { AddressesTab } from './addresses-tab';
import { CardDescription } from '@/components/ui/card';
import { PaymentMethodsTab } from './payment-methods-tab';
import { SellTab } from './sell-tab';
import { ReceivedOrdersTab } from './received-orders-tab';

function AccountPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { t } = useLanguage();
  const firestore = getFirestore();

  const userDocRef = useMemo(() => {
    if (!user) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [user, firestore]);

  const { data: userAccount, isLoading: isAccountLoading } = useDoc<UserAccount>(userDocRef);

  const handleLogout = async () => {
    await auth.signOut();
  };

  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`.toUpperCase();
  }

  if (isUserLoading || isAccountLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">
          {t('account.title')}
        </h1>
        <div className="flex items-center space-x-4 mb-8">
          <Skeleton className="h-24 w-24 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Skeleton className="h-10 w-full max-w-lg mb-8" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }
  
  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
       <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4 mb-8">
          <Avatar className="h-24 w-24">
            <AvatarImage src="https://i.ibb.co/fz7hr1KN/Foto-Perfil.jpg" alt="User profile picture" />
            <AvatarFallback>{getInitials(userAccount?.firstName, userAccount?.lastName)}</AvatarFallback>
          </Avatar>
          <div className="w-full">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
              {userAccount ? `${userAccount.firstName} ${userAccount.lastName}`: t('account.title')}
            </h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 md:grid-cols-8 mb-8 h-auto">
          <TabsTrigger value="profile">{t('account.profile.title')}</TabsTrigger>
          <TabsTrigger value="orders">{t('header.orders')}</TabsTrigger>
          <TabsTrigger value="sell">{t('account.sell.title')}</TabsTrigger>
          <TabsTrigger value="received_orders">{t('account.received_orders.title')}</TabsTrigger>
          <TabsTrigger value="addresses">{t('account.addresses.title')}</TabsTrigger>
          <TabsTrigger value="payment">{t('account.payment.title')}</TabsTrigger>
          <TabsTrigger value="security">{t('account.security.title')}</TabsTrigger>
          <TabsTrigger value="notifications">{t('account.notifications.title')}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>{t('account.user_info')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p><span className="font-semibold">{t('account.firstName')}:</span> {userAccount?.firstName}</p>
              <p><span className="font-semibold">{t('account.lastName')}:</span> {userAccount?.lastName}</p>
              <p><span className="font-semibold">{t('account.email')}:</span> {user.email}</p>
              <p><span className="font-semibold">{t('account.registrationDate')}:</span> {userAccount?.registrationDate ? new Date(userAccount.registrationDate).toLocaleDateString() : 'N/A'}</p>
              <Button onClick={handleLogout} variant="destructive">
                {t('account.logout')}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="orders">
          <OrdersPage />
        </TabsContent>

        <TabsContent value="sell">
          <SellTab />
        </TabsContent>

        <TabsContent value="received_orders">
          <ReceivedOrdersTab />
        </TabsContent>
        
        <TabsContent value="addresses">
          <AddressesTab />
        </TabsContent>

        <TabsContent value="payment">
          <PaymentMethodsTab />
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>{t('account.security.title')}</CardTitle>
              <CardDescription>{t('account.security.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                <Shield className="h-16 w-16 text-muted-foreground" />
                <h2 className="mt-4 text-xl font-semibold">{t('account.security.empty_title')}</h2>
                <p className="mt-2 text-muted-foreground">{t('account.security.empty_desc')}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
           <Card>
            <CardHeader>
              <CardTitle>{t('account.notifications.title')}</CardTitle>
              <CardDescription>{t('account.notifications.description')}</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                  <Bell className="h-16 w-16 text-muted-foreground" />
                  <h2 className="mt-4 text-xl font-semibold">{t('account.notifications.empty_title')}</h2>
                  <p className="mt-2 text-muted-foreground">{t('account.notifications.empty_desc')}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function GuardedAccountPage() {
    return (
        <PrivateRoute>
            <AccountPage />
        </PrivateRoute>
    )
}
