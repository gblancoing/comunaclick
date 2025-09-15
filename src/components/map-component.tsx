"use client";
import { Map, AdvancedMarker, Pin, useApiIsLoaded } from '@vis.gl/react-google-maps';
import type { Business } from '@/lib/types';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

type MapProps = {
  businesses: Business[];
};

// Light theme map style
const lightMapStyle = [];

// Dark theme map style
const darkMapStyle = [
    { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
    {
        featureType: "administrative.locality",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "poi.park",
        elementType: "geometry",
        stylers: [{ color: "#263c3f" }],
    },
    {
        featureType: "poi.park",
        elementType: "labels.text.fill",
        stylers: [{ color: "#6b9a76" }],
    },
    {
        featureType: "road",
        elementType: "geometry",
        stylers: [{ color: "#38414e" }],
    },
    {
        featureType: "road",
        elementType: "geometry.stroke",
        stylers: [{ color: "#212a37" }],
    },
    {
        featureType: "road",
        elementType: "labels.text.fill",
        stylers: [{ color: "#9ca5b3" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry",
        stylers: [{ color: "#746855" }],
    },
    {
        featureType: "road.highway",
        elementType: "geometry.stroke",
        stylers: [{ color: "#1f2835" }],
    },
    {
        featureType: "road.highway",
        elementType: "labels.text.fill",
        stylers: [{ color: "#f3d19c" }],
    },
    {
        featureType: "transit",
        elementType: "geometry",
        stylers: [{ color: "#2f3948" }],
    },
    {
        featureType: "transit.station",
        elementType: "labels.text.fill",
        stylers: [{ color: "#d59563" }],
    },
    {
        featureType: "water",
        elementType: "geometry",
        stylers: [{ color: "#17263c" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.fill",
        stylers: [{ color: "#515c6d" }],
    },
    {
        featureType: "water",
        elementType: "labels.text.stroke",
        stylers: [{ color: "#17263c" }],
    },
];

export function MapComponent({ businesses }: MapProps) {
    const { resolvedTheme } = useTheme();
    const [mapStyle, setMapStyle] = useState(lightMapStyle);
    const [mounted, setMounted] = useState(false);
    const apiIsLoaded = useApiIsLoaded();

    useEffect(() => {
        setMounted(true);
    }, []);
    
    useEffect(() => {
        if(mounted) {
            setMapStyle(resolvedTheme === 'dark' ? darkMapStyle : lightMapStyle);
        }
    }, [resolvedTheme, mounted]);
    
    const center = businesses.length > 0 ? businesses[0].coords : { lat: -33.4379, lng: -70.6506 };

    if (!apiIsLoaded) {
      return <div className="h-full w-full bg-muted animate-pulse rounded-lg" />;
    }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-md border">
      <Map
        key={resolvedTheme}
        style={{ width: '100%', height: '100%' }}
        defaultCenter={center}
        defaultZoom={13}
        mapId="comuna_click_map"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        styles={mapStyle}
      >
        {businesses.map((business) => (
          <AdvancedMarker key={business.id} position={business.coords}>
             <Pin
                background={'hsl(var(--primary))'}
                borderColor={'hsl(var(--primary-foreground))'}
                glyphColor={'hsl(var(--primary-foreground))'}
             />
          </AdvancedMarker>
        ))}
      </Map>
    </div>
  );
}
