
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useLanguage } from '@/context/language-context';
import { ProfileTab } from './profile-tab';
import { SellTab } from './sell-tab';

export default function AccountPage() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">
        {t('account.title')}
      </h1>
      <Tabs defaultValue="profile" className="grid gap-6 md:grid-cols-4">
        <TabsList className="flex flex-col items-start justify-start h-auto p-2 rounded-lg bg-secondary md:col-span-1">
          <TabsTrigger value="profile" className="w-full justify-start">
            {t('account.profile.title')}
          </TabsTrigger>
          <TabsTrigger value="sell" className="w-full justify-start">
            {t('account.sell.title')}
          </TabsTrigger>
        </TabsList>
        <div className="md:col-span-3">
          <TabsContent value="profile">
            <ProfileTab />
          </TabsContent>
          <TabsContent value="sell">
            <SellTab />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
