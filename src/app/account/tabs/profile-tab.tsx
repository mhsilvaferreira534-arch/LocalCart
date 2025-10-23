
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';


export function ProfileTab() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    if (userProfile?.avatarUrl) {
      setAvatarUrl(userProfile.avatarUrl);
    }
  }, [userProfile]);


  const handleAvatarChange = async () => {
    if (!userDocRef) return;
    try {
      await updateDoc(userDocRef, { avatarUrl: avatarUrl });
      toast({
        title: t('account.profile.avatar_update_success_title'),
        description: t('account.profile.avatar_update_success_desc'),
      });
    } catch (error) {
       toast({
        variant: "destructive",
        title: t('account.profile.avatar_update_error_title'),
        description: t('account.profile.avatar_update_error_desc'),
      });
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    // The redirect will be handled by the AccountPage effect
  };

  if (isUserLoading || isProfileLoading || !userProfile) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-20 w-20 rounded-full" />
            <div className="w-full space-y-2">
              <Skeleton className="h-4 w-1/4" />
              <div className="flex gap-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-24" />
              </div>
            </div>
          </div>
          {[...Array(4)].map((_, i) => (
            <div className="space-y-2" key={i}>
              <Skeleton className="h-4 w-1/5" />
              <Skeleton className="h-6 w-3/5" />
            </div>
          ))}
           <Skeleton className="h-10 w-28" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.profile.title')}</CardTitle>
        <CardDescription>{t('account.user_info')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={avatarUrl} alt={`${userProfile.firstName} ${userProfile.lastName}`} />
            <AvatarFallback>{userProfile.firstName.charAt(0)}{userProfile.lastName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="w-full space-y-2">
            <Label htmlFor="avatar-url">{t('account.profile.change_avatar_url')}</Label>
            <div className="flex gap-2">
              <Input
                id="avatar-url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder={t('account.profile.avatar_url_placeholder')}
              />
              <Button onClick={handleAvatarChange}>{t('settings.save_button')}</Button>
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.firstName')}</p>
          <p className="text-muted-foreground">{userProfile.firstName}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.lastName')}</p>
          <p className="text-muted-foreground">{userProfile.lastName}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.email')}</p>
          <p className="text-muted-foreground">{userProfile.email}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.region')}</p>
          <p className="text-muted-foreground">{userProfile.region || 'N/A'}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.registrationDate')}</p>
          <p className="text-muted-foreground">{userProfile.registrationDate}</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>{t('account.logout')}</Button>
      </CardContent>
    </Card>
  );
}
