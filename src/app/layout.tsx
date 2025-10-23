
import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { CartProvider } from '@/context/cart-context';
import { Header } from '@/components/header';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { LanguageProvider } from '@/context/language-context';
import { AccessibilityProvider } from '@/context/accessibility-context';
import { Footer } from '@/components/footer';
import { WishlistProvider } from '@/context/wishlist-context';
import { FirebaseClientProvider } from '@/firebase';

export const metadata: Metadata = {
  title: 'LocalCart',
  description: 'Your friendly neighborhood online store.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <AccessibilityProvider>
              <FirebaseClientProvider>
                <CartProvider>
                  <WishlistProvider>
                    <div className="flex min-h-screen w-full flex-col">
                      <Header />
                      <main className="flex-grow">{children}</main>
                      <Footer />
                    </div>
                    <Toaster />
                  </WishlistProvider>
                </CartProvider>
              </FirebaseClientProvider>
            </AccessibilityProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
