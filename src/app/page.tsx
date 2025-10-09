"use client";

import { useState } from 'react';
import { ProductCard } from '@/components/product-card';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/context/language-context';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useLanguage();

  const filteredProducts = products.filter(product => {
      const localizedProduct = {
        ...product,
        name: t(`products.${product.id}.name`),
        description: t(`products.${product.id}.description`),
      };
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = searchTerm === '' ||
        localizedProduct.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        localizedProduct.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    }).map(product => ({
        ...product,
        name: t(`products.${product.id}.name`),
        description: t(`products.${product.id}.description`)
    }));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-center md:text-4xl font-headline">
        {t('home.title')}
      </h1>
      <div className="mx-auto mb-8 max-w-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for products..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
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
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
