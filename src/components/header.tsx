
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Package, LayoutGrid, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/cart-context';
import { Cart } from '@/components/cart';
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { useLanguage } from '@/context/language-context';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';


export function Header() {
  const { getCartItemCount } = useCart();
  const { t } = useLanguage();
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const itemCount = getCartItemCount();

  const navLinks = [
    { href: '/', label: t('header.products'), icon: LayoutGrid },
    { href: '/orders', label: t('header.orders'), icon: Package },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Package className="h-6 w-6 text-primary" />
          <span className="font-bold hidden sm:inline-block font-headline">
            LocalCart
          </span>
        </Link>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
             <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-foreground flex items-center gap-2",
                pathname === link.href ? "text-foreground" : "text-foreground/60"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end space-x-2">
          {mounted && (
            <>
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
                    <span className="sr-only">{t('cart.title')}</span>
                  </Button>
                </SheetTrigger>
                <Cart />
              </Sheet>

              {!isUserLoading && (
                user ? (
                  <Link href="/account">
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                      <span className="sr-only">{t('header.account')}</span>
                    </Button>
                  </Link>
                ) : (
                  <Link href="/login">
                    <Button>{t('header.login')}</Button>
                  </Link>
                )
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
