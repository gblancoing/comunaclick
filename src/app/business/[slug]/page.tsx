
'use client';

import { getBusinessBySlug } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Mail, MapPin, Phone, Globe, Utensils, ShoppingCart, BookOpen, PlusCircle, ListFilter, LayoutGrid } from 'lucide-react';
import type { Product, Service, Business } from '@/lib/types';
import { UpdateInfo } from '@/components/update-info';
import { Button } from '@/components/ui/button';
import { AppointmentScheduler } from '@/components/appointment-scheduler';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { useMemo, useState } from 'react';


function ProductCard({ product, businessName }: { product: Product, businessName: string }) {
  const image = getImageById(product.imageId);
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem({ ...product, businessName });
    toast({
      title: "Producto agregado",
      description: `${product.name} fue agregado a tu carrito.`,
    })
  }

  return (
    <Card className="overflow-hidden flex flex-col group">
      {image &&
        <div className="relative h-40 w-full">
          <Image src={image.imageUrl} alt={product.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
        </div>
      }
      <CardContent className="p-3 flex-grow flex flex-col">
        <h4 className="font-semibold text-base leading-tight truncate">{product.name}</h4>
        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
        <p className="font-bold text-primary mt-auto">${new Intl.NumberFormat('es-CL').format(product.price)}</p>
      </CardContent>
      <CardFooter className="p-2 pt-0">
          <Button className="w-full" variant="outline" onClick={handleAddToCart}>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Agregar
          </Button>
      </CardFooter>
    </Card>
  );
}

function ServiceCard({ service }: { service: Service }) {
  return (
    <Card>
      <CardContent className="p-4 flex justify-between items-start">
        <div>
            <h4 className="font-semibold">{service.name}</h4>
            <p className="text-sm text-muted-foreground">{service.description}</p>
        </div>
        <div className="text-right ml-4 shrink-0">
            <p className="font-bold text-primary text-lg">${new Intl.NumberFormat('es-CL').format(service.price)}</p>
            <div className="flex items-center justify-end text-xs text-muted-foreground mt-1">
                <Clock className="h-3 w-3 mr-1" />
                <span>{service.duration} min</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProductList({ products, businessName }: { products: Product[], businessName: string }) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const categories = useMemo(() => {
        const cats = products.reduce((acc, product) => {
            const category = product.category || 'Otros';
            if (!acc.includes(category)) {
                acc.push(category);
            }
            return acc;
        }, [] as string[]);
        return cats.length > 1 ? cats : [];
    }, [products]);

    const filteredProducts = useMemo(() => {
        if (!selectedCategory) return products;
        return products.filter(p => (p.category || 'Otros') === selectedCategory);
    }, [products, selectedCategory]);

    const hasCategories = categories.length > 0;

    return (
        <div className={hasCategories ? "grid md:grid-cols-4 gap-8" : ""}>
           {hasCategories && (
               <aside className="md:col-span-1">
                  <div className="sticky top-24">
                    <h3 className="text-lg font-headline mb-4 flex items-center">
                        <ListFilter className="w-4 h-4 mr-2" />
                        Categorías
                    </h3>
                    <ul className="space-y-2">
                        <li>
                            <Button 
                                variant={!selectedCategory ? "secondary" : "ghost"}
                                className="w-full justify-start"
                                onClick={() => setSelectedCategory(null)}
                            >
                                Todas
                            </Button>
                        </li>
                        {categories.map(category => (
                            <li key={category}>
                                <Button
                                    variant={selectedCategory === category ? "secondary" : "ghost"}
                                    className="w-full justify-start"
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </Button>
                            </li>
                        ))}
                    </ul>
                  </div>
               </aside>
           )}
           <div className={hasCategories ? "md:col-span-3" : ""}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {filteredProducts.map(p => <ProductCard key={p.id} product={p} businessName={businessName}/>)}
                </div>
           </div>
        </div>
    );
}

function ActionsPanel({ business }: { business: Business }) {
    if (!business) return null;
    
    switch (business.category) {
        case 'hairdresser':
            return <div className="flex justify-center"><AppointmentScheduler business={business} /></div>;
        default:
            return null;
    }
}


export default function BusinessPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const business = useMemo(() => getBusinessBySlug(slug), [slug]);

  if (!business) {
    notFound();
  }

  const image = getImageById(business.imageId);

  return (
    <div>
        <header className="relative h-48 md:h-80 w-full">
            {image && (
                <Image
                src={image.imageUrl}
                alt={business.name}
                fill
                className="object-cover"
                priority
                data-ai-hint={image.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4 md:p-8 text-white">
                <h1 className="text-2xl md:text-5xl font-headline">{business.name}</h1>
                <p className="text-base md:text-lg text-white/90">{business.description}</p>
            </div>
        </header>

        <div className="container mx-auto px-4 py-8 md:py-12">
            <section className="space-y-8">
                <h2 className="text-2xl md:text-3xl font-headline flex items-center">
                    <LayoutGrid className="mr-3 text-primary"/>
                    {business.category === 'restaurant' ? 'Menú' : 
                        business.category === 'hairdresser' ? 'Servicios' :
                        'Productos'}
                </h2>

                { (business.products && business.products.length > 0) &&
                    <ProductList products={business.products} businessName={business.name} />
                }

                { (business.services && business.services.length > 0) &&
                    <div className="space-y-4 max-w-4xl mx-auto">
                        {business.services.map(s => <ServiceCard key={s.id} service={s} />)}
                    </div>
                }

                {business.category === 'hairdresser' && <ActionsPanel business={business} />}
            </section>
        </div>

        <footer className="bg-muted/50 mt-12 md:mt-20">
             <div className="container mx-auto px-4 py-10 md:py-16">
                <div className="grid md:grid-cols-3 gap-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-lg md:text-xl">Información</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-start"><MapPin className="h-4 w-4 mr-3 mt-1 shrink-0 text-primary" /><span>{business.address}</span></div>
                            <div className="flex items-center"><Phone className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{business.contact.phone}</span></div>
                            <div className="flex items-center"><Mail className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{business.contact.email}</span></div>
                            <div className="flex items-center"><Globe className="h-4 w-4 mr-3 shrink-0 text-primary" /><a href={business.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline break-all">{business.contact.website}</a></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-lg md:text-xl">Horario</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-1 text-sm">
                                {Object.entries(business.hours).map(([day, time]) => (
                                    <li key={day} className="flex justify-between">
                                        <span className="font-semibold capitalize">{day.replace(/-/g, ' a ')}:</span>
                                        <span className="text-muted-foreground">{time}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <UpdateInfo storeName={business.name} storeUrl={business.contact.website} />
                </div>
            </div>
        </footer>
    </div>
  );

    