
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

export function ProfileTab() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [registrationDate, setRegistrationDate] = useState<string | null>(null);

  useEffect(() => {
    // This ensures the date is only generated on the client side, avoiding hydration errors.
    setRegistrationDate(new Date().toLocaleDateString());
  }, []);

  // Static user data as a fallback since Firebase is removed.
  const user = {
    firstName: "Local",
    lastName: "User",
    email: "user@example.com",
    avatarUrl: "https://i.ibb.co/L1LQtBm/pexels-justin-shaifer-1222271.jpg"
  };

  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);

  const handleAvatarChange = () => {
    // This is a mock function. In a real scenario, you'd handle the update logic here.
    toast({
      title: t('account.profile.avatar_update_success_title'),
      description: t('account.profile.avatar_update_success_desc'),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.profile.title')}</CardTitle>
        <CardDescription>{t('account.user_info')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={avatarUrl} alt={`${user.firstName} ${user.lastName}`} />
            <AvatarFallback>{user.firstName.charAt(0)}{user.lastName.charAt(0)}</AvatarFallback>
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
          <p className="text-muted-foreground">{user.firstName}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.lastName')}</p>
          <p className="text-muted-foreground">{user.lastName}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.email')}</p>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">{t('account.registrationDate')}</p>
          {/* Display a placeholder while waiting for the client-side date to be set */}
          <p className="text-muted-foreground">{registrationDate || '...'}</p>
        </div>
        <Button variant="outline">{t('account.logout')}</Button>
      </CardContent>
    </Card>
  );
}
