
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Package, CreditCard, LayoutDashboard, Calendar, ClipboardList, Settings } from 'lucide-react';
import { Logo } from '@/components/layout/logo';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Separator } from '../ui/separator';

const productNavItems = [
  { href: '/dashboard', label: 'Panel Principal', icon: LayoutDashboard },
  { href: '/dashboard/sales', label: 'Ventas', icon: CreditCard },
  { href: '/dashboard/products', label: 'Productos', icon: Package },
];

const serviceNavItems = [
    { href: '/dashboard/appointments', label: 'Citas', icon: ClipboardList },
    { href: '/dashboard/calendar', label: 'Calendario', icon: Calendar },
    { href: '/dashboard/services', label: 'Servicios', icon: Settings },
];

const NavLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: React.ElementType }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} legacyBehavior>
      <a className="relative flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:text-primary">
        <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`} />
        <span className={`text-base font-medium ${isActive ? 'text-primary' : ''}`}>{label}</span>
        {isActive && (
          <motion.div
            className="absolute left-0 top-0 h-full w-1 bg-primary rounded-r-full"
            layoutId="active-nav-indicator"
          />
        )}
      </a>
    </Link>
  );
};


function SidebarNav() {
    // NOTE: In a real app, you would determine the business type from user session
    const businessType: 'product' | 'service' | 'all' = 'all';

    return (
        <div className="flex h-full flex-col">
            <div className="flex h-16 items-center border-b px-4 lg:h-20 lg:px-6">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <Logo className="h-6 w-auto" />
                </Link>
            </div>
            <div className="flex-1">
                <nav className="grid items-start gap-1 p-2 text-sm font-medium lg:px-4">
                    {(businessType === 'product' || businessType === 'all') && (
                        <>
                            {productNavItems.map((item) => (
                                <NavLink key={item.href} {...item} />
                            ))}
                        </>
                    )}
                     {(businessType === 'all') && (
                        <Separator className="my-2"/>
                     )}
                    {(businessType === 'service' || businessType === 'all') && (
                         <>
                            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Gestión de Servicios</p>
                            {serviceNavItems.map((item) => (
                                <NavLink key={item.href} {...item} />
                            ))}
                        </>
                    )}
                </nav>
            </div>
            <div className="mt-auto p-4 border-t">
                <Button variant="ghost" asChild className="w-full justify-start">
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4" />
                        Volver al inicio
                    </Link>
                </Button>
            </div>
        </div>
    )
}

export function Sidebar() {
    const [open, setOpen] = useState(false);
    return (
        <>
            {/* Mobile Sidebar */}
            <div className="md:hidden sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 sm:px-6">
                 <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0"
                        >
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 flex">
                        <SidebarNav />
                    </SheetContent>
                </Sheet>
                 <Link href="/" className="flex items-center gap-2 font-semibold">
                    <Logo className="h-6 w-auto" />
                </Link>
            </div>

            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-64 border-r bg-background">
                <SidebarNav />
            </aside>
        </>
    );
}
