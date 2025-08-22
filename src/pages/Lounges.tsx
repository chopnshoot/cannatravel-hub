import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Star, Clock, Users, Leaf, Search, Filter, Shield } from 'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

interface Lounge {
  id: string;
  name: string;
  type: 'social-lounge' | 'private-club' | 'outdoor';
  location: string;
  city: string;
  country: string;
  rating: number;
  reviews: number;
  image_url: string;
  features: string[];
  membership_required: boolean;
  hours: string;
  description: string;
  price_range: '$' | '$$' | '$$$';
}

const Lounges = () => {
  const [lounges, setLounges] = useState<Lounge[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('rating');

  useEffect(() => {
    fetchLounges();
  }, []);

  const fetchLounges = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual Supabase query
      const mockLounges: Lounge[] = [
        {
          id: '1',
          name: 'Cloud 9 Social Lounge',
          type: 'social-lounge',
          location: 'Mission District',
          city: 'San Francisco',
          country: 'USA',
          rating: 4.6,
          reviews: 287,
          image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
          features: ['Premium Cannabis Menu', 'Craft Cocktails', 'Live Music', 'Gaming Area'],
          membership_required: false,
          hours: '4PM - 12AM Daily',
          description: 'Upscale social cannabis lounge with craft cocktails and live entertainment',
          price_range: '$$'
        },
        {
          id: '2',
          name: 'The Green Room',
          type: 'private-club',
          location: 'West Village',
          city: 'New York',
          country: 'USA',
          rating: 4.8,
          reviews: 156,
          image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
          features: ['Members Only', 'Private Events', 'Premium Products', 'Concierge Service'],
          membership_required: true,
          hours: '2PM - 11PM Daily',
          description: 'Exclusive members-only cannabis social club in Manhattan',
          price_range: '$$$'
        },
        {
          id: '3',
          name: 'Sunset Terrace Cannabis Lounge',
          type: 'outdoor',
          location: 'Venice Beach',
          city: 'Los Angeles',
          country: 'USA',
          rating: 4.4,
          reviews: 423,
          image_url: 'https://images.unsplash.com/photo-1544537806-52ad0c04c7bb?w=800',
          features: ['Ocean Views', 'Outdoor Seating', 'Food Trucks', 'Beach Access'],
          membership_required: false,
          hours: '12PM - 10PM Daily',
          description: 'Beachfront cannabis lounge with stunning Pacific Ocean views',
          price_range: '$$'
        },
        {
          id: '4',
          name: 'Coffeeshop Central',
          type: 'social-lounge',
          location: 'Red Light District',
          city: 'Amsterdam',
          country: 'Netherlands',
          rating: 4.3,
          reviews: 892,
          image_url: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800',
          features: ['Classic Coffeeshop', 'Local Strains', 'Friendly Staff', 'Tourist Friendly'],
          membership_required: false,
          hours: '9AM - 1AM Daily',
          description: 'Traditional Amsterdam coffeeshop in the heart of the city',
          price_range: '$'
        }
      ];
      setLounges(mockLounges);
    } catch (error) {
      console.error('Error fetching lounges:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLounges = lounges.filter(lounge => {
    const matchesSearch = lounge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lounge.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lounge.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || lounge.type === selectedType;
    const matchesCity = selectedCity === 'all' || lounge.city === selectedCity;
    
    return matchesSearch && matchesType && matchesCity;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'reviews':
        return b.reviews - a.reviews;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const cities = [...new Set(lounges.map(lounge => lounge.city))];
  const loungeTypes = [
    { value: 'social-lounge', label: 'Cannabis Lounges' },
    { value: 'private-club', label: 'Private Social Clubs' },
    { value: 'outdoor', label: 'Rooftop & Outdoor' }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'social-lounge': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'private-club': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'outdoor': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'social-lounge': return 'Social Lounge';
      case 'private-club': return 'Private Club';
      case 'outdoor': return 'Outdoor Lounge';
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
                <BreadcrumbPage>Lounges & Clubs</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Cannabis Lounges & Social Clubs
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover the best social cannabis consumption venues worldwide
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search lounges, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Lounge Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {loungeTypes.map(type => (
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
                <SelectItem value="name">Name A-Z</SelectItem>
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
        ) : filteredLounges.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No lounges found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLounges.map((lounge) => (
              <Card key={lounge.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={lounge.image_url} 
                    alt={lounge.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge 
                    className={`absolute top-3 left-3 ${getTypeColor(lounge.type)}`}
                  >
                    {formatType(lounge.type)}
                  </Badge>
                  {lounge.membership_required && (
                    <Badge className="absolute top-3 right-3 bg-amber-500/10 text-amber-400 border-amber-500/20">
                      <Shield className="h-3 w-3 mr-1" />
                      Members Only
                    </Badge>
                  )}
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{lounge.name}</CardTitle>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-medium">{lounge.rating}</span>
                      <span className="text-xs text-muted-foreground ml-1">
                        ({lounge.reviews})
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-muted-foreground text-sm mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {lounge.location}, {lounge.city}
                  </div>

                  <div className="flex items-center text-muted-foreground text-sm mb-3">
                    <Clock className="h-4 w-4 mr-1" />
                    {lounge.hours}
                  </div>

                  <CardDescription className="text-sm mb-3">
                    {lounge.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {lounge.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <Leaf className="h-3 w-3 mr-1" />
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-muted-foreground text-sm">
                      Price: {lounge.price_range}
                    </div>
                    <Button asChild>
                      <Link to={`/lounges/${lounge.id}`}>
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

export default Lounges;