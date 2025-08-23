interface Coordinates {
  latitude: number;
  longitude: number;
}

/**
 * Calculate the distance between two points using the Haversine formula
 * Returns distance in kilometers
 */
export function calculateDistance(point1: Coordinates, point2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  
  const lat1Rad = (point1.latitude * Math.PI) / 180;
  const lat2Rad = (point2.latitude * Math.PI) / 180;
  const deltaLatRad = ((point2.latitude - point1.latitude) * Math.PI) / 180;
  const deltaLngRad = ((point2.longitude - point1.longitude) * Math.PI) / 180;

  const a =
    Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) * Math.sin(deltaLngRad / 2) * Math.sin(deltaLngRad / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
}

/**
 * Format distance for display
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  } else if (distanceKm < 10) {
    return `${distanceKm.toFixed(1)}km`;
  } else {
    return `${Math.round(distanceKm)}km`;
  }
}

/**
 * Sort items by distance from a reference point
 */
export function sortByDistance<T extends { lat?: number; lng?: number }>(
  items: T[],
  referencePoint: Coordinates
): (T & { distance?: number })[] {
  return items
    .map(item => {
      if (item.lat != null && item.lng != null) {
        const distance = calculateDistance(referencePoint, {
          latitude: item.lat,
          longitude: item.lng
        });
        return { ...item, distance };
      }
      return { ...item, distance: undefined };
    })
    .sort((a, b) => {
      if (a.distance == null && b.distance == null) return 0;
      if (a.distance == null) return 1;
      if (b.distance == null) return -1;
      return a.distance - b.distance;
    });
}

/**
 * Filter items within a certain radius
 */
export function filterByRadius<T extends { lat?: number; lng?: number }>(
  items: T[],
  referencePoint: Coordinates,
  radiusKm: number
): T[] {
  return items.filter(item => {
    if (item.lat == null || item.lng == null) return true; // Keep items without location
    
    const distance = calculateDistance(referencePoint, {
      latitude: item.lat,
      longitude: item.lng
    });
    
    return distance <= radiusKm;
  });
}

/**
 * Get location name from coordinates using reverse geocoding
 * This is a mock implementation - replace with actual geocoding service
 */
export async function reverseGeocode(coords: Coordinates): Promise<{
  address?: string;
  city?: string;
  country?: string;
}> {
  // Mock implementation - in a real app, use Google Maps, Mapbox, or similar
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        address: `${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`,
        city: 'Current Location',
        country: 'Unknown'
      });
    }, 1000);
  });
}

/**
 * Search for locations by text
 * This is a mock implementation - replace with actual geocoding service
 */
export async function geocodeLocation(query: string): Promise<{
  coords: Coordinates;
  address: string;
  city: string;
  country: string;
}[]> {
  // Mock implementation - in a real app, use Google Maps, Mapbox, or similar
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockResults = [
        {
          coords: { latitude: 40.7128, longitude: -74.0060 },
          address: 'New York, NY, USA',
          city: 'New York',
          country: 'USA'
        },
        {
          coords: { latitude: 34.0522, longitude: -118.2437 },
          address: 'Los Angeles, CA, USA',
          city: 'Los Angeles',
          country: 'USA'
        },
        {
          coords: { latitude: 52.3676, longitude: 4.9041 },
          address: 'Amsterdam, Netherlands',
          city: 'Amsterdam',
          country: 'Netherlands'
        }
      ].filter(result => 
        result.address.toLowerCase().includes(query.toLowerCase()) ||
        result.city.toLowerCase().includes(query.toLowerCase())
      );
      
      resolve(mockResults);
    }, 500);
  });
}