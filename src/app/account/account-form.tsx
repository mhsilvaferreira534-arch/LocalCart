'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/context/language-context';
import type { UserAccount } from '@/lib/types';

interface AccountFormProps {
  onSubmit: (values: { firstName: string; lastName: string }) => void;
  initialData: Pick<UserAccount, 'firstName' | 'lastName'>;
}

export function AccountForm({ onSubmit, initialData }: AccountFormProps) {
  const { t } = useLanguage();

  const accountSchema = z.object({
    firstName: z.string().min(1, t('signup.errors.firstName_required')),
    lastName: z.string().min(1, t('signup.errors.lastName_required')),
  });

  const form = useForm<z.infer<typeof accountSchema>>({
    resolver: zodResolver(accountSchema),
    defaultValues: initialData,
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
                <FormItem>
                <FormLabel>{t('signup.firstName_label')}</FormLabel>
                <FormControl>
                    <Input {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
                <FormItem>
                <FormLabel>{t('signup.lastName_label')}</FormLabel>
                <FormControl>
                    <Input {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <Button type="submit">{t('settings.save_button')}</Button>
      </form>
    </Form>
  );
}
