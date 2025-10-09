"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cart-context";
import { useLanguage } from "@/context/language-context";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@/lib/types";
import { ShoppingCart } from "lucide-react";

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, price: product.price, imageUrlId: product.imageUrlId });
    toast({
      title: t('product.added_to_cart_title'),
      description: t('product.added_to_cart_desc', { name: product.name }),
    });
  };

  return (
    <Button size="lg" onClick={handleAddToCart}>
      <ShoppingCart className="mr-2 h-5 w-5" />
      {t('product.add_to_cart')}
    </Button>
  );
}
