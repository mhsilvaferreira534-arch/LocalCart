"use client";

import Image from 'next/image';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Minus, Plus, X, ShoppingCart } from 'lucide-react';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Separator } from './ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';

export function Cart() {
  const { cart, removeItem, updateQuantity, getCartTotal, checkout, getCartItemCount } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleCheckout = () => {
    checkout();
    toast({
      title: t('cart.checkout_success_title'),
      description: t('cart.checkout_success_desc'),
    });
  };

  const total = getCartTotal();
  const itemCount = getCartItemCount();

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
       <SheetHeader className="px-6">
        <SheetTitle>{t('cart.title')} ({itemCount})</SheetTitle>
      </SheetHeader>
      <Separator />
      {cart.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center space-y-4">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <p className="text-muted-foreground">{t('cart.empty')}</p>
        </div>
      ) : (
        <>
        <ScrollArea className="flex-1 px-6">
            <div className="flex flex-col gap-4 py-4">
            {cart.map((item) => {
              const image = getPlaceholderImage(item.imageUrlId);
              return (
                <div key={item.id} className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                        {image && (
                            <div className="relative h-20 w-20 overflow-hidden rounded-md">
                                <Image
                                src={image.imageUrl}
                                alt={item.name}
                                fill
                                className="object-cover"
                                data-ai-hint={image.imageHint}
                                />
                            </div>
                        )}
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-muted-foreground">
                                ${item.price.toFixed(2)}
                            </p>
                            <div className="mt-2 flex items-center">
                                <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                <Minus className="h-3 w-3" />
                                </Button>
                                <span className="w-8 text-center">{item.quantity}</span>
                                <Button
                                variant="outline"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                <Plus className="h-3 w-3" />
                                </Button>
                            </div>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeItem(item.id)}>
                        <X className="h-4 w-4" />
                    </Button>
                </div>
              )
            })}
            </div>
        </ScrollArea>
        <SheetFooter className="px-6 py-4 bg-secondary/50">
            <div className='w-full space-y-4'>
                <div className="flex justify-between text-lg font-medium">
                    <p>{t('cart.total')}</p>
                    <p>${total.toFixed(2)}</p>
                </div>
                <SheetClose asChild>
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleCheckout}>
                        {t('cart.checkout')}
                    </Button>
                </SheetClose>
            </div>
        </SheetFooter>
        </>
      )}
    </SheetContent>
  );
}
