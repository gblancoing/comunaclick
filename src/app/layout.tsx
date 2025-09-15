
'use client';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import './globals.css';
import MapProvider from '@/components/map-provider';
import { CartProvider } from '@/hooks/use-cart';
import { usePathname } from 'next/navigation';
import { ThemeProvider } from '@/components/theme-provider';


// This is a client component, so we can't use Metadata here.
// export const metadata: Metadata = {
//   title: 'ComunaClick',
//   description: 'Descubre y apoya el comercio local en tu comuna.',
//   icons: {
//     icon: '/favicon.ico',
//   },
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');

  return (
    <html lang="es" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <title>ComunaClick</title>
        <meta name="description" content="Descubre y apoya el comercio local en tu comuna." />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Exo+2:wght@700&family=Roboto:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <MapProvider>
              <div className={`flex flex-col min-h-screen ${isDashboard ? '' : ''}`}>
                {!isDashboard && <Header />}
                <main className={`${isDashboard ? '' : 'flex-grow'}`}>{children}</main>
                {!isDashboard && <Footer />}
              </div>
              <Toaster />
            </MapProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
