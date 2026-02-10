/**
 * Surge Pricing Engine
 * Dynamic pricing based on real-time supply and demand
 */

interface DemandZone {
  id: string;
  center: { lat: number; lng: number };
  radius: number; // meters
  active_requests: number;
  available_drivers: number;
  base_multiplier: number;
}

interface SurgePricingFactors {
  demand_level: number; // 0-1 (0 = no demand, 1 = extreme demand)
  supply_level: number; // 0-1 (0 = no drivers, 1 = excess drivers)
  time_factor: number; // 0-1 (rush hour, weekend, etc.)
  weather_factor: number; // 0-1 (rain, snow, extreme heat)
  event_factor: number; // 0-1 (concerts, sports, holidays)
  historical_factor: number; // 0-1 (based on historical data)
}

interface PricingResult {
  base_price: number;
  surge_multiplier: number;
  final_price: number;
  factors: SurgePricingFactors;
  zone_id?: string;
  explanation: string;
}

class SurgePricingService {
  private readonly MIN_MULTIPLIER = 1.0;
  private readonly MAX_MULTIPLIER = 3.0;
  private readonly CRITICAL_DEMAND_RATIO = 5; // 5 requests per driver
  
  // Base rates
  private readonly BASE_FARE = 2.0; // JOD
  private readonly PER_KM_RATE = 0.5; // JOD per km
  private readonly PER_MINUTE_RATE = 0.2; // JOD per minute

  // Rush hour definitions (24-hour format)
  private readonly RUSH_HOURS = [
    { start: 7, end: 9, multiplier: 1.3 }, // Morning rush
    { start: 17, end: 19, multiplier: 1.5 }, // Evening rush
  ];

  /**
   * Calculate surge pricing for a trip
   */
  async calculatePrice(
    pickup: { lat: number; lng: number },
    dropoff: { lat: number; lng: number },
    distanceKm: number,
    durationMinutes: number,
    timestamp: Date = new Date()
  ): Promise<PricingResult> {
    console.log('[SurgePricing] Calculating price for trip');

    // Calculate base price
    const basePrice = this.calculateBasePrice(distanceKm, durationMinutes);

    // Get demand zone
    const zone = await this.getDemandZone(pickup);

    // Calculate all factors
    const factors = await this.calculateFactors(pickup, zone, timestamp);

    // Calculate surge multiplier
    const surgeMultiplier = this.calculateSurgeMultiplier(factors);

    // Calculate final price
    const finalPrice = parseFloat((basePrice * surgeMultiplier).toFixed(2));

    // Generate explanation
    const explanation = this.generateExplanation(surgeMultiplier, factors);

    return {
      base_price: basePrice,
      surge_multiplier: surgeMultiplier,
      final_price: finalPrice,
      factors,
      zone_id: zone?.id,
      explanation,
    };
  }

  /**
   * Calculate base price before surge
   */
  private calculateBasePrice(distanceKm: number, durationMinutes: number): number {
    const distanceCost = distanceKm * this.PER_KM_RATE;
    const timeCost = durationMinutes * this.PER_MINUTE_RATE;
    return parseFloat((this.BASE_FARE + distanceCost + timeCost).toFixed(2));
  }

  /**
   * Get demand zone for location
   */
  private async getDemandZone(
    location: { lat: number; lng: number }
  ): Promise<DemandZone | null> {
    try {
      // TODO: Replace with real API call
      // Simulate zones
      const mockZones: DemandZone[] = [
        {
          id: 'zone-1',
          center: { lat: 31.9539, lng: 35.8623 }, // Abdoun
          radius: 1000,
          active_requests: 15,
          available_drivers: 3,
          base_multiplier: 2.0,
        },
        {
          id: 'zone-2',
          center: { lat: 31.9522, lng: 35.9290 }, // Rainbow Street
          radius: 800,
          active_requests: 8,
          available_drivers: 5,
          base_multiplier: 1.5,
        },
      ];

      // Find closest zone
      let closestZone: DemandZone | null = null;
      let minDistance = Infinity;

      for (const zone of mockZones) {
        const distance = this.calculateDistance(location, zone.center);
        if (distance < zone.radius && distance < minDistance) {
          closestZone = zone;
          minDistance = distance;
        }
      }

      return closestZone;
    } catch (error) {
      console.error('[SurgePricing] Failed to get demand zone:', error);
      return null;
    }
  }

