
'use client';

import { getBusinessBySlug } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Mail, MapPin, Phone, Globe, Utensils, ShoppingCart, BookOpen, PlusCircle } from 'lucide-react';
import type { Product, Service, Business } from '@/lib/types';
import { UpdateInfo } from '@/components/update-info';
import { Button } from '@/components/ui/button';
import { AppointmentScheduler } from '@/components/appointment-scheduler';
import { useCart } from '@/hooks/use-cart';
import { useToast } from '@/hooks/use-toast';
import { useMemo } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type BusinessPageProps = {
  params: {
    slug: string;
  };
};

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
    <Card className="overflow-hidden flex flex-col">
      {image &&
        <div className="relative h-32 w-full">
          <Image src={image.imageUrl} alt={product.name} fill className="object-cover" data-ai-hint={image.imageHint} />
        </div>
      }
      <CardContent className="p-4 flex-grow">
        <h4 className="font-semibold">{product.name}</h4>
        <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
        <p className="font-bold text-primary">${new Intl.NumberFormat('es-CL').format(product.price)}</p>
      </CardContent>
      <CardFooter className="p-2 pt-0">
          <Button className="w-full" variant="outline" onClick={handleAddToCart}>
            <PlusCircle className="mr-2 h-4 w-4"/>
            Agregar al Carrito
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
    const productsByCategory = useMemo(() => {
        const hasCategories = products.some(p => p.category);
        if (!hasCategories) {
            return { 'default': products };
        }

        return products.reduce((acc, product) => {
            const category = product.category || 'Otros';
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(product);
            return acc;
        }, {} as Record<string, Product[]>);

    }, [products]);

    const categories = Object.keys(productsByCategory);

    // If there are no categories, render a simple grid
    if (categories.length === 1 && categories[0] === 'default') {
        return (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {productsByCategory.default.map(p => <ProductCard key={p.id} product={p} businessName={businessName}/>)}
            </div>
        );
    }
    
    // If there are categories, render an accordion
    return (
        <Accordion type="multiple" defaultValue={categories} className="w-full space-y-4">
            {categories.map(category => (
                <AccordionItem key={category} value={category} className="border-b-0">
                     <AccordionTrigger className="text-lg font-headline bg-muted/50 px-4 rounded-md hover:no-underline">
                        {category}
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {productsByCategory[category].map(p => <ProductCard key={p.id} product={p} businessName={businessName}/>)}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}


function RestaurantActions() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg md:text-xl flex items-center"><BookOpen className="mr-2 text-primary" /> Acciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                <Button className="w-full" variant="outline" disabled><Utensils className="mr-2" /> Reservar una mesa</Button>
                <Button className="w-full" disabled><ShoppingCart className="mr-2" /> Pedir en línea</Button>
            </CardContent>
        </Card>
    )
}

function ActionsPanel({ business }: { business: Business }) {
    if (!business) return null;
    
    switch (business.category) {
        case 'hairdresser':
            return <AppointmentScheduler business={business} />;
        case 'restaurant':
            // No action panel for restaurants with products, actions are on products themselves.
            if (business.products && business.products.length > 0) return null;
            return <RestaurantActions />;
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

        <div className="container mx-auto px-4 py-6 md:py-8">
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                <div className="md:col-span-2 space-y-8">
                <section>
                    <h2 className="text-xl md:text-2xl font-headline mb-4">
                        {business.category === 'restaurant' ? 'Menú' : 
                         business.category === 'hairdresser' ? 'Servicios' :
                         'Productos'}
                    </h2>

                    { (business.products && business.products.length > 0) &&
                       <ProductList products={business.products} businessName={business.name} />
                    }

                    { (business.services && business.services.length > 0) &&
                        <div className="space-y-4">
                            {business.services.map(s => <ServiceCard key={s.id} service={s} />)}
                        </div>
                    }
                </section>
                </div>
                <aside className="space-y-6 md:sticky top-24 self-start">
                    {business.category !== 'store' && business.category !== 'pharmacy' && 
                        <ActionsPanel business={business} />
                    }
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
                </aside>
            </div>
        </div>
    </div>
  );
}
