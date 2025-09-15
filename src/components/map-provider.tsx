'use client';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

export default function MapProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
        <div className="h-full w-full flex items-center justify-center p-4">
            <div className="bg-destructive/10 border border-destructive/50 text-destructive p-4 rounded-lg text-center">
                <h3 className="font-bold">Error de configuración</h3>
                <p className="text-sm">La clave de API de Google Maps no está configurada. El mapa no se puede mostrar.</p>
            </div>
        </div>
    );
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
