import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Globe, Clock, Star, Search } from 'lucide-react';

interface Place {
  id: number;
  name: string;
  subtype: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  phone: string;
  website: string;
  rating: number;
  rating_count: number;
  hours: any;
  features: any;
  lat: number;
  lng: number;
}

const Dispensaries = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedSubtype, setSelectedSubtype] = useState<string>('all');

  useEffect(() => {
    fetchPlaces();
  }, []);

  const fetchPlaces = async () => {
    try {
      const { data, error } = await supabase
        .from('places')
        .select('*')
        .order('rating', { ascending: false });

      if (error) throw error;
      if (data) setPlaces(data);
    } catch (error) {
      console.error('Error fetching places:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (place.city && place.city.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (place.address && place.address.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesState = selectedState === 'all' || place.state === selectedState;
    const matchesSubtype = selectedSubtype === 'all' || place.subtype === selectedSubtype;
    
    return matchesSearch && matchesState && matchesSubtype;
  });

  const states = [...new Set(places.map(place => place.state).filter(Boolean))].sort();
  const subtypes = [...new Set(places.map(place => place.subtype).filter(Boolean))].sort();

  const formatHours = (hours: any) => {
    if (!hours || typeof hours !== 'object') return 'Hours not available';
    
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const todayHours = hours[today];
    
    if (todayHours) {
      return `Today: ${todayHours}`;
    }
    
    return 'Hours available';
  };

  const getSubtypeColor = (subtype: string) => {
    const colors = {
      'dispensary': 'bg-primary/90 text-primary-foreground',
      'medical': 'bg-blue-500/90 text-white',
      'recreational': 'bg-green-500/90 text-white',
      'delivery': 'bg-purple-500/90 text-white',
      'cultivation': 'bg-yellow-500/90 text-white',
      'default': 'bg-muted text-muted-foreground'
    };
    
    return colors[subtype.toLowerCase()] || colors.default;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cannabis Dispensaries
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find the best dispensaries, delivery services, and cannabis retailers near you. Verified locations with ratings and reviews.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search dispensaries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border"
              />
            </div>
            
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="All States" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All States</SelectItem>
                {states.map(state => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedSubtype} onValueChange={setSelectedSubtype}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All Types</SelectItem>
                {subtypes.map(subtype => (
                  <SelectItem key={subtype} value={subtype}>
                    {subtype.charAt(0).toUpperCase() + subtype.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedState('all');
                setSelectedSubtype('all');
              }}
              className="border-border text-foreground hover:bg-muted"
            >
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {loading ? 'Loading...' : `${filteredPlaces.length} dispensar${filteredPlaces.length !== 1 ? 'ies' : 'y'} found`}
          </p>
        </div>

        {/* Dispensaries Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-card h-48 rounded-lg mb-4"></div>
                <div className="bg-card h-4 rounded mb-2"></div>
                <div className="bg-card h-3 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : filteredPlaces.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-foreground mb-2">No dispensaries found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria or clear the filters to see all dispensaries.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedState('all');
                  setSelectedSubtype('all');
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Dispensaries
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlaces.map((place) => (
              <Card key={place.id} className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border-border h-full">
                <CardContent className="p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={`border-0 ${getSubtypeColor(place.subtype)}`}>
                          {place.subtype?.charAt(0).toUpperCase() + place.subtype?.slice(1)}
                        </Badge>
                        {place.rating && (
                          <div className="flex items-center gap-1 bg-background/50 px-2 py-1 rounded">
                            <Star className="h-3 w-3 text-primary fill-primary" />
                            <span className="text-xs font-medium">{place.rating}</span>
                            {place.rating_count && (
                              <span className="text-xs text-muted-foreground">({place.rating_count})</span>
                            )}
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                        {place.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    {place.address && (
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-muted-foreground">
                          <div>{place.address}</div>
                          {place.city && place.state && (
                            <div>{place.city}, {place.state} {place.postal_code}</div>
                          )}
                        </div>
                      </div>
                    )}

                    {place.phone && (
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <a 
                          href={`tel:${place.phone}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {place.phone}
                        </a>
                      </div>
                    )}

                    {place.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-primary" />
                        <a 
                          href={place.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:text-primary transition-colors truncate"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Visit Website
                        </a>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground">
                        {formatHours(place.hours)}
                      </span>
                    </div>
                  </div>

                  {place.features && Object.keys(place.features).length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(place.features).slice(0, 3).map(([key, value]) => (
                          value && (
                            <Badge key={key} variant="outline" className="text-xs border-border text-muted-foreground">
                              {key.replace(/_/g, ' ')}
                            </Badge>
                          )
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Business Types Legend */}
        <div className="mt-16 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Business Types</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/90 text-primary-foreground border-0">Dispensary</Badge>
              <span className="text-sm text-muted-foreground">Retail cannabis</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-500/90 text-white border-0">Medical</Badge>
              <span className="text-sm text-muted-foreground">Medical only</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-green-500/90 text-white border-0">Recreational</Badge>
              <span className="text-sm text-muted-foreground">Adult use</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-purple-500/90 text-white border-0">Delivery</Badge>
              <span className="text-sm text-muted-foreground">Delivery service</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-yellow-500/90 text-white border-0">Cultivation</Badge>
              <span className="text-sm text-muted-foreground">Growing facility</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dispensaries;