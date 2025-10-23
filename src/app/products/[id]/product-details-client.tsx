
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import type { Product, Subscription, Address } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductReviews } from '@/components/product-reviews';
import { AddToCartButton } from './add-to-cart-button';
import { Star, MapPin, Heart, Truck, Home, Briefcase, MapPin as MapPinIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useWishlist } from '@/context/wishlist-context';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import useLocalStorage from '@/hooks/use-local-storage';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';


interface ProductDetailsClientProps {
    product: Product;
    image: ImagePlaceholder | undefined;
}

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  if (reviewCount === 0) {
    return null;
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

const AddressIcon = ({ type }: { type: Address['type'] }) => {
  switch (type) {
    case 'Home':
      return <Home className="h-4 w-4 mr-2" />;
    case 'Work':
      return <Briefcase className="h-4 w-4 mr-2" />;
    default:
      return <MapPinIcon className="h-4 w-4 mr-2" />;
  }
};

export function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const { t } = useLanguage();
  const { wishlist, toggleWishlist } = useWishlist();
  const { toast } = useToast();
  const isInWishlist = wishlist.some(item => item.id === product.id);

  const { user } = useUser();
  const firestore = useFirestore();
  const [addresses] = useLocalStorage<Address[]>('user-addresses', []);
  const [shippingCost, setShippingCost] = useState<number | null>(null);

  const subscriptionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'subscriptions');
  }, [firestore, user]);

  const { data: subscriptions } = useCollection<Subscription>(subscriptionsQuery);
  const isSubscriber = subscriptions?.some(sub => sub.status === 'active') ?? false;

  const calculateShipping = (addressId: string) => {
    if(isSubscriber) {
      setShippingCost(0);
      toast({ title: t('shipping.free_shipping_subscriber_title'), description: t('shipping.free_shipping_subscriber_desc') });
    } else if (addressId) {
      // Mock calculation
      setShippingCost(15.00);
      toast({ title: t('shipping.calculated_title'), description: t('shipping.calculated_desc', { cost: (15.00).toFixed(2) }) });
    } else {
      setShippingCost(null);
    }
  }

  const localizedProduct = {
    ...product,
    name: t(`products.${product.id}.name`),
    description: t(`products.${product.id}.description`),
    longDescription: t(`products.${product.id}.longDescription`),
  };
  
  const imagePlaceholder = getPlaceholderImage(localizedProduct.imageUrlId);
  const imageUrl = localizedProduct.imageUrl || imagePlaceholder?.imageUrl;
  const imageHint = localizedProduct.imageUrl ? localizedProduct.name : imagePlaceholder?.imageHint;


  const handleWishlistToggle = () => {
    toggleWishlist(product);
    toast({
      title: isInWishlist ? t('account.wishlist.removed_title') : t('account.wishlist.added_title'),
      description: `${product.name} ${isInWishlist ? t('account.wishlist.removed_desc') : t('account.wishlist.added_desc')}`,
    });
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="flex flex-col gap-4">
          <div className="aspect-square relative w-full overflow-hidden rounded-xl shadow-lg">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={localizedProduct.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={imageHint}
                priority
              />
            )}
            <Button 
                size="icon" 
                variant="ghost" 
                className="absolute top-4 right-4 bg-background/50 backdrop-blur-sm hover:bg-background/75"
                onClick={handleWishlistToggle}
            >
                <Heart className={cn("h-5 w-5", isInWishlist ? "fill-red-500 text-red-500" : "text-foreground")} />
            </Button>
          </div>
        </div>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="capitalize">{localizedProduct.category}</Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    {localizedProduct.region}
                </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">{localizedProduct.name}</h1>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-2">
            <p className="text-3xl font-semibold text-primary">${localizedProduct.price.toFixed(2)}</p>
            <Link href={`/seller/${localizedProduct.seller.id}`} className="group">
              <div className="flex items-center gap-2 transition-colors duration-200 group-hover:text-primary">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={localizedProduct.seller.avatarUrl} alt={localizedProduct.seller.name} />
                    <AvatarFallback>{localizedProduct.seller.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground group-hover:text-primary">{localizedProduct.seller.name}</span>
                    <StarRating rating={localizedProduct.seller.rating} reviewCount={localizedProduct.seller.reviewCount} />
                </div>
              </div>
            </Link>
          </div>
          <p className="text-lg text-muted-foreground">{localizedProduct.description}</p>
          <AddToCartButton product={localizedProduct} />
          
          <Card>
              <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                      <Truck className="h-5 w-5 mr-2" />
                      {t('shipping.title')}
                  </CardTitle>
              </CardHeader>
              <CardContent>
                  {user && addresses.length > 0 ? (
                    <div className="space-y-4">
                      <Select onValueChange={calculateShipping}>
                        <SelectTrigger>
                          <SelectValue placeholder={t('shipping.select_address')} />
                        </SelectTrigger>
                        <SelectContent>
                          {addresses.map(address => (
                            <SelectItem key={address.id} value={address.id!}>
                               <div className="flex items-center">
                                <AddressIcon type={address.type} />
                                <span>{address.street}, {address.city}</span>
                               </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {shippingCost !== null && (
                          <p className="font-semibold text-primary">{t('shipping.cost_label')}: {shippingCost === 0 ? t('shipping.free') : `$${shippingCost.toFixed(2)}`}</p>
                      )}
                    </div>
                  ) : (
                    <div className="text-center text-sm text-muted-foreground py-2">
                       <p>{user ? t('shipping.no_address_found') : t('shipping.login_to_calculate')}</p>
                       <Button variant="link" asChild className="mt-1">
                         <Link href={user ? "/account" : "/login"}>
                           {user ? t('shipping.add_address_link') : t('header.login')}
                         </Link>
                       </Button>
                    </div>
                  )}
              </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2">
            {localizedProduct.tags.map(tag => (
                <Badge key={tag} variant="outline" className="capitalize">{tag}</Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="description">{t('product.description_tab')}</TabsTrigger>
            <TabsTrigger value="reviews">{t('product.reviews_tab')}</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none text-foreground/90 dark:prose-invert">
              <p>{localizedProduct.longDescription}</p>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <ProductReviews product={localizedProduct} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
