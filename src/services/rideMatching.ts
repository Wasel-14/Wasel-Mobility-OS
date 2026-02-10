/**
 * Ride Matching Algorithm
 * Smart matching for ride-sharing with route optimization
 */

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface RideRequest {
  id: string;
  passenger_id: string;
  pickup: Location;
  dropoff: Location;
  requested_time: Date;
  seats_needed: number;
  max_detour_minutes: number;
  max_price: number;
  preferences: {
    smoking: boolean;
    pets: boolean;
    music: boolean;
    ac: boolean;
  };
}

interface DriverProfile {
  id: string;
  current_location: Location;
  destination?: Location;
  available_seats: number;
  vehicle_type: string;
  rating: number;
  completed_trips: number;
  preferences: {
    smoking: boolean;
    pets: boolean;
    music: boolean;
    ac: boolean;
  };
}

interface MatchResult {
  driver_id: string;
  passenger_id: string;
  score: number;
  estimated_pickup_time: number; // minutes
  detour_time: number; // minutes
  route_similarity: number; // 0-1
  price: number;
  reasons: string[];
}

class RideMatchingService {
  private readonly EARTH_RADIUS_KM = 6371;
  private readonly MAX_SEARCH_RADIUS_KM = 10;
  private readonly MIN_DRIVER_RATING = 4.0;
  
  // Scoring weights
  private readonly WEIGHTS = {
    distance: 0.30,
    time: 0.25,
    route_similarity: 0.20,
    rating: 0.15,
    price: 0.10,
  };

  /**
   * Find best matching drivers for a ride request
   */
  async findMatches(
    request: RideRequest,
    availableDrivers: DriverProfile[],
    maxMatches = 5
  ): Promise<MatchResult[]> {
    console.log('[RideMatching] Finding matches for request:', request.id);

    // Filter eligible drivers
    const eligibleDrivers = this.filterEligibleDrivers(request, availableDrivers);

    if (eligibleDrivers.length === 0) {
      console.log('[RideMatching] No eligible drivers found');
      return [];
    }

    // Calculate matches
    const matches: MatchResult[] = [];

    for (const driver of eligibleDrivers) {
      const match = await this.calculateMatch(request, driver);
      if (match) {
        matches.push(match);
      }
    }

    // Sort by score (descending)
    matches.sort((a, b) => b.score - a.score);

    // Return top matches
    return matches.slice(0, maxMatches);
  }

  /**
   * Filter drivers based on basic eligibility
   */
  private filterEligibleDrivers(
    request: RideRequest,
    drivers: DriverProfile[]
  ): DriverProfile[] {
    return drivers.filter((driver) => {
      // Check rating
      if (driver.rating < this.MIN_DRIVER_RATING) {
        return false;
      }

      // Check available seats
      if (driver.available_seats < request.seats_needed) {
        return false;
      }

      // Check distance
      const distance = this.calculateDistance(
        request.pickup,
        driver.current_location
      );
      if (distance > this.MAX_SEARCH_RADIUS_KM) {
        return false;
      }

      // Check preferences match
      if (request.preferences.smoking && !driver.preferences.smoking) {
        return false;
      }
      if (request.preferences.pets && !driver.preferences.pets) {
        return false;
      }

      return true;
    });
  }

  /**
   * Calculate match score for driver-passenger pair
   */
  private async calculateMatch(
    request: RideRequest,
    driver: DriverProfile
  ): Promise<MatchResult | null> {
    try {
      // Calculate distance score (0-1, higher is better)
      const distance = this.calculateDistance(request.pickup, driver.current_location);
      const distanceScore = Math.max(0, 1 - distance / this.MAX_SEARCH_RADIUS_KM);

      // Calculate time score (0-1, higher is better)
      const estimatedPickupTime = this.estimatePickupTime(distance);
      const timeScore = Math.max(0, 1 - estimatedPickupTime / 30); // 30 min max

      // Calculate route similarity (0-1, higher is better)
      const routeSimilarity = driver.destination
        ? this.calculateRouteSimilarity(request.pickup, request.dropoff, driver.current_location, driver.destination)
        : 0.5; // Neutral if driver has no destination

      // Calculate rating score (0-1, normalized)
      const ratingScore = (driver.rating - this.MIN_DRIVER_RATING) / (5.0 - this.MIN_DRIVER_RATING);

      // Calculate price score (0-1, lower price is better)
      const basePrice = this.calculateBasePrice(distance);
      const priceScore = Math.min(1, request.max_price / basePrice);

      // Calculate total score
      const totalScore =
        distanceScore * this.WEIGHTS.distance +
        timeScore * this.WEIGHTS.time +
        routeSimilarity * this.WEIGHTS.route_similarity +
        ratingScore * this.WEIGHTS.rating +
        priceScore * this.WEIGHTS.price;

      // Calculate detour time
      const detourTime = driver.destination
        ? this.calculateDetourTime(request.pickup, request.dropoff, driver.current_location, driver.destination)
        : 0;

      // Reject if detour exceeds passenger's tolerance
      if (detourTime > request.max_detour_minutes) {
        return null;
      }

      // Generate reasons
      const reasons: string[] = [];
      if (distanceScore > 0.8) reasons.push('Very close to pickup location');
      if (timeScore > 0.8) reasons.push('Quick pickup time');
      if (routeSimilarity > 0.7) reasons.push('Similar route direction');
      if (ratingScore > 0.9) reasons.push('Highly rated driver');
      if (driver.completed_trips > 100) reasons.push('Experienced driver');

      return {
        driver_id: driver.id,
        passenger_id: request.passenger_id,
        score: totalScore,
        estimated_pickup_time: estimatedPickupTime,
        detour_time: detourTime,
        route_similarity: routeSimilarity,
        price: basePrice,
        reasons,
      };
    } catch (error) {
      console.error('[RideMatching] Error calculating match:', error);
      return null;
    }
  }

