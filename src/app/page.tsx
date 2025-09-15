
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from 'next/image';
import Link from 'next/link';
import { Search, Store, Utensils, Stethoscope, Scissors } from 'lucide-react';
import { Recommendations } from "@/components/recommendations";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import heroImageData from '@/lib/placeholder-images.json';
const heroImage = heroImageData.placeholderImages.find(p => p.id === 'hero-1');

const categories = [
  { name: 'Restaurantes', icon: Utensils, href: '/search?category=restaurant' },
  { name: 'Tiendas', icon: Store, href: '/search?category=store' },
  { name: 'Farmacias', icon: Stethoscope, href: '/search?category=pharmacy' },
  { name: 'Peluquerías', icon: Scissors, href: '/search?category=hairdresser' },
]

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full relative text-center py-16 md:py-20 lg:py-32 bg-card">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-20"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-6xl font-headline text-primary mb-4">ComunaClick</h1>
          <p className="text-md md:text-2xl text-foreground mb-8 max-w-3xl mx-auto">Descubre y apoya el comercio local. Todo lo que necesitas, a un click de distancia.</p>
          <form action="/search" method="GET" className="max-w-2xl mx-auto">
            <div className="relative">
              <Input
                type="search"
                name="q"
                placeholder="Busca un producto, servicio o negocio..."
                className="w-full pl-10 pr-24 h-12 text-base rounded-full shadow-lg md:pl-12 md:pr-24 md:h-14 md:text-lg"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground md:h-6 md:w-6" />
              <Button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 rounded-full px-4 text-sm md:h-11 md:px-6 md:text-base">
                Buscar
              </Button>
            </div>
          </form>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-headline text-center mb-8 md:mb-10">Explora por Categoría</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href={category.href} key={category.name} legacyBehavior>
                <a className="group">
                  <Card className="text-center p-4 md:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-2 border-transparent hover:border-primary">
                    <CardContent className="flex flex-col items-center justify-center gap-2 md:gap-4">
                      <category.icon className="h-10 w-10 md:h-12 md:w-12 text-primary" strokeWidth={1.5}/>
                      <span className="text-base md:text-lg font-semibold font-headline">{category.name}</span>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-headline text-center mb-8 md:mb-10">Recomendado para ti</h2>
          <Suspense fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <Skeleton className="h-40 w-full mb-4" />
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          }>
            <Recommendations />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
