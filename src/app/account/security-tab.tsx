'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth, useUser, setDocumentNonBlocking, useMemoFirebase, useFirestore } from '@/firebase';
import { updateEmail, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useLanguage } from '@/context/language-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { AccountForm } from './account-form';
import type { UserAccount } from '@/lib/types';
import { useDoc } from '@/firebase/firestore/use-doc';

export function SecurityTab() {
  const { user } = useUser();
  const auth = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [firestore, user]);

  const { data: userAccount } = useDoc<UserAccount>(userDocRef);

  const emailFormSchema = z.object({
    newEmail: z.string().email(t('account.security.errors.invalid_email')),
    password: z.string().min(1, t('account.security.errors.password_required')),
  });

  const passwordFormSchema = z.object({
    currentPassword: z.string().min(1, t('account.security.errors.password_required')),
    newPassword: z.string().min(6, t('account.security.errors.new_password_length')),
  });

  const emailForm = useForm<z.infer<typeof emailFormSchema>>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: { newEmail: '', password: '' },
  });

  const passwordForm = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: { currentPassword: '', newPassword: '' },
  });

  const handleUpdateName = (values: { firstName: string; lastName: string }) => {
    if (!user || !userDocRef) return;
    setDocumentNonBlocking(userDocRef, {
      firstName: values.firstName,
      lastName: values.lastName,
    }, { merge: true });
    toast({ title: t('account.security.name_update_success') });
  };

  const reauthenticate = async (password: string) => {
    if (!user || !user.email) throw new Error("User not authenticated or email missing.");
    const credential = EmailAuthProvider.credential(user.email, password);
    await reauthenticateWithCredential(user, credential);
  };

  const handleUpdateEmail = async (values: z.infer<typeof emailFormSchema>) => {
    if (!user) return;
    try {
      await reauthenticate(values.password);
      await updateEmail(user, values.newEmail);
      if (userDocRef) {
        setDocumentNonBlocking(userDocRef, { email: values.newEmail }, { merge: true });
      }
      toast({ title: t('account.security.email_update_success') });
      emailForm.reset();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('account.security.errors.update_failed'),
        description: error.message,
      });
    }
  };

  const handleUpdatePassword = async (values: z.infer<typeof passwordFormSchema>) => {
    if (!user) return;
    try {
      await reauthenticate(values.currentPassword);
      await updatePassword(user, values.newPassword);
      toast({ title: t('account.security.password_update_success') });
      passwordForm.reset();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: t('account.security.errors.update_failed'),
        description: error.message,
      });
    }
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_name_title')}</CardTitle>
          <CardDescription>{t('account.security.update_name_desc')}</CardDescription>
        </CardHeader>
        <CardContent>
          {userAccount && <AccountForm onSubmit={handleUpdateName} initialData={userAccount} />}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_email_title')}</CardTitle>
          <CardDescription>{t('account.security.update_email_desc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...emailForm}>
            <form onSubmit={emailForm.handleSubmit(handleUpdateEmail)} className="space-y-4">
              <FormField
                control={emailForm.control}
                name="newEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('account.security.new_email_label')}</FormLabel>
                    <FormControl><Input type="email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={emailForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('login.password_label')}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">{t('settings.save_button')}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_password_title')}</CardTitle>
          <CardDescription>{t('account.security.update_password_desc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...passwordForm}>
            <form onSubmit={passwordForm.handleSubmit(handleUpdatePassword)} className="space-y-4">
              <FormField
                control={passwordForm.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('account.security.current_password_label')}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={passwordForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('account.security.new_password_label')}</FormLabel>
                    <FormControl><Input type="password" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">{t('settings.save_button')}</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