  /**
   * Calculate distance between two points (Haversine formula)
   */
  private calculateDistance(loc1: Location, loc2: Location): number {
    const dLat = this.toRadians(loc2.lat - loc1.lat);
    const dLng = this.toRadians(loc2.lng - loc1.lng);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(loc1.lat)) *
        Math.cos(this.toRadians(loc2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return this.EARTH_RADIUS_KM * c;
  }

  /**
   * Calculate route similarity (0-1)
   * Higher score means routes are more aligned
   */
  private calculateRouteSimilarity(
    pickup1: Location,
    dropoff1: Location,
    pickup2: Location,
    dropoff2: Location
  ): number {
    // Calculate bearing angles
    const bearing1 = this.calculateBearing(pickup1, dropoff1);
    const bearing2 = this.calculateBearing(pickup2, dropoff2);

    // Calculate angular difference (0-180 degrees)
    let diff = Math.abs(bearing1 - bearing2);
    if (diff > 180) diff = 360 - diff;

    // Convert to 0-1 score (0 degrees = 1, 180 degrees = 0)
    return 1 - diff / 180;
  }

  /**
   * Calculate bearing between two points
   */
  private calculateBearing(from: Location, to: Location): number {
    const dLng = this.toRadians(to.lng - from.lng);
    const lat1 = this.toRadians(from.lat);
    const lat2 = this.toRadians(to.lat);

    const y = Math.sin(dLng) * Math.cos(lat2);
    const x =
      Math.cos(lat1) * Math.sin(lat2) -
      Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

    const bearing = Math.atan2(y, x);
    return (this.toDegrees(bearing) + 360) % 360;
  }

  /**
   * Estimate pickup time based on distance
   */
  private estimatePickupTime(distanceKm: number): number {
    // Assume average speed of 30 km/h in city
    const avgSpeedKmh = 30;
    const timeHours = distanceKm / avgSpeedKmh;
    return Math.round(timeHours * 60); // Convert to minutes
  }

  /**
   * Calculate detour time for carpool
   */
  private calculateDetourTime(
    pickup: Location,
    dropoff: Location,
    driverStart: Location,
    driverEnd: Location
  ): number {
    // Direct route time
    const directDistance = this.calculateDistance(driverStart, driverEnd);
    const directTime = this.estimatePickupTime(directDistance);

    // Detour route time (driver → pickup → dropoff → driver's destination)
    const leg1 = this.calculateDistance(driverStart, pickup);
    const leg2 = this.calculateDistance(pickup, dropoff);
    const leg3 = this.calculateDistance(dropoff, driverEnd);
    const detourDistance = leg1 + leg2 + leg3;
    const detourTime = this.estimatePickupTime(detourDistance);

    return detourTime - directTime;
  }

  /**
   * Calculate base price
   */
  private calculateBasePrice(distanceKm: number): number {
    const basefare = 2.0; // JOD
    const perKmRate = 0.5; // JOD per km
    return basefare + distanceKm * perKmRate;
  }

  /**
   * Convert degrees to radians
   */
  private toRadians(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  /**
   * Convert radians to degrees
   */
  private toDegrees(radians: number): number {
    return (radians * 180) / Math.PI;
  }

  /**
   * Find optimal carpool matches
   * Finds passengers that can share a ride
   */
  async findCarpoolMatches(
    requests: RideRequest[],
    maxGroupSize = 4
  ): Promise<RideRequest[][]> {
    const groups: RideRequest[][] = [];

    // Sort by requested time
    const sorted = [...requests].sort(
      (a, b) => a.requested_time.getTime() - b.requested_time.getTime()
    );

    const matched = new Set<string>();

    for (const request of sorted) {
      if (matched.has(request.id)) continue;

      const group = [request];
      matched.add(request.id);

      // Find compatible passengers
      for (const other of sorted) {
        if (matched.has(other.id)) continue;
        if (group.length >= maxGroupSize) break;

        // Check if compatible
        const isCompatible = this.areRequestsCompatible(request, other);
        if (isCompatible) {
          group.push(other);
          matched.add(other.id);
        }
      }

      if (group.length > 1) {
        groups.push(group);
      }
    }

    return groups;
  }

  /**
   * Check if two ride requests are compatible for carpooling
   */
  private areRequestsCompatible(r1: RideRequest, r2: RideRequest): boolean {
    // Check time difference (within 30 minutes)
    const timeDiff = Math.abs(
      r1.requested_time.getTime() - r2.requested_time.getTime()
    );
    if (timeDiff > 30 * 60 * 1000) return false;

    // Check route similarity
    const similarity = this.calculateRouteSimilarity(
      r1.pickup,
      r1.dropoff,
      r2.pickup,
      r2.dropoff
    );
    if (similarity < 0.6) return false;

    // Check pickup proximity
    const pickupDistance = this.calculateDistance(r1.pickup, r2.pickup);
    if (pickupDistance > 2) return false; // 2km max

    // Check dropoff proximity
    const dropoffDistance = this.calculateDistance(r1.dropoff, r2.dropoff);
    if (dropoffDistance > 2) return false;

    return true;
  }
}

export const rideMatchingService = new RideMatchingService();
export type { RideRequest, DriverProfile, MatchResult, Location };
