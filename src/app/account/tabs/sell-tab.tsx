
"use client";

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import useLocalStorage from '@/hooks/use-local-storage';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/product-card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { products as initialProducts } from '@/lib/data';

const regions = [...Array.from(new Set(initialProducts.map((p) => p.region)))];
const categories = [...Array.from(new Set(initialProducts.map((p) => p.category)))];

const productSchema = z.object({
  name: z.string().min(1, { message: "errors.name_required" }),
  description: z.string().min(1, { message: "errors.description_required" }),
  longDescription: z.string().min(1, { message: "errors.longDescription_required" }),
  price: z.coerce.number().positive({ message: "errors.price_required" }),
  category: z.string().min(1, { message: "errors.category_required" }),
  stock: z.coerce.number().min(0, { message: "errors.stock_required" }),
  region: z.string().min(1, { message: "errors.region_required" }),
  imageUrl: z.string().url({ message: "errors.imageUrl_invalid" }).optional().or(z.literal('')),
});

type ProductFormValues = z.infer<typeof productSchema>;

export function SellTab() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [userProducts, setUserProducts] = useLocalStorage<Product[]>('user-products', []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = (data: ProductFormValues) => {
    const newProduct: Product = {
      ...data,
      id: `user-prod-${Date.now()}`,
      imageUrlId: 'placeholder', // Using a generic placeholder
      imageUrl: data.imageUrl || undefined,
      reviews: [],
      tags: [],
      seller: { // Using mock seller data
        id: 'local-user',
        name: 'Local User',
        rating: 0,
        reviewCount: 0,
        avatarUrl: "https://i.ibb.co/L1LQtBm/pexels-justin-shaifer-1222271.jpg"
      },
    };
    setUserProducts([...userProducts, newProduct]);
    toast({
      title: t('account.sell.product_added_title'),
      description: t('account.sell.product_added_desc', { name: newProduct.name }),
    });
    form.reset();
    setIsDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.sell.title')}</CardTitle>
        <CardDescription>{t('account.sell.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end mb-6">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>{t('account.sell.add_button')}</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>{t('account.sell.add_title')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('account.sell.form.name')}</Label>
                  <Input id="name" {...form.register('name')} />
                  {form.formState.errors.name && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.name.message}`)}</p>}
                </div>

                <div className="space-y-2">
                   <Label htmlFor="imageUrl">{t('account.sell.form.imageUrl')}</Label>
                   <Input id="imageUrl" {...form.register('imageUrl')} placeholder="https://..." />
                   {form.formState.errors.imageUrl && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.imageUrl.message}`)}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{t('account.sell.form.description')}</Label>
                  <Textarea id="description" {...form.register('description')} />
                  {form.formState.errors.description && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.description.message}`)}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="longDescription">{t('account.sell.form.longDescription')}</Label>
                  <Textarea id="longDescription" {...form.register('longDescription')} />
                  {form.formState.errors.longDescription && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.longDescription.message}`)}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="price">{t('account.sell.form.price')}</Label>
                        <Input id="price" type="number" step="0.01" {...form.register('price')} />
                        {form.formState.errors.price && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.price.message}`)}</p>}
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="stock">{t('account.sell.form.stock')}</Label>
                        <Input id="stock" type="number" {...form.register('stock')} />
                        {form.formState.errors.stock && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.stock.message}`)}</p>}
                    </div>
                </div>

                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="category">{t('account.sell.form.category')}</Label>
                        <Controller
                            name="category"
                            control={form.control}
                            render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                <SelectValue placeholder={t('account.sell.form.select_category')} />
                                </SelectTrigger>
                                <SelectContent>
                                {categories.map((cat) => <SelectItem key={cat} value={cat}>{t(`categories.${cat.toLowerCase()}`)}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            )}
                        />
                        {form.formState.errors.category && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.category.message}`)}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="region">{t('account.sell.form.region')}</Label>
                         <Controller
                            name="region"
                            control={form.control}
                            render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <SelectTrigger>
                                <SelectValue placeholder={t('account.sell.form.select_region')} />
                            </SelectTrigger>
                            <SelectContent>
                                {regions.map((reg) => <SelectItem key={reg} value={reg}>{reg}</SelectItem>)}
                            </SelectContent>
                            </Select>
                            )}
                        />
                        {form.formState.errors.region && <p className="text-sm text-destructive mt-1">{t(`account.sell.${form.formState.errors.region.message}`)}</p>}
                    </div>
                </div>
                
                <DialogFooter className="pt-4">
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">{t('account.sell.form.cancel')}</Button>
                  </DialogClose>
                  <Button type="submit">{t('account.sell.form.save')}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        {userProducts.length === 0 ? (
          <div className="text-center py-12 rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20">
            <h3 className="text-xl font-semibold">{t('account.sell.empty_title')}</h3>
            <p className="text-muted-foreground mt-2">{t('account.sell.empty_desc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {userProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
