
"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { ShoppingCart, PackageX } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast({
        variant: "destructive",
        title: t('product.out_of_stock_title'),
        description: t('product.out_of_stock_desc', { name: product.name }),
      });
      return;
    }
    addItem({ id: product.id, name: product.name, price: product.price, imageUrlId: product.imageUrlId, imageUrl: product.imageUrl, sellerId: product.seller.id });
    toast({
      title: t('product.added_to_cart_title'),
      description: t('product.added_to_cart_desc', { name: product.name }),
    });
  };

  return (
    <Button size="lg" onClick={handleAddToCart} disabled={product.stock === 0}>
      {product.stock > 0 ? <ShoppingCart className="mr-2 h-5 w-5" /> : <PackageX className="mr-2 h-5 w-5" />}
      {product.stock > 0 ? t('product.add_to_cart') : t('product.out_of_stock')}
    </Button>
  );
}
