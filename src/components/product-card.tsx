
"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useCart } from '@/context/cart-context';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ShoppingCart, Star, PackageX, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';
import { Badge } from '@/components/ui/badge';
import { useWishlist } from '@/context/wishlist-context';
import { cn } from '@/lib/utils';


interface ProductCardProps {
  product: Product;
}

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  if (reviewCount === 0) {
    return <div className="h-5" />; // Placeholder to keep layout consistent
  }
  
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-1">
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
  const { wishlist, toggleWishlist } = useWishlist();
  const imagePlaceholder = getPlaceholderImage(product.imageUrlId);
  const imageUrl = product.imageUrl || imagePlaceholder?.imageUrl;
  const imageHint = product.imageUrl ? product.name : imagePlaceholder?.imageHint;


  const isInWishlist = wishlist.some(item => item.id === product.id);
  
  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0) {
       toast({
        variant: "destructive",
        title: t('product.out_of_stock_title'),
        description: t('product.out_of_stock_desc', { name: product.name }),
      });
      return;
    }
    addItem({ id: product.id, name: product.name, price: product.price, imageUrlId: product.imageUrlId, imageUrl: product.imageUrl });
    toast({
      title: t('product.added_to_cart_title'),
      description: t('product.added_to_cart_desc', { name: product.name }),
    });
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
     toast({
      title: isInWishlist ? t('account.wishlist.removed_title') : t('account.wishlist.added_title'),
      description: `${product.name} ${isInWishlist ? t('account.wishlist.removed_desc') : t('account.wishlist.added_desc')}`,
    });
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-xl shadow-sm transition-all hover:shadow-lg group border-0">
      <Link href={`/products/${product.id}`} className="flex h-full flex-col">
        <CardHeader className="p-0">
          <div className="aspect-square relative w-full overflow-hidden rounded-t-xl">
              {imageUrl && (
                <Image
                src={imageUrl}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                data-ai-hint={imageHint}
                />
              )}
              <Button 
                size="icon" 
                variant="ghost" 
                className="absolute top-2 left-2 bg-background/50 backdrop-blur-sm hover:bg-background/75 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleWishlistToggle}
                >
                <Heart className={cn("h-5 w-5", isInWishlist ? "fill-red-500 text-red-500" : "text-foreground")} />
              </Button>
              {product.stock === 0 && (
                <Badge variant="destructive" className="absolute top-2 right-2">{t('product.out_of_stock')}</Badge>
              )}
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-4 bg-card rounded-b-xl">
          <CardTitle className="text-lg font-bold font-headline line-clamp-1">{product.name}</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 p-4 pt-4 bg-card rounded-b-xl">
            <StarRating rating={averageRating} reviewCount={product.reviews.length} />
            <div className="flex w-full items-center justify-between pt-2">
                <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
                <Button onClick={handleAddToCart} size="icon" disabled={product.stock === 0}>
                    {product.stock > 0 ? <ShoppingCart className="h-5 w-5" /> : <PackageX className="h-5 w-5" />}
                </Button>
            </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
