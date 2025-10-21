'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Address } from '@/lib/types';
import { useLanguage } from '@/context/language-context';

interface AddressFormProps {
  onSubmit: (values: Omit<Address, 'id'>) => void;
  onCancel: () => void;
  initialData?: Address | null;
}

export function AddressForm({ onSubmit, onCancel, initialData }: AddressFormProps) {
  const { t } = useLanguage();

  const addressSchema = z.object({
    type: z.enum(['Home', 'Work', 'Other'], {
      required_error: t('account.addresses.errors.type_required'),
    }),
    street: z.string().min(1, t('account.addresses.errors.street_required')),
    city: z.string().min(1, t('account.addresses.errors.city_required')),
    state: z.string().min(1, t('account.addresses.errors.state_required')),
    zipCode: z.string().min(1, t('account.addresses.errors.zipCode_required')),
    country: z.string().min(1, t('account.addresses.errors.country_required')),
  });

  const form = useForm<z.infer<typeof addressSchema>>({
    resolver: zodResolver(addressSchema),
    defaultValues: initialData || {
      type: 'Home',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.addresses.form.type')}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('account.addresses.form.select_type')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Home">{t('account.addresses.type_home')}</SelectItem>
                  <SelectItem value="Work">{t('account.addresses.type_work')}</SelectItem>
                  <SelectItem value="Other">{t('account.addresses.type_other')}</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="street"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.addresses.form.street')}</FormLabel>
              <FormControl>
                <Input placeholder={t('account.addresses.form.street_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.addresses.form.city')}</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.addresses.form.state')}</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="zipCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.addresses.form.zipCode')}</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.addresses.form.country')}</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            {t('account.addresses.form.cancel')}
          </Button>
          <Button type="submit">{t('account.addresses.form.save')}</Button>
        </div>
      </form>
    </Form>
  );
}
