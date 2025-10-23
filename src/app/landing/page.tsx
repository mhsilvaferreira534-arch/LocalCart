
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { MapPin, ShoppingBag, Users } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

interface LandingPageProps {
  onExplore: () => void;
}

export default function LandingPage({ onExplore }: LandingPageProps) {
    const { t } = useLanguage();

    const featuredProducts = products.slice(0, 4);

    return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center text-white bg-black">
           <Image
            src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Local market"
            fill
            className="object-cover opacity-50"
            data-ai-hint="local market"
          />
          <div className="relative z-10 p-4">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
              {t('landing.hero.title')}
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl">
              {t('landing.hero.subtitle')}
            </p>
            <Button size="lg" className="mt-8" onClick={onExplore}>
              {t('landing.hero.cta')}
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <MapPin className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-2xl font-bold font-headline">{t('landing.features.local.title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('landing.features.local.description')}</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-2xl font-bold font-headline">{t('landing.features.community.title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('landing.features.community.description')}</p>
              </div>
              <div className="flex flex-col items-center">
                <ShoppingBag className="h-12 w-12 text-primary" />
                <h3 className="mt-4 text-2xl font-bold font-headline">{t('landing.features.easy.title')}</h3>
                <p className="mt-2 text-muted-foreground">{t('landing.features.easy.description')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center tracking-tight md:text-4xl font-headline">
              {t('landing.featured.title')}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-center text-muted-foreground">
              {t('landing.featured.subtitle')}
            </p>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => {
                const image = getPlaceholderImage(product.imageUrlId);
                const imageUrl = product.imageUrl || image?.imageUrl;
                return (
                  <Card key={product.id} className="overflow-hidden group">
                     <Link href={`/products/${product.id}`} className="block">
                      <CardContent className="p-0">
                         <div className="aspect-square relative w-full overflow-hidden">
                          {imageUrl && (
                            <Image
                              src={imageUrl}
                              alt={t(`products.${product.id}.name`)}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                              data-ai-hint={image?.imageHint}
                            />
                          )}
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold font-headline truncate">{t(`products.${product.id}.name`)}</h4>
                          <p className="text-sm text-muted-foreground mt-1">${product.price.toFixed(2)}</p>
                        </div>
                      </CardContent>
                    </Link>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-12 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">
              {t('landing.cta.title')}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg">
              {t('landing.cta.subtitle')}
            </p>
             <div className="mt-8 flex justify-center gap-4">
                <Button size="lg" variant="secondary" asChild>
                    <Link href="/signup">{t('landing.cta.signup')}</Link>
                </Button>
                <Button size="lg" variant="outline" onClick={onExplore}>
                   {t('landing.cta.explore')}
                </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
