
"use client";

import Image from 'next/image';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Minus, Plus, X, ShoppingCart, Truck, Home, Briefcase, MapPin as MapPinIcon, PlusCircle } from 'lucide-react';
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
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Subscription, Address } from '@/lib/types';
import { useState } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import Link from 'next/link';

const AddressIcon = ({ type }: { type: Address['type'] }) => {
  switch (type) {
    case 'Home':
      return <Home className="h-4 w-4 mr-2" />;
    case 'Work':
      return <Briefcase className="h-4 w-4 mr-2" />;
    default:
      return <MapPinIcon className="h-4 w-4 mr-2" />;
  }
};

export function Cart() {
  const { cart, removeItem, updateQuantity, getCartTotal, checkout, getCartItemCount } = useCart();
  const { toast } = useToast();
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();

  const [addresses] = useLocalStorage<Address[]>('user-addresses', []);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [shippingCost, setShippingCost] = useState<number | null>(null);

  const subscriptionsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'subscriptions');
  }, [firestore, user]);

  const { data: subscriptions } = useCollection<Subscription>(subscriptionsQuery);
  const isSubscriber = subscriptions?.some(sub => sub.status === 'active') ?? false;

  const handleCheckout = () => {
    checkout(shippingCost ?? 0);
    toast({
      title: t('cart.checkout_success_title'),
      description: t('cart.checkout_success_desc'),
    });
    setShippingCost(null);
    setSelectedAddressId(null);
  };

  const calculateShipping = (addressId: string) => {
    setSelectedAddressId(addressId);
    if(isSubscriber) {
      setShippingCost(0);
      toast({ title: t('shipping.free_shipping_subscriber_title'), description: t('shipping.free_shipping_subscriber_desc') });
    } else if (addressId) {
      // Mock calculation
      setShippingCost(15.00);
      toast({ title: t('shipping.calculated_title'), description: t('shipping.calculated_desc', { cost: (15.00).toFixed(2) }) });
    } else {
      setShippingCost(null);
    }
  }

  const subtotal = getCartTotal();
  const total = subtotal + (shippingCost ?? 0);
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
              const imagePlaceholder = getPlaceholderImage(item.imageUrlId);
              const imageUrl = item.imageUrl || imagePlaceholder?.imageUrl;
              const imageHint = item.imageUrl ? item.name : imagePlaceholder?.imageHint;
              return (
                <div key={item.id} className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                        {imageUrl && (
                            <div className="relative h-20 w-20 overflow-hidden rounded-md">
                                <Image
                                src={imageUrl}
                                alt={item.name}
                                fill
                                className="object-cover"
                                data-ai-hint={imageHint}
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
        <div className="border-t px-6 py-4">
          <h4 className="text-lg font-medium mb-4">{t('shipping.title')}</h4>
           {user && addresses.length > 0 ? (
              <Select onValueChange={calculateShipping} value={selectedAddressId || undefined}>
                <SelectTrigger>
                  <SelectValue placeholder={t('shipping.select_address')} />
                </SelectTrigger>
                <SelectContent>
                  {addresses.map(address => (
                    <SelectItem key={address.id} value={address.id!}>
                       <div className="flex items-center">
                        <AddressIcon type={address.type} />
                        <span>{address.street}, {address.city}</span>
                       </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
           ) : (
             <div className="text-center text-sm text-muted-foreground p-4 border rounded-md bg-muted/50">
               <p>{user ? t('shipping.no_address_found') : t('shipping.login_to_calculate')}</p>
               <Button variant="link" asChild className="mt-2">
                 <Link href={user ? "/account" : "/login"}>
                   {user ? t('shipping.add_address_link') : t('header.login')}
                 </Link>
               </Button>
             </div>
           )}
        </div>
        <SheetFooter className="px-6 py-4 bg-secondary/50 mt-auto">
            <div className='w-full space-y-2'>
                 <div className="flex justify-between text-sm">
                    <p>{t('cart.subtotal')}</p>
                    <p>${subtotal.toFixed(2)}</p>
                </div>
                {shippingCost !== null && (
                  <div className="flex justify-between text-sm">
                    <p>{t('shipping.label')}</p>
                    <p>{shippingCost === 0 ? t('shipping.free') : `$${shippingCost.toFixed(2)}`}</p>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                    <p>{t('cart.total')}</p>
                    <p>${total.toFixed(2)}</p>
                </div>
                <SheetClose asChild>
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleCheckout} disabled={shippingCost === null}>
                        {shippingCost === null ? t('shipping.calculate_to_checkout') : t('cart.checkout')}
                    </Button>
                </SheetClose>
            </div>
        </SheetFooter>
        </>
      )}
    </SheetContent>
  );
}
