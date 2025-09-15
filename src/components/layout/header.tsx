
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from './logo';
import { PackagePlus, Menu, Search, Home, Gift, ShoppingCart, Trash2, Loader2, LayoutDashboard } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';
import { checkout } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import React, { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ThemeToggle } from './theme-toggle';


const navLinks = [
  { href: "/search", label: "Explorar", icon: Search},
  { href: "#", label: "Ofertas", icon: Gift},
  { href: "#", label: "Blog", icon: Home},
];


function CartSheet() {
    const { items, removeItem, clearCart, getTotal } = useCart();
    const { toast } = useToast();
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const handleCheckout = async () => {
      setIsCheckingOut(true);
      if (items.length === 0) {
        toast({
          title: "Carrito vacío",
          description: "Agrega productos a tu carrito antes de pagar.",
          variant: "destructive",
        });
        setIsCheckingOut(false);
        return;
      }

      const response = await checkout(items);
      setIsCheckingOut(false);
      
      if ('url' in response) {
        window.location.href = response.url;
      } else {
        toast({
          title: "Error en el pago",
          description: response.error,
          variant: "destructive",
        })
      }
    }
    
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart />
                    {items.length > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                            {items.length}
                        </span>
                    )}
                    <span className="sr-only">Abrir carrito</span>
                </Button>
            </SheetTrigger>
            <SheetContent className="flex flex-col">
                <SheetHeader>
                    <SheetTitle className="font-headline text-2xl">Tu Carrito</SheetTitle>
                </SheetHeader>
                {items.length > 0 ? (
                    <>
                        <div className="flex-1 overflow-y-auto -mx-6 px-6 divide-y">
                            {items.map(item => {
                                const image = getImageById(item.imageId);
                                return (
                                <div key={item.id} className="py-4 flex gap-4">
                                    {image && 
                                      <Image src={image.imageUrl} alt={item.name} width={64} height={64} className="rounded-md object-cover" />
                                    }
                                    <div className="flex-1">
                                        <h4 className="font-semibold">{item.name}</h4>
                                        <p className="text-sm text-muted-foreground">{item.businessName}</p>
                                        <p className="text-sm font-bold mt-1">${new Intl.NumberFormat('es-CL').format(item.price)}</p>
                                    </div>
                                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                                        <Trash2 className="h-4 w-4 text-destructive"/>
                                    </Button>
                                </div>
                            )})}
                        </div>
                        <SheetFooter className="mt-auto pt-6 border-t space-y-4">
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total:</span>
                                <span>${new Intl.NumberFormat('es-CL').format(getTotal())}</span>
                            </div>
                            <Button size="lg" className="w-full" onClick={handleCheckout} disabled={isCheckingOut}>
                               {isCheckingOut ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                               {isCheckingOut ? "Procesando..." : "Finalizar Compra"}
                            </Button>
                            <Button variant="outline" className="w-full" onClick={clearCart}>Vaciar Carrito</Button>
                        </SheetFooter>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4"/>
                        <h3 className="font-headline text-xl mb-2">Tu carrito está vacío</h3>
                        <p className="text-sm text-muted-foreground">Agrega productos para verlos aquí.</p>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}


export function Header() {
  const mobileNavLinks = [
    { href: "/search", label: "Explorar", icon: Search},
    { href: "/login", label: "Mi Negocio", icon: LayoutDashboard},
    { href: "#", label: "Ofertas", icon: Gift},
    { href: "#", label: "Blog", icon: Home},
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
     <TooltipProvider>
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
                          {mobileNavLinks.map(({href, label, icon: Icon}) => (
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
        <div className="flex items-center ml-auto gap-2">
          <ThemeToggle />
          <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/login">
                    <LayoutDashboard />
                    <span className="sr-only">Mi Negocio</span>
                  </Link>
                </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Mi Negocio</p>
            </TooltipContent>
          </Tooltip>

          <CartSheet />
          <Button asChild>
            <Link href="/register">
              <PackagePlus className="mr-0 md:mr-2 h-4 w-4" />
              <span className="hidden md:inline">Registra tu negocio</span>
            </Link>
          </Button>
        </div>
      </div>
      </TooltipProvider>
    </header>
  );
}
