"use client";

import { useState } from 'react';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';

const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { t } = useLanguage();

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-center md:text-4xl font-headline">
        {t('home.title')}
      </h1>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            onClick={() => setSelectedCategory(category)}
            className={cn(
                "capitalize transition-colors duration-200",
                selectedCategory === category && 'bg-primary text-primary-foreground'
            )}
          >
            {category === 'All' ? t('home.all_category') : t(`categories.${category.toLowerCase()}`)}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={{...product, name: t(`products.${product.id}.name`), description: t(`products.${product.id}.description`)}} />
        ))}
      </div>
    </div>
  );
}
