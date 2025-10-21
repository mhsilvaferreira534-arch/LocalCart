'use client';

import { useState, useMemo } from 'react';
import { Tag, Plus, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import type { Product } from '@/lib/types';
import { collection, query, where } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ProductForm } from './product-form';
import { ProductCard } from '@/components/product-card';
import { Skeleton } from '@/components/ui/skeleton';

export function SellTab() {
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const productsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'products');
  }, [firestore]);
  
  const userProductsQuery = useMemoFirebase(() => {
    if (!user || !productsCollectionRef) return null;
    return query(productsCollectionRef, where('userId', '==', user.uid));
  }, [user, productsCollectionRef]);

  const { data: products, isLoading } = useCollection<Product>(userProductsQuery);

  const handleAddProduct = (values: Omit<Product, 'id' | 'seller' | 'reviews'>) => {
    if (!user || !productsCollectionRef) return;
    
    addDocumentNonBlocking(productsCollectionRef, {
      ...values,
      userId: user.uid,
      seller: { // Placeholder seller info
        id: user.uid,
        name: user.displayName || 'Anonymous',
        rating: 0,
        reviewCount: 0,
      },
      reviews: [],
    });
    setIsDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.sell.title')}</CardTitle>
        <CardDescription>{t('account.sell.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && (
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-96 w-full" />
           </div>
        )}
        {!isLoading && products && products.length > 0 ? (
          <div className="space-y-4">
             <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" /> {t('account.sell.add_button')}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] md:max-w-lg">
                <DialogHeader>
                  <DialogTitle>{t('account.sell.add_title')}</DialogTitle>
                </DialogHeader>
                <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsDialogOpen(false)} />
              </DialogContent>
            </Dialog>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        ) : (
          !isLoading && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                 <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                    <Tag className="h-16 w-16 text-muted-foreground" />
                    <h2 className="mt-4 text-xl font-semibold">{t('account.sell.empty_title')}</h2>
                    <p className="mt-2 text-muted-foreground">{t('account.sell.empty_desc')}</p>
                    <DialogTrigger asChild>
                        <Button className="mt-4">
                           {t('account.sell.add_button')}
                        </Button>
                    </DialogTrigger>
                     <DialogContent className="sm:max-w-[425px] md:max-w-lg">
                        <DialogHeader>
                        <DialogTitle>{t('account.sell.add_title')}</DialogTitle>
                        </DialogHeader>
                        <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsDialogOpen(false)} />
                    </DialogContent>
                </div>
            </Dialog>
          )
        )}
      </CardContent>
    </Card>
  );
}