  /**
   * Calculate all pricing factors
   */
  private async calculateFactors(
    location: { lat: number; lng: number },
    zone: DemandZone | null,
    timestamp: Date
  ): Promise<SurgePricingFactors> {
    const demandLevel = this.calculateDemandLevel(zone);
    const supplyLevel = this.calculateSupplyLevel(zone);
    const timeFactor = this.calculateTimeFactor(timestamp);
    const weatherFactor = await this.calculateWeatherFactor(location);
    const eventFactor = await this.calculateEventFactor(location, timestamp);
    const historicalFactor = await this.calculateHistoricalFactor(location, timestamp);

    return {
      demand_level: demandLevel,
      supply_level: supplyLevel,
      time_factor: timeFactor,
      weather_factor: weatherFactor,
      event_factor: eventFactor,
      historical_factor: historicalFactor,
    };
  }

  /**
   * Calculate demand level (0-1)
   */
  private calculateDemandLevel(zone: DemandZone | null): number {
    if (!zone) return 0.5; // Neutral if no zone data

    const ratio = zone.active_requests / Math.max(1, zone.available_drivers);
    
    // Normalize to 0-1 scale
    return Math.min(1, ratio / this.CRITICAL_DEMAND_RATIO);
  }

  /**
   * Calculate supply level (0-1)
   */
  private calculateSupplyLevel(zone: DemandZone | null): number {
    if (!zone) return 0.5;

    const ratio = zone.available_drivers / Math.max(1, zone.active_requests);
    
    // Inverse of demand (more supply = lower multiplier)
    return Math.min(1, ratio / 2);
  }

  /**
   * Calculate time-based factor (0-1)
   */
  private calculateTimeFactor(timestamp: Date): number {
    const hour = timestamp.getHours();
    const dayOfWeek = timestamp.getDay();

    // Check if rush hour
    for (const rushHour of this.RUSH_HOURS) {
      if (hour >= rushHour.start && hour < rushHour.end) {
        return (rushHour.multiplier - 1) / (this.MAX_MULTIPLIER - 1); // Normalize
      }
    }

    // Weekend nights (Friday & Saturday 8pm-2am)
    if ((dayOfWeek === 5 || dayOfWeek === 6) && (hour >= 20 || hour < 2)) {
      return 0.6;
    }

    // Late night (11pm-5am)
    if (hour >= 23 || hour < 5) {
      return 0.5;
    }

    return 0.2; // Normal time
  }

  /**
   * Calculate weather-based factor (0-1)
   */
  private async calculateWeatherFactor(
    location: { lat: number; lng: number }
  ): Promise<number> {
    try {
      // TODO: Integrate with weather API
      // Simulate weather conditions
      const conditions = ['clear', 'rain', 'storm', 'extreme_heat'];
      const current = conditions[0];

      switch (current) {
        case 'storm':
          return 0.8;
        case 'rain':
          return 0.6;
        case 'extreme_heat':
          return 0.4;
        default:
          return 0.1;
      }
    } catch (error) {
      console.error('[SurgePricing] Weather API error:', error);
      return 0.1;
    }
  }

  /**
   * Calculate event-based factor (0-1)
   */
  private async calculateEventFactor(
    location: { lat: number; lng: number },
    timestamp: Date
  ): Promise<number> {
    try {
      // TODO: Check for nearby events (concerts, sports, holidays)
      // Check if holiday
      const holidays = [
        new Date('2026-01-01'), // New Year
        new Date('2026-12-25'), // Christmas
      ];

      const isHoliday = holidays.some(
        (holiday) => holiday.toDateString() === timestamp.toDateString()
      );

      if (isHoliday) return 0.7;

      return 0.0;
    } catch (error) {
      console.error('[SurgePricing] Event API error:', error);
      return 0.0;
    }
  }

