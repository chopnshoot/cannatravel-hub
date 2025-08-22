import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, Users, Star, MapPin, Search } from 'lucide-react';

interface Experience {
  id: number;
  title: string;
  description: string;
  price: number;
  duration_minutes: number;
  max_group_size: number;
  image_url: string;
  rating: number;
  destination_id: number;
  category: string;
}

interface Destination {
  id: number;
  name: string;
  country: string;
}

const Experiences = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [experiencesResult, destinationsResult] = await Promise.all([
        supabase.from('experiences').select('*'),
        supabase.from('destinations').select('id, name, country')
      ]);

      if (experiencesResult.data) {
        setExperiences(experiencesResult.data);
      }
      if (destinationsResult.data) {
        setDestinations(destinationsResult.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredExperiences = experiences.filter(exp => {
    const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (exp.description && exp.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDestination = selectedDestination === 'all' || exp.destination_id.toString() === selectedDestination;
    const matchesCategory = selectedCategory === 'all' || exp.category === selectedCategory;
    
    return matchesSearch && matchesDestination && matchesCategory;
  });

  const categories = [...new Set(experiences.map(exp => exp.category).filter(Boolean))];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cannabis Experiences
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover unique cannabis experiences around the world. From guided tours to wellness sessions.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search experiences..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border"
              />
            </div>
            
            <Select value={selectedDestination} onValueChange={setSelectedDestination}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="All Destinations" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All Destinations</SelectItem>
                {destinations.map(dest => (
                  <SelectItem key={dest.id} value={dest.id.toString()}>
                    {dest.name}, {dest.country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="bg-input border-border">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category?.charAt(0).toUpperCase() + category?.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedDestination('all');
                setSelectedCategory('all');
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
            {loading ? 'Loading...' : `${filteredExperiences.length} experience${filteredExperiences.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {/* Experiences Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-card h-64 rounded-lg mb-4"></div>
                <div className="bg-card h-4 rounded mb-2"></div>
                <div className="bg-card h-3 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : filteredExperiences.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-foreground mb-2">No experiences found</h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search criteria or clear the filters to see all experiences.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDestination('all');
                  setSelectedCategory('all');
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                View All Experiences
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiences.map((experience) => {
              const destination = destinations.find(d => d.id === experience.destination_id);
              
              return (
                <Link key={experience.id} to={`/experiences/${experience.id}`}>
                  <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border-border h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                        alt={experience.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        {experience.category && (
                          <Badge 
                            variant="secondary" 
                            className="bg-background/90 text-foreground border-0"
                          >
                            {experience.category.charAt(0).toUpperCase() + experience.category.slice(1)}
                          </Badge>
                        )}
                      </div>
                      <div className="absolute top-4 right-4 bg-background/90 px-2 py-1 rounded">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-primary fill-primary" />
                          <span className="text-xs font-medium">{experience.rating || 4.5}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 flex flex-col flex-1">
                      <div className="flex-1">
                        {destination && (
                          <div className="flex items-center gap-2 mb-2">
                            <MapPin className="h-3 w-3 text-primary" />
                            <span className="text-xs text-muted-foreground">
                              {destination.name}, {destination.country}
                            </span>
                          </div>
                        )}
                        <h3 className="text-lg font-semibold text-card-foreground mb-2 line-clamp-2">
                          {experience.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                          {experience.description || 'Amazing cannabis experience awaits you.'}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{Math.round(experience.duration_minutes / 60)}h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>Max {experience.max_group_size || 'N/A'}</span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-primary">
                          ${experience.price || 'N/A'}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Experiences;