import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { 
  MapPin, 
  Phone, 
  Globe, 
  Clock, 
  Star, 
  Search, 
  Filter,
  Map,
  List,
  ChevronDown,
  Heart,
  Navigation as NavigationIcon,
  Shield,
  Truck,
  Users,
  CreditCard,
  Accessibility
} from 'lucide-react';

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
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [sortBy, setSortBy] = useState('recommended');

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
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Best Dispensaries near New York, NY 11226</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Shopping</span>
            <ChevronDown className="h-4 w-4" />
            <span>Dispensaries</span>
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-4 mb-4">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="outline" size="sm">Price $</Button>
            <Button variant="outline" size="sm">Open Now</Button>
            <Button variant="outline" size="sm">Request a Quote</Button>
            <Button variant="outline" size="sm">Open to All</Button>
            <Button variant="outline" size="sm">Online Booking</Button>
            <Button variant="outline" size="sm">Accepts Credit Cards</Button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search dispensaries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort: Recommended" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="distance">Distance</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'map' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
              >
                <Map className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Results List */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse border rounded-lg p-6">
                    <div className="h-4 bg-muted rounded w-1/3 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-1/4 mb-4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPlaces.slice(0, 10).map((place, index) => (
                  <Link key={place.id} to={`/dispensaries/${place.id}`}>
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex gap-4">
                          <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0 flex items-center justify-center">
                            <span className="text-2xl font-bold text-primary">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                                  {place.name}
                                </h3>
                                <div className="flex items-center gap-2 mb-1">
                                  {place.rating > 0 && (
                                    <>
                                      <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                          <Star key={i} className="h-4 w-4 text-red-500 fill-red-500" />
                                        ))}
                                      </div>
                                      <span className="font-medium">{place.rating}</span>
                                      <span className="text-muted-foreground">({place.rating_count || 1} review)</span>
                                    </>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Badge className={getSubtypeColor(place.subtype)}>
                                    {place.subtype?.charAt(0).toUpperCase() + place.subtype?.slice(1)}
                                  </Badge>
                                  <span>•</span>
                                  <span>{place.city}</span>
                                  <span>•</span>
                                  <span className="text-green-600">Open until Midnight</span>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <Heart className="h-4 w-4" />
                              </Button>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              "Great selection and knowledgeable staff. Competitive pricing. Very welcoming owner. Highly recommended."
                            </p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <MapPin className="h-3 w-3" />
                                <span>{place.address}</span>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Phone className="h-3 w-3" />
                                <span>{place.phone || '(929) 420-0021'}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Map Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card>
                <CardContent className="p-0">
                  <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Map className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Map view coming soon</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dispensaries;