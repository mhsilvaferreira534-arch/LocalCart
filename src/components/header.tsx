
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Package, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import { Cart } from '@/components/cart';
import {
  Sheet,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useLanguage } from '@/context/language-context';
import { useUser as useFirebaseUser } from '@/firebase'; // Renamed to avoid conflict

export function Header() {
  const { getCartItemCount } = useCart();
  const { t } = useLanguage();
  const { user, isUserLoading } = useFirebaseUser();
  const itemCount = getCartItemCount();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block font-headline">
            LocalCart
          </span>
        </Link>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
            {t('header.products')}
          </Link>
          <Link href="/orders" className="transition-colors hover:text-foreground/80 text-foreground/60">
            {t('header.orders')}
          </Link>
          <Link href="/settings" className="transition-colors hover:text-foreground/80 text-foreground/60">
            {t('header.settings')}
          </Link>
        </nav>
        <div className="flex items-center justify-end space-x-4">
           <Sheet>
            <SheetTrigger asChild>
               <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <Cart />
          </Sheet>
          {mounted && (
            <>
              {isUserLoading ? null : user ? (
                <Link href="/account">
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <Link href="/login">
                  <Button variant="outline">{t('header.login')}</Button>
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
