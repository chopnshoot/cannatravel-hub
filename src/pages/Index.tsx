import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { Search, MapPin, Star, Clock, Users } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  image_url: string;
  legal_status: string;
}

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
}

const Index = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [featuredExperiences, setFeaturedExperiences] = useState<Experience[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [destinationsResult, experiencesResult] = await Promise.all([
          supabase.from('destinations').select('*').limit(3),
          supabase.from('experiences').select('*').limit(6)
        ]);

        if (destinationsResult.data) {
          setDestinations(destinationsResult.data);
        }
        if (experiencesResult.data) {
          setFeaturedExperiences(experiencesResult.data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background to-primary/5 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <img 
              src="/lovable-uploads/7a3e9578-43e0-45e7-93df-fef80a74f8c6.png" 
              alt="Kush Savvy" 
              className="h-32 md:h-40 w-auto"
            />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Explore Cannabis-Friendly
            <span className="text-primary block">Destinations</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Discover amazing cannabis experiences around the world. From Amsterdam coffee shops 
            to Colorado dispensary tours, find your perfect cannabis travel adventure.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="Search destinations, experiences..."
                  className="pl-10 h-12 bg-card border-border text-card-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleSearch}
                className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Search
              </Button>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Legal Cannabis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Verified Experiences</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Secure Booking</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular Destinations
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover the world's top cannabis-friendly cities
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-card h-64 rounded-lg mb-4"></div>
                  <div className="bg-card h-4 rounded mb-2"></div>
                  <div className="bg-card h-3 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destinations.map((destination) => (
                <Link key={destination.id} to={`/destinations/${destination.id}`}>
                  <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border-border">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={destination.image_url}
                        alt={destination.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge 
                          variant="secondary" 
                          className="bg-primary/90 text-primary-foreground border-0"
                        >
                          {destination.legal_status}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{destination.country}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-2">
                        {destination.name}
                      </h3>
                      <p className="text-muted-foreground line-clamp-3">
                        {destination.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Experiences
            </h2>
            <p className="text-xl text-muted-foreground">
              Handpicked cannabis experiences for every traveler
            </p>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-card h-48 rounded-lg mb-4"></div>
                  <div className="bg-card h-4 rounded mb-2"></div>
                  <div className="bg-card h-3 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredExperiences.map((experience) => (
                <Link key={experience.id} to={`/experiences/${experience.id}`}>
                  <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 bg-card border-border">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                        alt={experience.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-background/90 px-2 py-1 rounded">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-primary fill-primary" />
                          <span className="text-xs font-medium">{experience.rating}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-card-foreground mb-2 line-clamp-1">
                        {experience.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {experience.description || 'Amazing cannabis experience awaits you.'}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{Math.round(experience.duration_minutes / 60)}h</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>Max {experience.max_group_size}</span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-primary">
                          ${experience.price}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Start Your Cannabis Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of travelers discovering amazing cannabis experiences worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Explore Destinations
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-border text-foreground hover:bg-muted"
            >
              Browse Experiences
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
