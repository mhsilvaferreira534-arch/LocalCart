
"use client";

import { useLanguage } from '@/context/language-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileTab } from './tabs/profile-tab';
import { SellTab } from './tabs/sell-tab';
import { SettingsTab } from './tabs/settings-tab';
import { ReceivedOrdersTab } from './tabs/received-orders-tab';
import { PaymentTab } from './tabs/payment-tab';
import { SecurityTab } from './tabs/security-tab';
import { WishlistTab } from './tabs/wishlist-tab';
import { SubscriptionTab } from './tabs/subscription-tab';
import { AddressesTab } from './tabs/addresses-tab';
import { Heart, Package, Palette, User, CreditCard, Shield, ShoppingBag, Star, MapPin } from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';


export default function AccountPage() {
  const { t } = useLanguage();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <Skeleton className="h-12 w-1/4 mb-8" />
        <div className="grid gap-6 md:grid-cols-4">
          <Skeleton className="h-64 w-full md:col-span-1" />
          <Skeleton className="h-96 w-full md:col-span-3" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">
        {t('account.title')}
      </h1>
      <Tabs defaultValue="profile" className="grid gap-6 lg:grid-cols-4">
        <TabsList className="flex-col h-auto items-start justify-start rounded-lg bg-secondary p-2 lg:flex hidden">
          <TabsTrigger value="profile" className="w-full justify-start">
            <User className="mr-2 h-4 w-4" />
            {t('account.profile.title')}
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="w-full justify-start">
            <Heart className="mr-2 h-4 w-4" />
            {t('account.wishlist.title')}
          </TabsTrigger>
           <TabsTrigger value="subscription" className="w-full justify-start">
            <Star className="mr-2 h-4 w-4" />
            {t('account.subscription.title')}
          </TabsTrigger>
          <TabsTrigger value="addresses" className="w-full justify-start">
            <MapPin className="mr-2 h-4 w-4" />
            {t('account.addresses.title')}
          </TabsTrigger>
          <TabsTrigger value="sell" className="w-full justify-start">
             <ShoppingBag className="mr-2 h-4 w-4" />
            {t('account.sell.title')}
          </TabsTrigger>
          <TabsTrigger value="orders" className="w-full justify-start">
            <Package className="mr-2 h-4 w-4" />
            {t('account.received_orders.title')}
          </TabsTrigger>
           <TabsTrigger value="payment" className="w-full justify-start">
            <CreditCard className="mr-2 h-4 w-4" />
            {t('account.payment.title')}
          </TabsTrigger>
           <TabsTrigger value="security" className="w-full justify-start">
            <Shield className="mr-2 h-4 w-4" />
            {t('account.security.title')}
          </TabsTrigger>
          <TabsTrigger value="settings" className="w-full justify-start">
            <Palette className="mr-2 h-4 w-4" />
            {t('settings.title')}
          </TabsTrigger>
        </TabsList>
         <div className="overflow-x-auto lg:hidden">
            <TabsList className="inline-flex h-auto items-start justify-start rounded-lg bg-secondary p-2">
                <TabsTrigger value="profile" className="justify-start">
                    <User className="mr-2 h-4 w-4" />
                    {t('account.profile.title')}
                </TabsTrigger>
                <TabsTrigger value="wishlist" className="justify-start">
                    <Heart className="mr-2 h-4 w-4" />
                    {t('account.wishlist.title')}
                </TabsTrigger>
                <TabsTrigger value="subscription" className="justify-start">
                    <Star className="mr-2 h-4 w-4" />
                    {t('account.subscription.title')}
                </TabsTrigger>
                <TabsTrigger value="addresses" className="justify-start">
                    <MapPin className="mr-2 h-4 w-4" />
                    {t('account.addresses.title')}
                </TabsTrigger>
                <TabsTrigger value="sell" className="justify-start">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    {t('account.sell.title')}
                </TabsTrigger>
                <TabsTrigger value="orders" className="justify-start">
                    <Package className="mr-2 h-4 w-4" />
                    {t('account.received_orders.title')}
                </TabsTrigger>
                <TabsTrigger value="payment" className="justify-start">
                    <CreditCard className="mr-2 h-4 w-4" />
                    {t('account.payment.title')}
                </TabsTrigger>
                <TabsTrigger value="security" className="justify-start">
                    <Shield className="mr-2 h-4 w-4" />
                    {t('account.security.title')}
                </TabsTrigger>
                <TabsTrigger value="settings" className="justify-start">
                    <Palette className="mr-2 h-4 w-4" />
                    {t('settings.title')}
                </TabsTrigger>
            </TabsList>
        </div>
        <div className="lg:col-span-3">
          <TabsContent value="profile">
            <ProfileTab />
          </TabsContent>
           <TabsContent value="wishlist">
            <WishlistTab />
          </TabsContent>
           <TabsContent value="subscription">
            <SubscriptionTab />
          </TabsContent>
          <TabsContent value="addresses">
            <AddressesTab />
          </TabsContent>
          <TabsContent value="sell">
            <SellTab />
          </TabsContent>
          <TabsContent value="orders">
            <ReceivedOrdersTab />
          </TabsContent>
          <TabsContent value="payment">
            <PaymentTab />
          </TabsContent>
           <TabsContent value="security">
            <SecurityTab />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
