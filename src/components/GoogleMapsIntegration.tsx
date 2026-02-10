/**
 * Google Maps Integration
 * Complete implementation to replace Leaflet
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

// Lazy load Google Maps Loader
let Loader: any = null;
let INTEGRATION_CONFIG: any = null;

async function getGoogleMapsLoader() {
  if (!Loader) {
    const module = await import('@googlemaps/js-api-loader');
    Loader = module.Loader;
  }
  if (!INTEGRATION_CONFIG) {
    const config = await import('../services/integrations');
    INTEGRATION_CONFIG = config.INTEGRATION_CONFIG;
  }
  return { Loader, INTEGRATION_CONFIG };
}

interface GoogleMapComponentProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: Array<{
    position: { lat: number; lng: number };
    title?: string;
    icon?: string;
  }>;
  onMapClick?: (latLng: { lat: number; lng: number }) => void;
  showRoute?: boolean;
  origin?: { lat: number; lng: number };
  destination?: { lat: number; lng: number };
  className?: string;
}

export function GoogleMapComponent({
  center = { lat: 31.9539, lng: 35.9106 }, // Default: Amman, Jordan
  zoom = 12,
  markers = [],
  onMapClick,
  showRoute = false,
  origin,
  destination,
  className = 'w-full h-96',
}: GoogleMapComponentProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const directionsRenderer = useRef<google.maps.DirectionsRenderer | null>(null);

  // Initialize Google Maps
  useEffect(() => {
    const initMap = async () => {
      const { Loader, INTEGRATION_CONFIG } = await getGoogleMapsLoader();

      if (!INTEGRATION_CONFIG.googleMaps.enabled) {
        setError('Google Maps is not configured');
        setLoading(false);
        return;
      }

      const loader = new Loader({
        apiKey: INTEGRATION_CONFIG.googleMaps.apiKey,
        version: 'weekly',
        libraries: ['places', 'geometry', 'directions'],
      });

      loader
        .load()
        .then((google) => {
          if (!mapRef.current) return;

          const mapInstance = new google.maps.Map(mapRef.current, {
            center,
            zoom,
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true,
            zoomControl: true,
            styles: [
              {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }],
              },
            ],
          });

          // Add click listener
          if (onMapClick) {
            mapInstance.addListener('click', (e: google.maps.MapMouseEvent) => {
              if (e.latLng) {
                onMapClick({
                  lat: e.latLng.lat(),
                  lng: e.latLng.lng(),
                });
              }
            });
          }

          setMap(mapInstance);
          setLoading(false);
        })
        .catch((err) => {
          console.error('Error loading Google Maps:', err);
          setError('Failed to load Google Maps');
          setLoading(false);
        });
    };

    initMap();
  }, []);

  // Update markers
  useEffect(() => {
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    // Add new markers
    markers.forEach((markerData) => {
      const marker = new google.maps.Marker({
        position: markerData.position,
        map,
        title: markerData.title,
        icon: markerData.icon,
      });

      markersRef.current.push(marker);
    });
  }, [map, markers]);

  // Show route between origin and destination
  useEffect(() => {
    if (!map || !showRoute || !origin || !destination) return;

    if (!directionsRenderer.current) {
      directionsRenderer.current = new google.maps.DirectionsRenderer({
        map,
        suppressMarkers: false,
        polylineOptions: {
          strokeColor: '#008080', // Wassel brand color
          strokeWeight: 5,
        },
      });
    }

    const directionsService = new google.maps.DirectionsService();

    directionsService
      .route({
        origin,
        destination,
        travelMode: google.maps.TravelMode.DRIVING,
      })
      .then((response) => {
        directionsRenderer.current?.setDirections(response);

        // Optionally show distance and duration
        const route = response.routes[0];
        if (route && route.legs[0]) {
          const leg = route.legs[0];
          console.log('Distance:', leg.distance?.text);
          console.log('Duration:', leg.duration?.text);
        }
      })
      .catch((err) => {
        console.error('Error calculating route:', err);
      });
  }, [map, showRoute, origin, destination]);

  // Update center when prop changes
  useEffect(() => {
    if (map && center) {
      map.setCenter(center);
    }
  }, [map, center]);

  // Update zoom when prop changes
  useEffect(() => {
    if (map && zoom) {
      map.setZoom(zoom);
    }
  }, [map, zoom]);

  if (loading) {
    return (
      <div className={`${className} flex items-center justify-center bg-muted rounded-lg`}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${className} flex flex-col items-center justify-center bg-muted rounded-lg p-4`}>
        <p className="text-destructive mb-2">Error loading map</p>
        <p className="text-sm text-muted-foreground">{error}</p>
        <p className="text-xs text-muted-foreground mt-2">
          Please configure Google Maps API key
        </p>
      </div>
    );
  }

  return <div ref={mapRef} className={className} />;
}

// Hook for place autocomplete
export function useGooglePlacesAutocomplete(inputRef: React.RefObject<HTMLInputElement>) {
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [place, setPlace] = useState<google.maps.places.PlaceResult | null>(null);

  useEffect(() => {
    const initAutocomplete = async () => {
      const { Loader, INTEGRATION_CONFIG } = await getGoogleMapsLoader();

      if (!INTEGRATION_CONFIG.googleMaps.enabled || !inputRef.current) return;

      const loader = new Loader({
        apiKey: INTEGRATION_CONFIG.googleMaps.apiKey,
        version: 'weekly',
        libraries: ['places'],
      });

      loader.load().then(() => {
        if (!inputRef.current) return;

        const autocompleteInstance = new google.maps.places.Autocomplete(inputRef.current, {
          componentRestrictions: { country: 'jo' }, // Restrict to Jordan
          fields: ['address_components', 'geometry', 'name', 'formatted_address'],
        });

        autocompleteInstance.addListener('place_changed', () => {
          const selectedPlace = autocompleteInstance.getPlace();
          setPlace(selectedPlace);
        });

        setAutocomplete(autocompleteInstance);
      });
    };

    initAutocomplete();
  }, [inputRef]);

  return { autocomplete, place };
}

// Hook for geocoding (address to lat/lng)
export function useGeocoding() {
  const [geocoding, setGeocoding] = useState(false);

  const geocodeAddress = useCallback(async (address: string) => {
    if (!INTEGRATION_CONFIG.googleMaps.enabled) {
      throw new Error('Google Maps not configured');
    }

    setGeocoding(true);

    try {
      const loader = new Loader({
        apiKey: INTEGRATION_CONFIG.googleMaps.apiKey,
        version: 'weekly',
      });

      await loader.load();

      const geocoder = new google.maps.Geocoder();
      const response = await geocoder.geocode({ address });

      if (response.results.length === 0) {
        throw new Error('No results found');
      }

      const location = response.results[0].geometry.location;
      return {
        lat: location.lat(),
        lng: location.lng(),
        formatted_address: response.results[0].formatted_address,
      };
    } finally {
      setGeocoding(false);
    }
  }, []);

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    if (!INTEGRATION_CONFIG.googleMaps.enabled) {
      throw new Error('Google Maps not configured');
    }

    setGeocoding(true);

    try {
      const loader = new Loader({
        apiKey: INTEGRATION_CONFIG.googleMaps.apiKey,
        version: 'weekly',
      });

      await loader.load();

      const geocoder = new google.maps.Geocoder();
      const response = await geocoder.geocode({ location: { lat, lng } });

      if (response.results.length === 0) {
        throw new Error('No results found');
      }

      return {
        formatted_address: response.results[0].formatted_address,
        address_components: response.results[0].address_components,
      };
    } finally {
      setGeocoding(false);
    }
  }, []);

  return { geocodeAddress, reverseGeocode, geocoding };
}

// Hook for distance calculation
export function useDistanceMatrix() {
  const [calculating, setCalculating] = useState(false);

  const calculateDistance = useCallback(
    async (
      origins: Array<{ lat: number; lng: number }>,
      destinations: Array<{ lat: number; lng: number }>
    ) => {
      if (!INTEGRATION_CONFIG.googleMaps.enabled) {
        throw new Error('Google Maps not configured');
      }

      setCalculating(true);

      try {
        const loader = new Loader({
          apiKey: INTEGRATION_CONFIG.googleMaps.apiKey,
          version: 'weekly',
        });

        await loader.load();

        const service = new google.maps.DistanceMatrixService();
        const response = await service.getDistanceMatrix({
          origins: origins.map((o) => new google.maps.LatLng(o.lat, o.lng)),
          destinations: destinations.map((d) => new google.maps.LatLng(d.lat, d.lng)),
          travelMode: google.maps.TravelMode.DRIVING,
          unitSystem: google.maps.UnitSystem.METRIC,
        });

        return response.rows.map((row, i) => ({
          origin: origins[i],
          elements: row.elements.map((element, j) => ({
            destination: destinations[j],
            distance: {
              text: element.distance?.text || '',
              value: element.distance?.value || 0,
            },
            duration: {
              text: element.duration?.text || '',
              value: element.duration?.value || 0,
            },
            status: element.status,
          })),
        }));
      } finally {
        setCalculating(false);
      }
    },
    []
  );

  return { calculateDistance, calculating };
}