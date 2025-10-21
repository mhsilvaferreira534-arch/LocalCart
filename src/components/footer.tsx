import { Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold font-headline">LocalCart</h3>
            <p className="mt-2 text-sm text-muted-foreground">Your friendly neighborhood online store.</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold font-headline">Fale Conosco</h3>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-primary" />
                  <a href="mailto:mhsilvaferreira534@gmail.com" className="hover:text-primary transition-colors">
                    mhsilvaferreira534@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <a href="tel:+5581998036831" className="hover:text-primary transition-colors">
                    (81) 99803-6831
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold font-headline">Links Rápidos</h3>
              <ul className="mt-2 space-y-2 text-sm">
                <li><Link href="/" className="hover:text-primary transition-colors">Produtos</Link></li>
                <li><Link href="/orders" className="hover:text-primary transition-colors">Pedidos</Link></li>
                <li><Link href="/account" className="hover:text-primary transition-colors">Minha Conta</Link></li>
                <li><Link href="/settings" className="hover:text-primary transition-colors">Configurações</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-muted-foreground/10 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} LocalCart. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
