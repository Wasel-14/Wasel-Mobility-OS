/**
 * Google Maps Integration Utility
 * 
 * Provides production-ready Google Maps functionality:
 * - Maps JavaScript API
 * - Directions API
 * - Distance Matrix API
 * - Places API (Autocomplete, Geocoding)
 */

import { Loader } from '@googlemaps/js-api-loader';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

// Singleton loader instance
let loaderInstance: Loader | null = null;
let googleMapsLoaded = false;

/**
 * Initialize Google Maps API
 */
export async function initGoogleMaps(): Promise<typeof google.maps> {
  if (googleMapsLoaded && window.google?.maps) {
    return window.google.maps;
  }

  if (!GOOGLE_MAPS_API_KEY) {
    throw new Error('Google Maps API key not found. Please set VITE_GOOGLE_MAPS_API_KEY');
  }

  if (!loaderInstance) {
    loaderInstance = new Loader({
      apiKey: GOOGLE_MAPS_API_KEY,
      version: 'weekly',
      libraries: ['places', 'geometry', 'drawing'],
    });
  }

  await loaderInstance.load();
  googleMapsLoaded = true;
  return window.google.maps;
}

// ============ INTERFACES ============

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RouteResult {
  distance: number; // meters
  duration: number; // seconds
  polyline: string;
  bounds: {
    northeast: Coordinates;
    southwest: Coordinates;
  };
  steps: RouteStep[];
}

export interface RouteStep {
  instruction: string;
  distance: number;
  duration: number;
  startLocation: Coordinates;
  endLocation: Coordinates;
}

export interface GeocodingResult {
  formattedAddress: string;
  coordinates: Coordinates;
  placeId: string;
  addressComponents: Array<{
    longName: string;
    shortName: string;
    types: string[];
  }>;
}

export interface PlacePrediction {
  description: string;
  placeId: string;
  mainText: string;
  secondaryText: string;
}

export interface DistanceMatrixResult {
  distance: number; // meters
  duration: number; // seconds
  status: string;
}

// ============ DIRECTIONS API ============

/**
 * Calculate route between two points
 */
export async function calculateRoute(
  origin: Coordinates,
  destination: Coordinates,
  waypoints?: Coordinates[],
  travelMode: google.maps.TravelMode = google.maps.TravelMode.DRIVING
): Promise<RouteResult> {
  const maps = await initGoogleMaps();
  const directionsService = new maps.DirectionsService();

  const waypointsFormatted = waypoints?.map(wp => ({
    location: new maps.LatLng(wp.lat, wp.lng),
    stopover: true,
  }));

  const request: google.maps.DirectionsRequest = {
    origin: new maps.LatLng(origin.lat, origin.lng),
    destination: new maps.LatLng(destination.lat, destination.lng),
    waypoints: waypointsFormatted,
    travelMode,
    optimizeWaypoints: true,
  };

  try {
    const result = await directionsService.route(request);
    
    if (result.routes.length === 0) {
      throw new Error('No route found');
    }

    const route = result.routes[0];
    const leg = route.legs[0];

    const steps: RouteStep[] = leg.steps.map(step => ({
      instruction: step.instructions,
      distance: step.distance?.value || 0,
      duration: step.duration?.value || 0,
      startLocation: {
        lat: step.start_location.lat(),
        lng: step.start_location.lng(),
      },
      endLocation: {
        lat: step.end_location.lat(),
        lng: step.end_location.lng(),
      },
    }));

    return {
      distance: leg.distance?.value || 0,
      duration: leg.duration?.value || 0,
      polyline: route.overview_polyline || '',
      bounds: {
        northeast: {
          lat: route.bounds?.getNorthEast().lat() || 0,
          lng: route.bounds?.getNorthEast().lng() || 0,
        },
        southwest: {
          lat: route.bounds?.getSouthWest().lat() || 0,
          lng: route.bounds?.getSouthWest().lng() || 0,
        },
      },
      steps,
    };
  } catch (error) {
    console.error('Error calculating route:', error);
    throw new Error('Failed to calculate route');
  }
}

/**
 * Decode polyline string to coordinates array
 */
export function decodePolyline(encoded: string): Coordinates[] {
  const poly: Coordinates[] = [];
  let index = 0;
  const len = encoded.length;
  let lat = 0;
  let lng = 0;

  while (index < len) {
    let b;
    let shift = 0;
    let result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = (result & 1) !== 0 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    poly.push({
      lat: lat / 1e5,
      lng: lng / 1e5,
    });
  }

  return poly;
}

// ============ GEOCODING API ============

/**
 * Convert address to coordinates
 */
export async function geocodeAddress(address: string): Promise<GeocodingResult> {
  const maps = await initGoogleMaps();
  const geocoder = new maps.Geocoder();

  try {
    const result = await geocoder.geocode({ address });
    
    if (result.results.length === 0) {
      throw new Error('No results found for address');
    }

    const firstResult = result.results[0];
    
    return {
      formattedAddress: firstResult.formatted_address,
      coordinates: {
        lat: firstResult.geometry.location.lat(),
        lng: firstResult.geometry.location.lng(),
      },
      placeId: firstResult.place_id,
      addressComponents: firstResult.address_components.map(component => ({
        longName: component.long_name,
        shortName: component.short_name,
        types: component.types,
      })),
    };
  } catch (error) {
    console.error('Error geocoding address:', error);
    throw new Error('Failed to geocode address');
  }
}

/**
 * Convert coordinates to address (reverse geocoding)
 */
