'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Product } from '@/lib/types';
import { useLanguage } from '@/context/language-context';

interface ProductFormProps {
  onSubmit: (values: Omit<Product, 'id' | 'seller' | 'reviews'>) => void;
  onCancel: () => void;
  initialData?: Partial<Product> | null;
}

export function ProductForm({ onSubmit, onCancel, initialData }: ProductFormProps) {
  const { t } = useLanguage();

  const productSchema = z.object({
    name: z.string().min(1, t('account.sell.errors.name_required')),
    description: z.string().min(1, t('account.sell.errors.description_required')),
    longDescription: z.string().min(1, t('account.sell.errors.longDescription_required')),
    price: z.coerce.number().min(0.01, t('account.sell.errors.price_required')),
    category: z.enum(['Office', 'Accessories', 'Electronics', 'Home', 'Bakery', 'Food', 'Apparel', 'Other'], {
      required_error: t('account.sell.errors.category_required'),
    }),
    imageUrlId: z.string().min(1, t('account.sell.errors.imageUrlId_required')),
    stock: z.coerce.number().min(0, t('account.sell.errors.stock_required')),
  });

  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData || {
      name: '',
      description: '',
      longDescription: '',
      price: 0,
      category: 'Other',
      imageUrlId: '',
      stock: 0,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.sell.form.name')}</FormLabel>
              <FormControl>
                <Input placeholder={t('account.sell.form.name_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.sell.form.description')}</FormLabel>
              <FormControl>
                <Input placeholder={t('account.sell.form.description_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="longDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.sell.form.longDescription')}</FormLabel>
              <FormControl>
                <Textarea placeholder={t('account.sell.form.longDescription_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.sell.form.price')}</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('account.sell.form.stock')}</FormLabel>
                <FormControl>
                  <Input type="number" step="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
            <FormItem>
                <FormLabel>{t('account.sell.form.category')}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                    <SelectTrigger>
                    <SelectValue placeholder={t('account.sell.form.select_category')} />
                    </SelectTrigger>
                </FormControl>
                <SelectContent>
                    <SelectItem value="Office">{t('categories.office')}</SelectItem>
                    <SelectItem value="Accessories">{t('categories.accessories')}</SelectItem>
                    <SelectItem value="Electronics">{t('categories.electronics')}</SelectItem>
                    <SelectItem value="Home">{t('categories.home')}</SelectItem>
                    <SelectItem value="Bakery">{t('categories.bakery')}</SelectItem>
                    <SelectItem value="Food">{t('categories.food')}</SelectItem>
                    <SelectItem value="Apparel">{t('categories.apparel')}</SelectItem>
                    <SelectItem value="Other">{t('account.sell.form.category_other')}</SelectItem>
                </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
          control={form.control}
          name="imageUrlId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('account.sell.form.imageUrlId')}</FormLabel>
              <FormControl>
                <Input placeholder={t('account.sell.form.imageUrlId_placeholder')} {...field} />
              </FormControl>
               <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            {t('account.addresses.form.cancel')}
          </Button>
          <Button type="submit">{t('account.sell.form.save')}</Button>
        </div>
      </form>
    </Form>
  );
}
