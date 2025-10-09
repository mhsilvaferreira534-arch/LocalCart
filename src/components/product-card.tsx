"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();
  const image = getPlaceholderImage(product.imageUrlId);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id: product.id, name: product.name, price: product.price, imageUrlId: product.imageUrlId });
    toast({
      title: t('product.added_to_cart_title'),
      description: t('product.added_to_cart_desc', { name: product.name }),
    });
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-xl">
      <Link href={`/products/${product.id}`} className="flex h-full flex-col">
        <CardHeader className="p-0">
          {image && (
            <div className="aspect-square relative w-full overflow-hidden">
                <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
                />
            </div>
          )}
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="text-lg font-medium font-headline">{product.name}</CardTitle>
          <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <p className="text-lg font-semibold text-primary">${product.price.toFixed(2)}</p>
          <Button onClick={handleAddToCart} size="icon" variant="outline">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
