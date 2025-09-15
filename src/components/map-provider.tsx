'use client';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ReactNode } from 'react';

export default function MapProvider({ children }: { children: ReactNode }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    // If the API key is not available, we will render the children without the map provider.
    // The components that use the map will handle their own state.
    return <>{children}</>;
  }

  return <APIProvider apiKey={apiKey}>{children}</APIProvider>;
}
