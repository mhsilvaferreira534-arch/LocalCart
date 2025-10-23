
import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import type { Seller } from '@/lib/types';
import { getTranslations } from 'next-intl/server';
import { LanguageProvider, useLanguage } from '@/context/language-context';

export async function generateStaticParams() {
  const sellers = new Set(products.map((p) => p.seller.id));
  return Array.from(sellers).map((id) => ({ id }));
}

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount: number }) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
      ))}
      <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
    </div>
  );
};


export default function SellerPage({ params }: { params: { id: string } }) {

  const sellerProducts = products.filter((p) => p.seller.id === params.id);
  const seller = sellerProducts.length > 0 ? sellerProducts[0].seller : null;

  if (!seller) {
    notFound();
  }

  return (
    <LanguageProvider>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-6 mb-12 text-center md:flex-row md:text-left">
          <Avatar className="h-28 w-28 border-4 border-primary/20">
            <AvatarImage src={seller.avatarUrl} alt={seller.name} />
            <AvatarFallback>{seller.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-headline">{seller.name}</h1>
            <div className="mt-2 flex items-center justify-center gap-2 md:justify-start">
                <StarRating rating={seller.rating} reviewCount={seller.reviewCount} />
            </div>
            <p className="mt-2 text-muted-foreground max-w-lg mx-auto md:mx-0">
                Member since 2023. Dedicated to bringing you the best local products with a smile.
            </p>
          </div>
        </div>

        <h2 className="mb-8 text-2xl font-bold font-headline border-b pb-2">Products by {seller.name}</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </LanguageProvider>
  );
}
