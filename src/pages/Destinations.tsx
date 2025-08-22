import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import AdvancedFilters, { FilterOptions } from '@/components/AdvancedFilters';
import { Search, MapPin, Star, X, Filter } from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  image_url: string;
  legal_status: string;
}

const Destinations = () => {
  const { toast } = useToast();
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 1000],
    location: '',
    category: '',
    rating: 0,
    features: [],
    sortBy: 'relevance'
  });

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('destinations')
        .select('*')
        .order('name');

      if (error) throw error;
      setDestinations(data || []);
    } catch (error) {
      console.error('Error fetching destinations:', error);
      toast({
        title: "Error",
        description: "Failed to load destinations",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Filtering and sorting logic
  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch = searchQuery === '' || 
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation = filters.location === '' || 
      destination.country === filters.location;

    const matchesCategory = filters.category === '' || 
      destination.legal_status === filters.category;

    return matchesSearch && matchesLocation && matchesCategory;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'country':
        return a.country.localeCompare(b.country);
      default:
        return 0;
    }
  });

  const countries = [...new Set(destinations.map(dest => dest.country).filter(Boolean))];
  const legalStatuses = [...new Set(destinations.map(dest => dest.legal_status).filter(Boolean))];

  const clearFilters = () => {
    setFilters({
      priceRange: [0, 1000],
      location: '',
      category: '',
      rating: 0,
      features: [],
      sortBy: 'relevance'
    });
    setSearchQuery('');
  };

  const getLegalStatusColor = (status: string) => {
    switch (status) {
      case 'legal': return 'bg-primary/90 text-primary-foreground';
      case 'decriminalized': return 'bg-yellow-500/90 text-white';
      case 'medical_only': return 'bg-blue-500/90 text-white';
      case 'restricted': return 'bg-red-500/90 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatLegalStatus = (status: string) => {
    switch (status) {
      case 'medical_only': return 'Medical Only';
      default: return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cannabis Destinations
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the world's most cannabis-friendly destinations. From legal dispensaries to coffee shops and social clubs.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <AdvancedFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={clearFilters}
            categories={legalStatuses}
            locations={countries}
            maxPrice={0}
            type="destinations"
          />
        </div>

        {/* Results count */}
        <div className="mb-6">
          <p className="text-muted-foreground text-center">
            {loading ? 'Loading destinations...' : `${filteredDestinations.length} destination${filteredDestinations.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {/* Destinations Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-card h-64 rounded-lg mb-4"></div>
                <div className="bg-card h-6 rounded mb-3"></div>
                <div className="bg-card h-4 rounded mb-2"></div>
                <div className="bg-card h-4 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : filteredDestinations.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-foreground mb-2">No destinations found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or clear the search bar to see all destinations.
              </p>
              <Button 
                onClick={() => clearFilters()}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Destinations
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination) => (
              <Link key={destination.id} to={`/destinations/${destination.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border-border h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={destination.image_url || 'https://images.unsplash.com/photo-1459679749843-913d8e246875?w=800'}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge 
                        className={`border-0 ${getLegalStatusColor(destination.legal_status)}`}
                      >
                        {formatLegalStatus(destination.legal_status)}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm text-muted-foreground font-medium">{destination.country}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {destination.name}
                    </h3>
                    <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                      {destination.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <span className="text-sm font-medium text-primary group-hover:underline">
                        Explore Experiences →
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Legal Status Legend */}
        <div className="mt-16 bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Legal Status Guide</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/90 text-primary-foreground border-0">Legal</Badge>
              <span className="text-sm text-muted-foreground">Fully legal for adult use</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-yellow-500/90 text-white border-0">Decriminalized</Badge>
              <span className="text-sm text-muted-foreground">Personal use decriminalized</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-blue-500/90 text-white border-0">Medical Only</Badge>
              <span className="text-sm text-muted-foreground">Medical use only</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-red-500/90 text-white border-0">Restricted</Badge>
              <span className="text-sm text-muted-foreground">Heavily regulated</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destinations;