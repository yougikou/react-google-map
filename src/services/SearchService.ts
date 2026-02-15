import type { ServiceProvider, SearchResponse } from '../types/api';
import mockData from '../data/mock-providers.json';
import { apiLogger } from './apiLogger';

/**
 * Haversine formula — calculate distance (km) between two lat/lng points.
 */
function haversineKm(
  a: google.maps.LatLngLiteral,
  b: google.maps.LatLngLiteral,
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos((a.lat * Math.PI) / 180) *
    Math.cos((b.lat * Math.PI) / 180) *
    sinLng * sinLng;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/**
 * Rough driving-time estimate (assumes 30 km/h average city speed).
 */
function estimateDuration(distanceKm: number): string {
  const minutes = Math.round((distanceKm / 30) * 60);
  if (minutes < 1) return '< 1 min';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

// Default search radius in km
const DEFAULT_RADIUS_KM = 10;

export class SearchService {
  private providers: ServiceProvider[];

  constructor() {
    // Load mock data from JSON — typed cast
    this.providers = mockData as unknown as ServiceProvider[];
    console.log(
      `%c[SearchService]%c Loaded ${this.providers.length} providers from mock data`,
      'color: #34a853; font-weight: bold',
      '',
    );
  }

  /**
   * Search for providers near a center point.
   *
   * - Calculates distance from center using Haversine formula
   * - Filters by radius (default 10 km)
   * - Applies criteria filters (service_type, customer_type, rating)
   * - Sorts by distance ascending
   * - Returns results with distance & estimated duration filled in
   */
  async search(
    center: google.maps.LatLngLiteral,
    criteria: any, // Use any or strict SearchCriteria, but fields are dynamic
    defaultRadius: number = DEFAULT_RADIUS_KM,
  ): Promise<SearchResponse> {
    const radius = criteria.radius ? Number(criteria.radius) : defaultRadius;
    const limit = criteria.limit ? Number(criteria.limit) : 10;
    const page = criteria.page ? Number(criteria.page) : 1;

    apiLogger.backendSearch([
      `center=(${center.lat.toFixed(4)}, ${center.lng.toFixed(4)})`,
      `radius=${radius}km`,
      `limit=${limit}`,
      `page=${page}`,
      `criteria=${JSON.stringify(criteria)}`,
    ]);

    // Simulate network latency
    await new Promise((r) => setTimeout(r, 200 + Math.random() * 200));

    const allResults = this.providers
      .map((p) => {
        const dist = haversineKm(center, p.location);
        return {
          ...p,
          distance: Math.round(dist * 100) / 100,
          duration: estimateDuration(dist),
        };
      })
      .filter((p) => {
        if (p.distance > radius) return false;
        if (criteria.name && !p.name.toLowerCase().includes(criteria.name.toLowerCase())) return false;
        if (criteria.contactType?.length && !criteria.contactType.includes(p.contactType)) return false;
        if (criteria.contactTag && !p.tags.includes(criteria.contactTag)) return false;
        if (criteria.serviceTypes?.length) {
          const hasService = p.services.some((s: string) => criteria.serviceTypes.includes(s));
          if (!hasService) return false;
        }
        if (criteria.rating && p.rating < criteria.rating) return false;
        return true;
      })
      .sort((a, b) => (a.distance || 0) - (b.distance || 0));

    const start = (page - 1) * limit;
    const end = start + limit;
    const results = allResults.slice(start, end);

    console.log(
      `%c[SearchService]%c Found ${results.length} results (page ${page}) (total matching: ${allResults.length})`,
      'color: #34a853; font-weight: bold',
      '',
    );

    return { results, total: allResults.length };
  }
}

export const searchService = new SearchService();
