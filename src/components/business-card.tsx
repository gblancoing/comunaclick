import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Business } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Utensils, Stethoscope, Scissors, Store } from 'lucide-react';

const categoryIcons = {
  restaurant: <Utensils className="h-4 w-4" />,
  pharmacy: <Stethoscope className="h-4 w-4" />,
  hairdresser: <Scissors className="h-4 w-4" />,
  store: <Store className="h-4 w-4" />,
};

const categoryLabels: { [key: string]: string } = {
  restaurant: 'Restaurante',
  pharmacy: 'Farmacia',
  hairdresser: 'Peluquería',
  store: 'Tienda',
};

type BusinessCardProps = {
  business: Business;
};

export function BusinessCard({ business }: BusinessCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === business.imageId);

  return (
    <Link href={`/business/${business.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-shadow duration-300 hover:shadow-lg">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={business.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex flex-col justify-between h-[calc(100%-12rem)]">
          <div>
            <Badge variant="secondary" className="mb-2">
              {categoryIcons[business.category]}
              <span className="ml-1">{categoryLabels[business.category]}</span>
            </Badge>
            <CardTitle className="font-headline text-xl mb-2 leading-tight">{business.name}</CardTitle>
            <p className="text-sm text-muted-foreground line-clamp-2">{business.description}</p>
          </div>
          <div className="flex items-center justify-end text-sm font-semibold text-primary mt-4">
            Ver más
            <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
