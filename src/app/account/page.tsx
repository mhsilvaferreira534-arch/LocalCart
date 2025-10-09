'use client';

import { useUser, useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { PrivateRoute } from '@/components/private-route';

function AccountPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { t } = useLanguage();

  const handleLogout = async () => {
    await auth.signOut();
  };

  if (isUserLoading) {
    return <div className="container mx-auto max-w-4xl px-4 py-8">{t('account.loading')}</div>;
  }
  
  if (!user) {
    // This part should ideally not be reached if PrivateRoute is working correctly,
    // but it's a good fallback.
    return null;
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl font-headline">
        {t('account.title')}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{t('account.user_info')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            <span className="font-semibold">{t('account.email')}:</span> {user.email}
          </p>
          <Button onClick={handleLogout} variant="destructive">
            {t('account.logout')}
          </Button>
        </CardContent>
      </Card>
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
