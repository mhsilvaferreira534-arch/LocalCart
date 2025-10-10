'use client';

import { useState } from 'react';
import { Tag, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';

export function SellTab() {
  const { t } = useLanguage();
  const [products, setProducts] = useState<any[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddProduct = () => {
    setIsDialogOpen(true);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.sell.title')}</CardTitle>
        <CardDescription>{t('account.sell.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {products.length > 0 ? (
          <div className="space-y-4">
            <Button onClick={handleAddProduct}>
              <Plus className="mr-2 h-4 w-4" /> {t('account.sell.add_button')}
            </Button>
            <div className="grid gap-4 md:grid-cols-2">
              {/* Map through user's products and render product cards */}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <Tag className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.sell.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.sell.empty_desc')}</p>
            <Button className="mt-4" onClick={handleAddProduct}>
              {t('account.sell.add_button')}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
