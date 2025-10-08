import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductReviews } from '@/components/product-reviews';
import { AddToCartButton } from './add-to-cart-button';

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
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="flex flex-col gap-4">
          <div className="aspect-square relative w-full overflow-hidden rounded-xl shadow-lg">
            {image && (
              <Image
                src={image.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={image.imageHint}
                priority
              />
            )}
          </div>
        </div>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight font-headline">{product.name}</h1>
          <p className="text-3xl font-semibold text-primary">${product.price.toFixed(2)}</p>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          <AddToCartButton product={product} />
        </div>
      </div>

      <div className="mt-16">
        <Tabs defaultValue="description">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose max-w-none text-foreground/90">
              <p>{product.longDescription}</p>
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <ProductReviews product={product} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
