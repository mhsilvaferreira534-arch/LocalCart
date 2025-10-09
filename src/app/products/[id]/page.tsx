import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductReviews } from '@/components/product-reviews';
import { AddToCartButton } from './add-to-cart-button';
import { ProductDetailsClient } from './product-details-client';

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const image = getPlaceholderImage(product.imageUrlId);

  return (
    <ProductDetailsClient product={product} image={image} />
  );
}
