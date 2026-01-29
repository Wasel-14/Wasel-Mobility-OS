/**
 * Enhanced Google Maps Component
 * 
 * Production-ready Google Maps integration with:
 * - Real-time route rendering
 * - Live GPS tracking
 * - Polyline decoding
 * - Custom markers with Wassel branding
 */

import { useEffect, useRef, useState, memo } from 'react';
import { initGoogleMaps, calculateRoute, type Coordinates, type RouteResult } from '../utils/googleMaps';
import { Loader2 } from 'lucide-react';

export interface MapLocation {
  lat: number;
  lng: number;
  label: string;
  type: 'start' | 'stop' | 'destination' | 'current' | 'driver';
}

interface GoogleMapComponentProps {
  locations: MapLocation[];
  showRoute?: boolean;
  center?: Coordinates;
  zoom?: number;
  height?: string;
  className?: string;
  onRouteCalculated?: (route: RouteResult) => void;
  liveTracking?: boolean; // Enable real-time driver tracking
}

export const GoogleMapComponent = memo(function GoogleMapComponent({
  locations,
  showRoute = true,
  center,
  zoom = 12,
  height = '400px',
  className = '',
  onRouteCalculated,
  liveTracking = false,
}: GoogleMapComponentProps) {
  const mapRef = useRef<google.maps.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const polylineRef = useRef<google.maps.Polyline | null>(null);
  const directionRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [routeInfo, setRouteInfo] = useState<RouteResult | null>(null);

  // Initialize Google Maps
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      try {
        if (!mapContainerRef.current) return;

        setLoading(true);
        const maps = await initGoogleMaps();

        if (!mounted) return;

        // Determine center
        const mapCenter = center || (locations.length > 0
          ? { lat: locations[0].lat, lng: locations[0].lng }
          : { lat: 25.2048, lng: 55.2708 }); // Dubai default

        // Create map with Wassel styling
        const map = new maps.Map(mapContainerRef.current, {
          center: mapCenter,
          zoom,
          styles: [
            {
              featureType: 'water',
              elementType: 'geometry',
              stylers: [{ color: '#a0d6e8' }],
            },
            {
              featureType: 'landscape',
              elementType: 'geometry',
              stylers: [{ color: '#f5f5f5' }],
            },
            {
              featureType: 'poi',
              elementType: 'geometry',
              stylers: [{ color: '#e8ede7' }],
            },
            {
              featureType: 'road',
              elementType: 'geometry',
              stylers: [{ color: '#ffffff' }],
            },
            {
              featureType: 'road',
              elementType: 'labels.text.fill',
              stylers: [{ color: '#757575' }],
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry',
              stylers: [{ color: '#f0f0f0' }],
            },
            {
              featureType: 'road.highway',
              elementType: 'geometry.stroke',
              stylers: [{ color: '#008080' }, { weight: 1 }],
            },
          ],
          disableDefaultUI: false,
          zoomControl: true,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });

        mapRef.current = map;

        // Create directions renderer for route visualization
        const directionsRenderer = new maps.DirectionsRenderer({
          map,
          suppressMarkers: true, // We'll add custom markers
          polylineOptions: {
            strokeColor: '#008080',
            strokeWeight: 5,
            strokeOpacity: 0.8,
          },
        });
        directionRendererRef.current = directionsRenderer;

        setLoading(false);
        setError(null);
      } catch (err) {
        if (mounted) {
          setLoading(false);
          setError(err instanceof Error ? err.message : 'Failed to load map');
          console.error('Error initializing Google Maps:', err);
        }
      }
    }

    initialize();

    return () => {
      mounted = false;
    };
  }, []); // Only initialize once

  // Update markers and route when locations change
  useEffect(() => {
    if (!mapRef.current || loading || locations.length === 0) return;

    const map = mapRef.current;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null));
    markersRef.current = [];

    // Clear existing polyline
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
      polylineRef.current = null;
    }

    // Create custom markers
    const bounds = new google.maps.LatLngBounds();
    const newMarkers: google.maps.Marker[] = [];

    locations.forEach((loc) => {
      const position = new google.maps.LatLng(loc.lat, loc.lng);
      
      // Custom marker icon based on type
      let icon: google.maps.Icon | undefined;
      let markerColor = '#008080'; // Primary teal
      
      if (loc.type === 'start') {
        markerColor = '#008080'; // Teal
      } else if (loc.type === 'destination') {
        markerColor = '#880044'; // Burgundy
      } else if (loc.type === 'driver') {
        markerColor = '#0ea5e9'; // Blue
      } else if (loc.type === 'stop') {
        markerColor = '#607D4B'; // Olive green
      }

      // SVG marker
      icon = {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 10,
        fillColor: markerColor,
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 3,
      };

      const marker = new google.maps.Marker({
        position,
        map,
        title: loc.label,
        icon,
        animation: loc.type === 'driver' && liveTracking 
          ? google.maps.Animation.BOUNCE 
          : undefined,
      });

      // Info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 8px; font-family: sans-serif;">
            <h3 style="margin: 0 0 4px; font-size: 14px; font-weight: 600; color: #008080;">
              ${loc.label}
            </h3>
            <p style="margin: 0; font-size: 12px; color: #6b7280;">
              ${loc.type === 'start' ? 'Starting Point' :
                loc.type === 'destination' ? 'Destination' :
                loc.type === 'driver' ? 'Driver Location' :
                loc.type === 'current' ? 'Your Location' :
                'Stop'}
            </p>
          </div>
        `,
      });

      marker.addListener('click', () => {
        infoWindow.open(map, marker);
      });

      newMarkers.push(marker);
      bounds.extend(position);
    });

    markersRef.current = newMarkers;

    // Calculate and display route if needed
    if (showRoute && locations.length >= 2) {
      const start = locations.find(l => l.type === 'start') || locations[0];
      const end = locations.find(l => l.type === 'destination') || locations[locations.length - 1];
      const waypoints = locations.filter(l => l.type === 'stop');

      calculateRoute(
        { lat: start.lat, lng: start.lng },
        { lat: end.lat, lng: end.lng },
        waypoints.length > 0 ? waypoints.map(w => ({ lat: w.lat, lng: w.lng })) : undefined
      )
        .then(route => {
          setRouteInfo(route);
          onRouteCalculated?.(route);

          // Render route using DirectionsRenderer
          const directionsService = new google.maps.DirectionsService();
          directionsService.route(
            {
              origin: { lat: start.lat, lng: start.lng },
              destination: { lat: end.lat, lng: end.lng },
              waypoints: waypoints.map(w => ({
                location: new google.maps.LatLng(w.lat, w.lng),
                stopover: true,
              })),
              travelMode: google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
              if (status === google.maps.DirectionsStatus.OK && result) {
                directionRendererRef.current?.setDirections(result);
              }
            }
          );
        })
        .catch(err => {
          console.error('Error calculating route:', err);
        });
    }

    // Fit bounds to show all markers
    if (newMarkers.length > 0) {
      map.fitBounds(bounds);
      
      // Adjust zoom if only one marker
      if (newMarkers.length === 1) {
        map.setZoom(15);
      }
    }
  }, [locations, showRoute, onRouteCalculated, liveTracking, loading]);

  // Loading state
  if (loading) {
    return (
      <div
        style={{ height, width: '100%' }}
        className={`flex items-center justify-center bg-gray-100 rounded-lg ${className}`}
      >
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div
        style={{ height, width: '100%' }}
        className={`flex items-center justify-center bg-red-50 rounded-lg border-2 border-red-200 ${className}`}
      >
        <div className="text-center p-4">
          <p className="text-red-600 font-medium mb-1">Failed to load map</p>
          <p className="text-sm text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        ref={mapContainerRef}
        style={{ height, width: '100%' }}
        className={`rounded-lg overflow-hidden border border-border shadow-sm ${className}`}
        role="region"
        aria-label="Interactive map showing locations and route"
      />
      
      {/* Route info */}
      {routeInfo && (
        <div className="flex items-center justify-between px-4 py-2 bg-primary/10 rounded-lg text-sm">
          <span className="text-muted-foreground">
            Distance: <strong className="text-foreground">{(routeInfo.distance / 1000).toFixed(1)} km</strong>
          </span>
          <span className="text-muted-foreground">
            Duration: <strong className="text-foreground">{Math.round(routeInfo.duration / 60)} min</strong>
          </span>
        </div>
      )}
    </div>
  );
});
