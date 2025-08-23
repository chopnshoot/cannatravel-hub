import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useGeoLocation } from '@/hooks/useGeoLocation';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

interface LocationData {
  coords: LocationCoords;
  address?: string;
  city?: string;
  country?: string;
}

interface LocationContextType {
  userLocation: LocationData | null;
  selectedLocation: LocationData | null;
  loading: boolean;
  error: string | null;
  permission: 'prompt' | 'granted' | 'denied' | 'unsupported';
  requestLocation: () => void;
  setSelectedLocation: (location: LocationData | null) => void;
  clearLocation: () => void;
  hasLocation: boolean;
  getActiveLocation: () => LocationData | null;
}

const LocationContext = createContext<LocationContextType | null>(null);

interface LocationProviderProps {
  children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const {
    coords,
    loading,
    error,
    permission,
    requestLocation,
    clearLocation: clearGeoLocation
  } = useGeoLocation();

  const userLocation = coords ? { coords } : null;

  // Load saved location from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('kushsavvy-selected-location');
    if (saved) {
      try {
        setSelectedLocation(JSON.parse(saved));
      } catch (error) {
        console.warn('Failed to parse saved location');
        localStorage.removeItem('kushsavvy-selected-location');
      }
    }
  }, []);

  // Save selected location to localStorage
  useEffect(() => {
    if (selectedLocation) {
      localStorage.setItem('kushsavvy-selected-location', JSON.stringify(selectedLocation));
    } else {
      localStorage.removeItem('kushsavvy-selected-location');
    }
  }, [selectedLocation]);

  const clearLocation = () => {
    setSelectedLocation(null);
    clearGeoLocation();
  };

  const getActiveLocation = (): LocationData | null => {
    return selectedLocation || userLocation;
  };

  const hasLocation = Boolean(selectedLocation || userLocation);

  const value: LocationContextType = {
    userLocation,
    selectedLocation,
    loading,
    error,
    permission,
    requestLocation,
    setSelectedLocation,
    clearLocation,
    hasLocation,
    getActiveLocation
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};