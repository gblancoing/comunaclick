import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from './logo';
import { PackagePlus } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <Link href="/" className="mr-6 flex items-center" prefetch={false}>
          <Logo className="h-6 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/search" className="transition-colors hover:text-primary" prefetch={false}>
            Explorar
          </Link>
          <Link href="#" className="transition-colors hover:text-primary" prefetch={false}>
            Ofertas
          </Link>
          <Link href="#" className="transition-colors hover:text-primary" prefetch={false}>
            Blog
          </Link>
        </nav>
        <div className="flex items-center ml-auto">
          <Button asChild>
            <Link href="/register">
              <PackagePlus className="mr-2 h-4 w-4" />
              Registra tu negocio
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
