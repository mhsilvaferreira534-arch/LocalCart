'use client';

import { useUser, useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { PrivateRoute } from '@/components/private-route';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PackageSearch, CreditCard, Home, User as UserIcon, Bell } from 'lucide-react';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useMemo } from 'react';
import { doc, getFirestore } from 'firebase/firestore';
import type { UserAccount } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import OrdersPage from '../orders/page';

function AccountPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { t } = useLanguage();
  const firestore = getFirestore();

  const userDocRef = useMemo(() => {
    if (!user) return null;
    return doc(firestore, `users/${user.uid}/account`);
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
       <div className="flex items-center space-x-4 mb-8">
          <Avatar className="h-24 w-24">
            <AvatarImage src={user.photoURL || undefined} alt="User profile picture" />
            <AvatarFallback>{getInitials(userAccount?.firstName, userAccount?.lastName)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
              {userAccount ? `${userAccount.firstName} ${userAccount.lastName}`: t('account.title')}
            </h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>

      <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
          <TabsTrigger value="profile">{t('account.profile.title')}</TabsTrigger>
          <TabsTrigger value="orders">{t('header.orders')}</TabsTrigger>
          <TabsTrigger value="addresses">{t('account.addresses.title')}</TabsTrigger>
          <TabsTrigger value="payment">{t('account.payment.title')}</TabsTrigger>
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
        
        <TabsContent value="addresses">
           <Card>
            <CardHeader>
              <CardTitle>{t('account.addresses.title')}</CardTitle>
              <CardDescription>{t('account.addresses.description')}</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                  <Home className="h-16 w-16 text-muted-foreground" />
                  <h2 className="mt-4 text-xl font-semibold">{t('account.addresses.empty_title')}</h2>
                  <p className="mt-2 text-muted-foreground">{t('account.addresses.empty_desc')}</p>
                  <Button className="mt-4">{t('account.addresses.add_button')}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment">
          <Card>
            <CardHeader>
              <CardTitle>{t('account.payment.title')}</CardTitle>
              <CardDescription>{t('account.payment.description')}</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                  <CreditCard className="h-16 w-16 text-muted-foreground" />
                  <h2 className="mt-4 text-xl font-semibold">{t('account.payment.empty_title')}</h2>
                  <p className="mt-2 text-muted-foreground">{t('account.payment.empty_desc')}</p>
                  <Button className="mt-4">{t('account.payment.add_button')}</Button>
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
