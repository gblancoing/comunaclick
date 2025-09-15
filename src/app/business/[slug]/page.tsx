import { getBusinessBySlug } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Mail, MapPin, Phone, Globe, Tag, Clock3 } from 'lucide-react';
import type { Product, Service } from '@/lib/types';
import { UpdateInfo } from '@/components/update-info';

type BusinessPageProps = {
  params: {
    slug: string;
  };
};

function ProductCard({ product }: { product: Product }) {
  const image = PlaceHolderImages.find(p => p.id === product.imageId);
  return (
    <Card className="overflow-hidden">
      {image &&
        <div className="relative h-32 w-full">
          <Image src={image.imageUrl} alt={product.name} fill className="object-cover" data-ai-hint={image.imageHint} />
        </div>
      }
      <CardContent className="p-4">
        <h4 className="font-semibold">{product.name}</h4>
        <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
        <p className="font-bold text-primary">${product.price.toLocaleString('es-CL')}</p>
      </CardContent>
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
            <div className="flex items-center text-xs text-muted-foreground mt-2">
                <Clock3 className="h-3 w-3 mr-1" />
                <span>{service.duration} min</span>
            </div>
        </div>
        <div className="text-right ml-4 shrink-0">
            <p className="font-bold text-primary">${service.price.toLocaleString('es-CL')}</p>
        </div>
      </CardContent>
    </Card>
  );
}


export default function BusinessPage({ params }: BusinessPageProps) {
  const business = getBusinessBySlug(params.slug);

  if (!business) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === business.imageId);

  return (
    <div>
        <header className="relative h-64 md:h-80 w-full">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <h1 className="text-4xl md:text-5xl font-headline">{business.name}</h1>
                <p className="text-lg text-white/90">{business.description}</p>
            </div>
        </header>

        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                <section>
                    <h2 className="text-2xl font-headline mb-4">
                        {business.category === 'restaurant' ? 'Menú' : 
                         business.category === 'hairdresser' ? 'Servicios' :
                         'Productos'}
                    </h2>

                    { (business.products && business.products.length > 0) &&
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {business.products.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    }

                    { (business.services && business.services.length > 0) &&
                        <div className="space-y-4">
                            {business.services.map(s => <ServiceCard key={s.id} service={s} />)}
                        </div>
                    }
                </section>
                </div>
                <aside className="space-y-6 md:sticky top-24 self-start">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Información</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                            <div className="flex items-start"><MapPin className="h-4 w-4 mr-3 mt-1 shrink-0 text-primary" /><span>{business.address}</span></div>
                            <div className="flex items-center"><Phone className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{business.contact.phone}</span></div>
                            <div className="flex items-center"><Mail className="h-4 w-4 mr-3 shrink-0 text-primary" /><span>{business.contact.email}</span></div>
                            <div className="flex items-center"><Globe className="h-4 w-4 mr-3 shrink-0 text-primary" /><a href={business.contact.website} target="_blank" rel="noopener noreferrer" className="hover:underline">{business.contact.website}</a></div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Horario</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-1 text-sm">
                                {Object.entries(business.hours).map(([day, time]) => (
                                    <li key={day} className="flex justify-between">
                                        <span className="font-semibold">{day}:</span>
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
