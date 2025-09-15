
'use client';
import { searchBusinesses } from '@/lib/data';
import { BusinessCard } from '@/components/business-card';
import { MapComponent } from '@/components/map-component';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SearchIcon } from 'lucide-react';
import { useApiIsLoaded } from '@vis.gl/react-google-maps';

type SearchPageProps = {
  searchParams: {
    q?: string;
    category?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const { q = '', category = 'all' } = searchParams;
  const businesses = searchBusinesses(q, category === 'all' ? undefined : category);
  const isMapLoaded = useApiIsLoaded();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-card p-4 rounded-lg shadow-sm mb-8">
        <form className="grid sm:grid-cols-3 gap-4 items-end">
            <div className="sm:col-span-2 grid md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="q" className="text-sm font-medium">¿Qué estás buscando?</label>
                    <Input type="search" id="q" name="q" placeholder="Producto, servicio..." defaultValue={q} />
                </div>
                <div>
                    <label htmlFor="category" className="text-sm font-medium">Categoría</label>
                    <Select name="category" defaultValue={category}>
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Todas" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todas las categorías</SelectItem>
                            <SelectItem value="restaurant">Restaurantes</SelectItem>
                            <SelectItem value="pharmacy">Farmacias</SelectItem>
                            <SelectItem value="hairdresser">Peluquerías</SelectItem>
                            <SelectItem value="store">Tiendas</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          <Button type="submit" className="w-full">
            <SearchIcon className="mr-2 h-4 w-4" />
            Filtrar
          </Button>
        </form>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="lg:h-[calc(100vh-12rem)] lg:sticky top-24">
            <h2 className="text-2xl font-headline mb-4">Resultados de la Búsqueda ({businesses.length})</h2>
            {businesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[calc(100vh-15rem)] pr-2">
                {businesses.map((business) => (
                <BusinessCard key={business.id} business={business} />
                ))}
            </div>
            ) : (
            <div className="text-center py-16">
                <p className="text-muted-foreground">No se encontraron negocios que coincidan con tu búsqueda.</p>
            </div>
            )}
        </div>
        {isMapLoaded && (
          <div className="h-96 lg:h-auto rounded-lg overflow-hidden">
              <MapComponent businesses={businesses} />
          </div>
        )}
      </div>
    </div>
  );
}
