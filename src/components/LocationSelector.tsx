import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MapPin, Crosshair, X, Search, Loader2 } from 'lucide-react';
import { useLocation } from '@/contexts/LocationProvider';
import { geocodeLocation } from '@/lib/geo';

interface LocationSelectorProps {
  showInline?: boolean;
  placeholder?: string;
  className?: string;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  showInline = false,
  placeholder = "Enter location...",
  className = ""
}) => {
  const {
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
  } = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const searchLocations = async () => {
      if (searchQuery.trim().length < 2) {
        setSearchResults([]);
        return;
      }

      setSearching(true);
      try {
        const results = await geocodeLocation(searchQuery);
        setSearchResults(results);
      } catch (error) {
        console.error('Search failed:', error);
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    };

    const timeoutId = setTimeout(searchLocations, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleLocationSelect = (location: any) => {
    setSelectedLocation({
      coords: location.coords,
      address: location.address,
      city: location.city,
      country: location.country
    });
    setIsOpen(false);
    setSearchQuery('');
  };

  const handleUseCurrentLocation = () => {
    if (userLocation) {
      setSelectedLocation(null); // Use user's current location
    } else {
      requestLocation();
    }
    setIsOpen(false);
  };

  const activeLocation = getActiveLocation();
  const displayText = selectedLocation?.address || 
                     (userLocation ? 'Current Location' : 'Select Location');

  const LocationContent = () => (
    <div className="w-80 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-foreground">Set Your Location</h3>
        {hasLocation && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              clearLocation();
              setIsOpen(false);
            }}
            className="h-8 px-2"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Current Location Option */}
      <div className="space-y-2">
        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={handleUseCurrentLocation}
          disabled={loading || permission === 'denied'}
        >
          {loading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Crosshair className="h-4 w-4 mr-2" />
          )}
          Use Current Location
        </Button>
        
        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}
        
        {permission === 'denied' && (
          <p className="text-sm text-muted-foreground">
            Location access denied. Please enable in browser settings.
          </p>
        )}
      </div>

      {/* Search for Location */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
          {searching && (
            <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
          )}
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="max-h-48 overflow-y-auto space-y-1">
            {searchResults.map((result, index) => (
              <Card
                key={index}
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => handleLocationSelect(result)}
              >
                <CardContent className="p-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {result.city}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {result.address}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {searchQuery.trim().length >= 2 && searchResults.length === 0 && !searching && (
          <p className="text-sm text-muted-foreground text-center py-2">
            No locations found
          </p>
        )}
      </div>

      {/* Current Selection */}
      {activeLocation && (
        <div className="pt-2 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">Current Selection:</p>
          <Badge variant="default" className="max-w-full bg-primary/10 text-primary border-primary/20">
            <MapPin className="h-3 w-3 mr-1 flex-shrink-0" />
            <span className="truncate">
              {selectedLocation?.city || 'Current Location'}
            </span>
          </Badge>
        </div>
      )}
    </div>
  );

  if (showInline) {
    return (
      <div className={className}>
        <LocationContent />
      </div>
    );
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          className={`justify-start text-left font-medium shadow-lg hover:shadow-xl transition-all ${className}`}
        >
          <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
          <span className="truncate">
            {displayText}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="p-0">
        <LocationContent />
      </PopoverContent>
    </Popover>
  );
};