
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product, Seller } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ShoppingCart, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';

interface ProductCardProps {
  product: Product;
}

const StarRating = ({ rating, reviewCount, label }: { rating: number; reviewCount: number, label?: string }) => {
  if (reviewCount === 0) {
    return null;
  }
  
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-1">
      {label && <span className="text-xs font-medium text-muted-foreground">{label}:</span>}
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />
      ))}
      <span className="text-xs text-muted-foreground">({reviewCount})</span>
    </div>
  );
};


export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();
  const image = getPlaceholderImage(product.imageUrlId);
  
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({ id: product.id, name: product.name, price: product.price, imageUrlId: product.imageUrlId });
    toast({
      title: t('product.added_to_cart_title'),
      description: t('product.added_to_cart_desc', { name: product.name }),
    });
  };

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-xl group">
      <Link href={`/products/${product.id}`} className="flex h-full flex-col">
        <CardHeader className="p-0">
          {image && (
            <div className="aspect-square relative w-full overflow-hidden">
                <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
                />
            </div>
          )}
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <CardTitle className="text-lg font-medium font-headline line-clamp-1">{product.name}</CardTitle>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 p-4 pt-0">
            <div className="space-y-1">
                <StarRating rating={averageRating} reviewCount={product.reviews.length} label="Produto" />
                <p className="text-xs text-muted-foreground">Vendido por: <span className="font-semibold text-foreground">{product.seller.name}</span></p>
                <StarRating rating={product.seller.rating} reviewCount={product.seller.reviewCount} label="Vendedor" />
            </div>
            <div className="flex w-full items-center justify-between pt-2">
                <p className="text-lg font-semibold text-primary">${product.price.toFixed(2)}</p>
                <Button onClick={handleAddToCart} size="icon" variant="outline">
                    <ShoppingCart className="h-4 w-4" />
                </Button>
            </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