export async function reverseGeocode(coordinates: Coordinates): Promise<GeocodingResult> {
  const maps = await initGoogleMaps();
  const geocoder = new maps.Geocoder();

  try {
    const result = await geocoder.geocode({
      location: new maps.LatLng(coordinates.lat, coordinates.lng),
    });
    
    if (result.results.length === 0) {
      throw new Error('No address found for coordinates');
    }

    const firstResult = result.results[0];
    
    return {
      formattedAddress: firstResult.formatted_address,
      coordinates: {
        lat: firstResult.geometry.location.lat(),
        lng: firstResult.geometry.location.lng(),
      },
      placeId: firstResult.place_id,
      addressComponents: firstResult.address_components.map(component => ({
        longName: component.long_name,
        shortName: component.short_name,
        types: component.types,
      })),
    };
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    throw new Error('Failed to reverse geocode');
  }
}

// ============ PLACES API (AUTOCOMPLETE) ============

/**
 * Get place predictions for autocomplete
 */
export async function getPlacePredictions(
  input: string,
  options?: {
    countryCode?: string;
    location?: Coordinates;
    radius?: number;
  }
): Promise<PlacePrediction[]> {
  const maps = await initGoogleMaps();
  const autocompleteService = new maps.places.AutocompleteService();

  const request: google.maps.places.AutocompletionRequest = {
    input,
    componentRestrictions: options?.countryCode ? { country: options.countryCode } : undefined,
    location: options?.location 
      ? new maps.LatLng(options.location.lat, options.location.lng) 
      : undefined,
    radius: options?.radius,
  };

  try {
    const result = await autocompleteService.getPlacePredictions(request);
    
    return result.predictions.map(prediction => ({
      description: prediction.description,
      placeId: prediction.place_id,
      mainText: prediction.structured_formatting.main_text,
      secondaryText: prediction.structured_formatting.secondary_text || '',
    }));
  } catch (error) {
    console.error('Error getting place predictions:', error);
    return [];
  }
}

/**
 * Get place details by place ID
 */
export async function getPlaceDetails(placeId: string): Promise<GeocodingResult> {
  const maps = await initGoogleMaps();
  const placesService = new maps.places.PlacesService(document.createElement('div'));

  return new Promise((resolve, reject) => {
    placesService.getDetails(
      { placeId, fields: ['formatted_address', 'geometry', 'address_components', 'place_id'] },
      (place, status) => {
        if (status === maps.places.PlacesServiceStatus.OK && place) {
          resolve({
            formattedAddress: place.formatted_address || '',
            coordinates: {
              lat: place.geometry?.location?.lat() || 0,
              lng: place.geometry?.location?.lng() || 0,
            },
            placeId: place.place_id || '',
            addressComponents: (place.address_components || []).map(component => ({
              longName: component.long_name,
              shortName: component.short_name,
              types: component.types,
            })),
          });
        } else {
          reject(new Error(`Failed to get place details: ${status}`));
        }
      }
    );
  });
}

// ============ DISTANCE MATRIX API ============

/**
 * Calculate distance and duration between multiple origins and destinations
 */
export async function calculateDistanceMatrix(
  origins: Coordinates[],
  destinations: Coordinates[],
  travelMode: google.maps.TravelMode = google.maps.TravelMode.DRIVING
): Promise<DistanceMatrixResult[][]> {
  const maps = await initGoogleMaps();
  const distanceMatrixService = new maps.DistanceMatrixService();

  const originsFormatted = origins.map(o => new maps.LatLng(o.lat, o.lng));
  const destinationsFormatted = destinations.map(d => new maps.LatLng(d.lat, d.lng));

  try {
    const result = await distanceMatrixService.getDistanceMatrix({
      origins: originsFormatted,
      destinations: destinationsFormatted,
      travelMode,
    });

    return result.rows.map(row => 
      row.elements.map(element => ({
        distance: element.distance?.value || 0,
        duration: element.duration?.value || 0,
        status: element.status,
      }))
    );
  } catch (error) {
    console.error('Error calculating distance matrix:', error);
    throw new Error('Failed to calculate distance matrix');
  }
}

// ============ UTILITY FUNCTIONS ============

/**
 * Calculate straight-line distance between two points (Haversine formula)
 * Returns distance in meters
 */
export function calculateStraightDistance(point1: Coordinates, point2: Coordinates): number {
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (point1.lat * Math.PI) / 180;
  const φ2 = (point2.lat * Math.PI) / 180;
  const Δφ = ((point2.lat - point1.lat) * Math.PI) / 180;
  const Δλ = ((point2.lng - point1.lng) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

/**
 * Format distance for display
 */
export function formatDistance(meters: number, locale: 'en' | 'ar' = 'en'): string {
  if (meters < 1000) {
    return locale === 'ar' ? `${meters} متر` : `${meters} m`;
  }
  const km = (meters / 1000).toFixed(1);
  return locale === 'ar' ? `${km} كم` : `${km} km`;
}

/**
 * Format duration for display
 */
export function formatDuration(seconds: number, locale: 'en' | 'ar' = 'en'): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    if (locale === 'ar') {
      return `${hours} ساعة ${minutes} دقيقة`;
    }
    return `${hours}h ${minutes}m`;
  }
  
  if (locale === 'ar') {
    return `${minutes} دقيقة`;
  }
  return `${minutes} min`;
}

/**
 * Check if Google Maps API is available
 */
export function isGoogleMapsAvailable(): boolean {
  return !!GOOGLE_MAPS_API_KEY && googleMapsLoaded;
}
