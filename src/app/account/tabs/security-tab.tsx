
"use client";

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';

const nameSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
});

const emailSchema = z.object({
  newEmail: z.string().email('Please enter a valid email.'),
  password: z.string().min(1, 'Password is required to confirm changes.'),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters.'),
});

type NameFormValues = z.infer<typeof nameSchema>;
type EmailFormValues = z.infer<typeof emailSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export function SecurityTab() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [is2faEnabled, setIs2faEnabled] = useState(false);

  // Mock user data since Firebase is removed.
   const user = {
    firstName: "Local",
    lastName: "User",
    email: "user@example.com",
  };

  const nameForm = useForm<NameFormValues>({
    resolver: zodResolver(nameSchema),
    defaultValues: { firstName: user.firstName, lastName: user.lastName },
  });

  const emailForm = useForm<EmailFormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: { newEmail: '', password: '' },
  });

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '' },
  });

  const onNameSubmit: SubmitHandler<NameFormValues> = (data) => {
    console.log('Updating name:', data);
    toast({ title: t('account.security.name_update_success') });
    // In a real app, you'd call an API to update the user's name.
  };

  const onEmailSubmit: SubmitHandler<EmailFormValues> = (data) => {
    console.log('Updating email:', data);
    toast({ title: t('account.security.email_update_success') });
    emailForm.reset();
    // In a real app, you'd call an API to update the user's email.
  };

  const onPasswordSubmit: SubmitHandler<PasswordFormValues> = (data) => {
    console.log('Updating password');
    toast({ title: t('account.security.password_update_success') });
    passwordForm.reset();
    // In a real app, you'd call an API to update the user's password.
  };
  
  const handle2faToggle = (enabled: boolean) => {
    setIs2faEnabled(enabled);
    toast({
        title: enabled ? 'Two-Factor Authentication Enabled' : 'Two-Factor Authentication Disabled',
        description: 'This is a simulated action.'
    });
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_name_title')}</CardTitle>
          <CardDescription>{t('account.security.update_name_desc')}</CardDescription>
        </CardHeader>
        <form onSubmit={nameForm.handleSubmit(onNameSubmit)}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">{t('account.firstName')}</Label>
                <Input id="firstName" {...nameForm.register('firstName')} />
                {nameForm.formState.errors.firstName && <p className="text-sm text-destructive">{nameForm.formState.errors.firstName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">{t('account.lastName')}</Label>
                <Input id="lastName" {...nameForm.register('lastName')} />
                {nameForm.formState.errors.lastName && <p className="text-sm text-destructive">{nameForm.formState.errors.lastName.message}</p>}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">{t('settings.save_button')}</Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_email_title')}</CardTitle>
          <CardDescription>{t('account.security.update_email_desc')}</CardDescription>
        </CardHeader>
        <form onSubmit={emailForm.handleSubmit(onEmailSubmit)}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="newEmail">{t('account.security.new_email_label')}</Label>
              <Input id="newEmail" type="email" {...emailForm.register('newEmail')} />
               {emailForm.formState.errors.newEmail && <p className="text-sm text-destructive">{emailForm.formState.errors.newEmail.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="emailPassword">{t('account.security.current_password_label')}</Label>
              <Input id="emailPassword" type="password" {...emailForm.register('password')} />
               {emailForm.formState.errors.password && <p className="text-sm text-destructive">{emailForm.formState.errors.password.message}</p>}
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">{t('settings.save_button')}</Button>
          </CardFooter>
        </form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('account.security.update_password_title')}</CardTitle>
          <CardDescription>{t('account.security.update_password_desc')}</CardDescription>
        </CardHeader>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">{t('account.security.current_password_label')}</Label>
              <Input id="currentPassword" type="password" {...passwordForm.register('currentPassword')} />
              {passwordForm.formState.errors.currentPassword && <p className="text-sm text-destructive">{passwordForm.formState.errors.currentPassword.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">{t('account.security.new_password_label')}</Label>
              <Input id="newPassword" type="password" {...passwordForm.register('newPassword')} />
              {passwordForm.formState.errors.newPassword && <p className="text-sm text-destructive">{passwordForm.formState.errors.newPassword.message}</p>}
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <Button type="submit">{t('settings.save_button')}</Button>
          </CardFooter>
        </form>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle>{t('account.security.two_factor_title')}</CardTitle>
          <CardDescription>{t('account.security.two_factor_desc')}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                    <Label className="text-base">{t('account.security.two_factor_enable')}</Label>
                    <p className="text-sm text-muted-foreground">{t('account.security.two_factor_coming_soon')}</p>
                </div>
                <Switch
                    checked={is2faEnabled}
                    onCheckedChange={handle2faToggle}
                    aria-label="Toggle Two-Factor Authentication"
                />
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
