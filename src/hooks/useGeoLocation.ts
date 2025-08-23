import { useState, useEffect } from 'react';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

interface LocationState {
  coords: LocationCoords | null;
  loading: boolean;
  error: string | null;
  permission: 'prompt' | 'granted' | 'denied' | 'unsupported';
}

interface UseGeoLocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  watch?: boolean;
}

export const useGeoLocation = (options: UseGeoLocationOptions = {}) => {
  const [location, setLocation] = useState<LocationState>({
    coords: null,
    loading: false,
    error: null,
    permission: 'prompt'
  });

  const {
    enableHighAccuracy = true,
    timeout = 5000,
    maximumAge = 300000, // 5 minutes
    watch = false
  } = options;

  const requestLocation = async () => {
    if (!navigator.geolocation) {
      setLocation(prev => ({
        ...prev,
        error: 'Geolocation is not supported by this browser',
        permission: 'unsupported'
      }));
      return;
    }

    setLocation(prev => ({ ...prev, loading: true, error: null }));

    try {
      // Check permission status if available
      if ('permissions' in navigator) {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        setLocation(prev => ({ ...prev, permission: permission.state as any }));
        
        if (permission.state === 'denied') {
          setLocation(prev => ({
            ...prev,
            loading: false,
            error: 'Location access denied. Please enable location permissions in your browser settings.'
          }));
          return;
        }
      }

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy,
            timeout,
            maximumAge
          }
        );
      });

      setLocation(prev => ({
        ...prev,
        coords: {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        },
        loading: false,
        permission: 'granted'
      }));

    } catch (error: any) {
      let errorMessage = 'Unable to retrieve your location';
      
      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = 'Location access denied';
          setLocation(prev => ({ ...prev, permission: 'denied' }));
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = 'Location information unavailable';
          break;
        case error.TIMEOUT:
          errorMessage = 'Location request timed out';
          break;
      }

      setLocation(prev => ({
        ...prev,
        loading: false,
        error: errorMessage
      }));
    }
  };

  useEffect(() => {
    let watchId: number | null = null;

    if (watch && location.permission === 'granted' && navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation(prev => ({
            ...prev,
            coords: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude
            }
          }));
        },
        (error) => {
          setLocation(prev => ({
            ...prev,
            error: 'Location tracking failed'
          }));
        },
        {
          enableHighAccuracy,
          timeout,
          maximumAge
        }
      );
    }

    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [watch, location.permission, enableHighAccuracy, timeout, maximumAge]);

  return {
    ...location,
    requestLocation,
    clearLocation: () => setLocation(prev => ({ ...prev, coords: null, error: null }))
  };
};