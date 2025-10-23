
"use client";

import { useWishlist } from '@/context/wishlist-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { useLanguage } from '@/context/language-context';
import { Heart } from 'lucide-react';

export function WishlistTab() {
  const { wishlist } = useWishlist();
  const { t } = useLanguage();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.wishlist.title')}</CardTitle>
        <CardDescription>{t('account.wishlist.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <Heart className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.wishlist.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.wishlist.empty_desc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