  /**
   * Calculate historical factor based on past data (0-1)
   */
  private async calculateHistoricalFactor(
    location: { lat: number; lng: number },
    timestamp: Date
  ): Promise<number> {
    try {
      // TODO: Query historical demand data
      // Simulate historical analysis
      const hour = timestamp.getHours();
      
      // Historical high-demand hours
      if (hour >= 12 && hour < 14) return 0.5; // Lunch rush
      if (hour >= 19 && hour < 21) return 0.6; // Dinner rush

      return 0.2;
    } catch (error) {
      console.error('[SurgePricing] Historical data error:', error);
      return 0.2;
    }
  }

  /**
   * Calculate final surge multiplier from all factors
   */
  private calculateSurgeMultiplier(factors: SurgePricingFactors): number {
    // Weighted combination of factors
    const weights = {
      demand: 0.35,
      supply: 0.25,
      time: 0.15,
      weather: 0.10,
      event: 0.10,
      historical: 0.05,
    };

    const demandScore = factors.demand_level * weights.demand;
    const supplyScore = (1 - factors.supply_level) * weights.supply; // Inverse
    const timeScore = factors.time_factor * weights.time;
    const weatherScore = factors.weather_factor * weights.weather;
    const eventScore = factors.event_factor * weights.event;
    const historicalScore = factors.historical_factor * weights.historical;

    const totalScore = 
      demandScore + 
      supplyScore + 
      timeScore + 
      weatherScore + 
      eventScore + 
      historicalScore;

    // Map 0-1 score to MIN-MAX multiplier
    const multiplier = 
      this.MIN_MULTIPLIER + 
      totalScore * (this.MAX_MULTIPLIER - this.MIN_MULTIPLIER);

    // Round to 1 decimal place
    return parseFloat(multiplier.toFixed(1));
  }

  /**
   * Generate human-readable explanation
   */
  private generateExplanation(
    multiplier: number,
    factors: SurgePricingFactors
  ): string {
    if (multiplier === 1.0) {
      return 'Normal pricing';
    }

    const reasons: string[] = [];

    if (factors.demand_level > 0.6) {
      reasons.push('High demand in your area');
    }

    if (factors.supply_level < 0.3) {
      reasons.push('Limited drivers available');
    }

    if (factors.time_factor > 0.4) {
      reasons.push('Peak hours');
    }

    if (factors.weather_factor > 0.5) {
      reasons.push('Adverse weather conditions');
    }

    if (factors.event_factor > 0.5) {
      reasons.push('Special event nearby');
    }

    const percentage = Math.round((multiplier - 1) * 100);

    return `${percentage}% surge pricing: ${reasons.join(', ')}`;
  }

  /**
   * Calculate distance between two points (Haversine)
   */
  private calculateDistance(
    loc1: { lat: number; lng: number },
    loc2: { lat: number; lng: number }
  ): number {
    const R = 6371000; // Earth radius in meters
    const dLat = this.toRadians(loc2.lat - loc1.lat);
    const dLng = this.toRadians(loc2.lng - loc1.lng);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(loc1.lat)) *
        Math.cos(this.toRadians(loc2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Convert degrees to radians
   */
  private toRadians(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  /**
   * Get current surge zones for display
   */
  async getSurgeZones(): Promise<DemandZone[]> {
    // TODO: Fetch real-time zones from API
    return [
      {
        id: 'zone-1',
        center: { lat: 31.9539, lng: 35.8623 },
        radius: 1000,
        active_requests: 15,
        available_drivers: 3,
        base_multiplier: 2.5,
      },
      {
        id: 'zone-2',
        center: { lat: 31.9522, lng: 35.9290 },
        radius: 800,
        active_requests: 8,
        available_drivers: 5,
        base_multiplier: 1.8,
      },
      {
        id: 'zone-3',
        center: { lat: 31.9645, lng: 35.8567 },
        radius: 1200,
        active_requests: 4,
        available_drivers: 6,
        base_multiplier: 1.2,
      },
    ];
  }
}

export const surgePricingService = new SurgePricingService();
export type { PricingResult, SurgePricingFactors, DemandZone };
