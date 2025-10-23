
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';

export function SellTab() {
  const { t } = useLanguage();

  // For now, we'll just show all products as if this user is selling them.
  const userProducts = products;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.sell.title')}</CardTitle>
        <CardDescription>{t('account.sell.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {userProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">{t('account.sell.empty_desc')}</p>
            <Button className="mt-4">{t('account.sell.add_button')}</Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-end">
              <Button>{t('account.sell.add_button')}</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
