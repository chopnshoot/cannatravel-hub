import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Star, Wifi, Car, Coffee, Leaf, Search, Filter } from 'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { LocationSelector } from '@/components/LocationSelector';
import { useLocation } from '@/contexts/LocationProvider';
import { sortByDistance, formatDistance } from '@/lib/geo';

interface Stay {
  id: string;
  name: string;
  type: 'hotel' | 'rental' | 'resort' | 'boutique';
  location: string;
  city: string;
  country: string;
  rating: number;
  reviews: number;
  price_per_night: number;
  currency: string;
  image_url: string;
  amenities: string[];
  cannabis_friendly_features: string[];
  description: string;
  lat?: number;
  lng?: number;
  distance?: number;
}

const Stays = () => {
  const [stays, setStays] = useState<Stay[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('rating');
  const { getActiveLocation } = useLocation();

  useEffect(() => {
    fetchStays();
  }, []);

  const fetchStays = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual Supabase query
      const mockStays: Stay[] = [
        {
          id: '1',
          name: 'Green Leaf Hotel Denver',
          type: 'hotel',
          location: 'Downtown Denver',
          city: 'Denver',
          country: 'USA',
          rating: 4.5,
          reviews: 324,
          price_per_night: 180,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
          amenities: ['WiFi', 'Parking', 'Spa', 'Restaurant'],
          cannabis_friendly_features: ['Designated smoking areas', 'Cannabis concierge', 'Storage lockers'],
          description: 'Luxury hotel in downtown Denver with cannabis-friendly amenities',
          lat: 39.7392 + (Math.random() - 0.5) * 0.1,
          lng: -104.9903 + (Math.random() - 0.5) * 0.1
        },
        {
          id: '2',
          name: 'Amsterdam Cannabis Villa',
          type: 'rental',
          location: 'Jordaan District',
          city: 'Amsterdam',
          country: 'Netherlands',
          rating: 4.8,
          reviews: 156,
          price_per_night: 220,
          currency: 'EUR',
          image_url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
          amenities: ['WiFi', 'Kitchen', 'Garden', 'Bikes'],
          cannabis_friendly_features: ['Private smoking lounge', 'Vaporizer included', 'Local dispensary guide'],
          description: 'Beautiful canal house rental in the heart of Amsterdam',
          lat: 52.3676 + (Math.random() - 0.5) * 0.1,
          lng: 4.9041 + (Math.random() - 0.5) * 0.1
        },
        {
          id: '3',
          name: 'Wellness Cannabis Retreat',
          type: 'resort',
          location: 'Mendocino Coast',
          city: 'Mendocino',
          country: 'USA',
          rating: 4.9,
          reviews: 89,
          price_per_night: 350,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
          amenities: ['Spa', 'Yoga Studio', 'Organic Restaurant', 'Hiking Trails'],
          cannabis_friendly_features: ['CBD spa treatments', 'Cannabis yoga classes', 'Farm-to-table infused dining'],
          description: 'Luxury wellness resort with cannabis integration and ocean views',
          lat: 39.3078 + (Math.random() - 0.5) * 0.1,
          lng: -123.8013 + (Math.random() - 0.5) * 0.1
        }
      ];
      setStays(mockStays);
    } catch (error) {
      console.error('Error fetching stays:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredStays = (() => {
    let filtered = stays.filter(stay => {
      const matchesSearch = stay.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           stay.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           stay.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || stay.type === selectedType;
      const matchesCity = selectedCity === 'all' || stay.city === selectedCity;
      
      return matchesSearch && matchesType && matchesCity;
    });

    // Sort stays
    const userLocation = getActiveLocation();
    
    if (sortBy === 'distance' && userLocation) {
      filtered = sortByDistance(filtered, userLocation.coords);
    } else {
      filtered.sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a.price_per_night - b.price_per_night;
          case 'price-high':
            return b.price_per_night - a.price_per_night;
          case 'rating':
            return b.rating - a.rating;
          case 'reviews':
            return b.reviews - a.reviews;
          default:
            return 0;
        }
      });
    }

    return filtered;
  })();

  const cities = [...new Set(stays.map(stay => stay.city))];
  const stayTypes = [
    { value: 'hotel', label: '420-Friendly Hotels' },
    { value: 'rental', label: 'Vacation Rentals' },
    { value: 'resort', label: 'Resorts & Retreats' },
    { value: 'boutique', label: 'Boutique & B&Bs' }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'hotel': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'rental': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'resort': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'boutique': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'hotel': return 'Hotel';
      case 'rental': return 'Vacation Rental';
      case 'resort': return 'Resort';
      case 'boutique': return 'Boutique';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Stays</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            420-Friendly Stays
          </h1>
          <p className="text-lg text-muted-foreground">
            Find cannabis-friendly accommodations worldwide
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            <LocationSelector />
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search stays, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Stay Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {stayTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map(city => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="reviews">Most Reviews</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="distance">Distance (closest)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-muted animate-pulse" />
                <CardHeader>
                  <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : filteredStays.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No stays found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStays.map((stay) => (
              <Card key={stay.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={stay.image_url} 
                    alt={stay.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge 
                    className={`absolute top-3 left-3 ${getTypeColor(stay.type)}`}
                  >
                    {formatType(stay.type)}
                  </Badge>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{stay.name}</CardTitle>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium">{stay.rating}</span>
                      <span className="text-xs text-muted-foreground ml-1">
                        ({stay.reviews})
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-muted-foreground text-sm mb-2 gap-3">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {stay.location}, {stay.city}
                    </div>
                    {stay.distance != null && (
                      <Badge variant="secondary" className="text-xs">
                        {formatDistance(stay.distance)}
                      </Badge>
                    )}
                  </div>

                  <CardDescription className="text-sm mb-3">
                    {stay.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {stay.cannabis_friendly_features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <Leaf className="h-3 w-3 mr-1" />
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-foreground">
                        {stay.currency === 'USD' ? '$' : '€'}{stay.price_per_night}
                      </div>
                      <div className="text-xs text-muted-foreground">per night</div>
                    </div>
                    <Button asChild>
                      <Link to={`/stays/${stay.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Stays;