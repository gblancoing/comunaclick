
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from './logo';
import { PackagePlus, Menu, Search, Home, Gift } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navLinks = [
  { href: "/search", label: "Explorar", icon: Search},
  { href: "#", label: "Ofertas", icon: Gift},
  { href: "#", label: "Blog", icon: Home},
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <div className="md:hidden mr-4">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu />
                        <span className="sr-only">Abrir menú</span>
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                    <div className="p-4">
                        <Link href="/" className="mb-6 flex items-center" prefetch={false}>
                            <Logo className="h-6 w-auto" />
                        </Link>
                        <nav className="flex flex-col space-y-2">
                          {navLinks.map(({href, label, icon: Icon}) => (
                            <Link key={label} href={href} className="flex items-center gap-3 rounded-md px-3 py-2 text-base font-medium text-foreground hover:bg-accent" prefetch={false}>
                                <Icon className="h-5 w-5" />
                                {label}
                            </Link>
                          ))}
                        </nav>
                    </div>
                </SheetContent>
            </Sheet>
        </div>

        <Link href="/" className="mr-6 flex items-center" prefetch={false}>
          <Logo className="h-6 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map(({href, label}) => (
            <Link key={label} href={href} className="transition-colors hover:text-primary" prefetch={false}>
                {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center ml-auto">
          <Button asChild>
            <Link href="/register">
              <PackagePlus className="mr-0 md:mr-2 h-4 w-4" />
              <span className="hidden md:inline">Registra tu negocio</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
