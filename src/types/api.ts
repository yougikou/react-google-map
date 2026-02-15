export interface ServiceProvider {
  id: string;
  name: string;
  location: google.maps.LatLngLiteral;
  address: string;
  contactType: 'merchant' | 'individual' | 'corporate'; // New Contact Type field
  type: string; // The "Service Category" (repair, towing, etc.) - keep for backward compat or use as high-level category
  services: string[]; // Specific service IDs from the tree (e.g. 'engine', 'oil')
  rating: number;
  tags: string[]; // 'private', 'corporate', etc.
  phone?: string;
  hours?: string;
  distance?: number;
  duration?: string;
}

export interface SearchResponse {
  results: ServiceProvider[];
  total: number;
}
