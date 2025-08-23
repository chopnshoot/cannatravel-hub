import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, Star, Clock, Users, Search, Hotel, Store, Music, Calendar, BookOpen, TrendingUp, Eye, ChevronRight, Leaf, Car, Coffee, Plane, Compass, Crosshair } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { LocationSelector } from '@/components/LocationSelector';
import { useLocation } from '@/contexts/LocationProvider';
import { sortByDistance, formatDistance } from '@/lib/geo';
import { KUSHSAVVY_TAXONOMY } from '@/config/taxonomy';
import { 
  mockStays, 
  mockDispensaries, 
  mockLounges, 
  mockExperiences, 
  mockEvents, 
  mockGuides, 
  mockDestinations,
  searchPlaceholders,
  popularThisWeek
} from '@/data/mockData';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPlaceholder, setCurrentPlaceholder] = useState(0);
  const { hasLocation, getActiveLocation } = useLocation();

  // Rotate search placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPlaceholder((prev) => (prev + 1) % searchPlaceholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const getCategoryIcon = (slug: string) => {
    switch (slug) {
      case 'stays': return Hotel;
      case 'dispensaries': return Store;
      case 'lounges': return Coffee;
      case 'experiences': return Compass;
      case 'events': return Calendar;
      case 'guides': return BookOpen;
      case 'destinations': return MapPin;
      default: return Leaf;
    }
  };

  // Get location-aware content
  const userLocation = getActiveLocation();
  const locationText = hasLocation 
    ? `Near ${userLocation?.city || 'You'}` 
    : 'Worldwide';

  // Sort content by proximity if location is available
  const getSortedExperiences = () => {
    if (userLocation && mockExperiences.length > 0) {
      // Add mock coordinates for sorting demonstration
      const experiencesWithLocation = mockExperiences.map(exp => ({
        ...exp,
        lat: 40.7128 + (Math.random() - 0.5) * 0.1, // Mock NYC area
        lng: -74.0060 + (Math.random() - 0.5) * 0.1
      }));
      return sortByDistance(experiencesWithLocation, userLocation.coords);
    }
    return mockExperiences;
  };

  const getSortedEvents = () => {
    if (userLocation && mockEvents.length > 0) {
      const eventsWithLocation = mockEvents.map(event => ({
        ...event,
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1
      }));
      return sortByDistance(eventsWithLocation, userLocation.coords);
    }
    return mockEvents;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background to-primary/5 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Cannabis Events & Experiences
            <span className="text-primary block">{locationText}</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Discover unique cannabis experiences, festivals, and events {hasLocation ? 'near you' : 'around the globe'}. From Puff & Paint sessions to international cannabis festivals.
          </p>
          
          {/* Location & Search Bar */}
          <div className="max-w-3xl mx-auto mb-8 space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <LocationSelector className="md:w-64" />
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder={searchPlaceholders[currentPlaceholder]}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-4 text-lg border-2 border-border hover:border-primary/50 focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Quick Filter Chips - Focus on Events & Experiences */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link to="/experiences">
              <Button
                variant="chip"
                className="transition-all duration-200 animate-fade-in"
              >
                <Compass className="h-4 w-4 mr-2" />
                Experiences
              </Button>
            </Link>
            <Link to="/events">
              <Button
                variant="chip"
                className="transition-all duration-200 animate-fade-in"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Events
              </Button>
            </Link>
            {KUSHSAVVY_TAXONOMY.filter(cat => !['experiences', 'events'].includes(cat.slug)).slice(0, 4).map((category) => {
              const Icon = getCategoryIcon(category.slug);
              return (
                <Link key={category.slug} to={category.path}>
                  <Button
                    variant="chip"
                    className="hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 animate-fade-in"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {category.label}
                  </Button>
                </Link>
              );
            })}
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Legal Cannabis Destinations</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Verified Experiences</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span>Secure Booking</span>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Experiences - Promoted Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                <span className="text-primary">Featured</span> Cannabis Experiences
              </h2>
              <p className="text-lg text-muted-foreground">
                Unique tours, classes, and cannabis-enhanced activities worldwide
              </p>
            </div>
            <Link to="/experiences">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Experiences
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getSortedExperiences().slice(0, 6).map((experience) => (
              <Link key={experience.id} to={`/experiences/${experience.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={experience.image_url}
                      alt={experience.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-background/90 px-2 py-1 rounded">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-xs font-medium">{experience.rating}</span>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-1">{experience.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{experience.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{experience.duration}</span>
                        {'distance' in experience && typeof experience.distance === 'number' && (
                          <>
                            <MapPin className="h-3 w-3 ml-2" />
                            <span>{formatDistance(experience.distance)}</span>
                          </>
                        )}
                      </div>
                      <div className="font-bold text-primary">
                        ${experience.price}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events - Promoted Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-background via-muted/20 to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                <span className="text-primary">Upcoming</span> Cannabis Events
              </h2>
              <p className="text-lg text-muted-foreground">
                Cannabis festivals, concerts, and community gatherings you can't miss
              </p>
            </div>
            <Link to="/events">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Events
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getSortedEvents().slice(0, 6).map((event) => (
              <Link key={event.id} to={`/events/${event.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image_url}
                      alt={event.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">{event.name}</h3>
                    <div className="flex items-center text-muted-foreground text-sm mb-2">
                      <MapPin className="h-3 w-3 mr-1" />
                      {event.location}, {event.city}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground text-sm gap-3">
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(event.date).toLocaleDateString()}
                        </div>
                        {'distance' in event && typeof event.distance === 'number' && (
                          <div className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {formatDistance(event.distance)}
                          </div>
                        )}
                      </div>
                      <div className="font-bold text-primary">
                        ${event.price}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Guides */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Know Before You Go
              </h2>
              <p className="text-muted-foreground">
                Essential guides for cannabis travelers
              </p>
            </div>
            <Link to="/guides">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Guides
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockGuides.map((guide) => (
              <Link key={guide.id} to={`/guides/${guide.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={guide.image_url}
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {guide.featured && (
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{guide.title}</h3>
                    <div className="flex items-center justify-between text-muted-foreground text-sm">
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {guide.reading_time} min read
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {guide.location}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Hubs */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Top Cannabis Destinations
            </h2>
            <p className="text-xl text-muted-foreground">
              Discover the world's premier cannabis tourism hubs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockDestinations.map((destination) => (
              <Link key={destination.id} to={`/destinations/${destination.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 hover-scale">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={destination.image_url}
                      alt={destination.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{destination.name}</h3>
                      <p className="text-white/90 text-sm mb-2">{destination.country}</p>
                      <div className="flex flex-wrap gap-1">
                        {destination.highlights.slice(0, 2).map((highlight, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-white/20 text-white border-0">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {destination.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular This Week */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular This Week
            </h2>
            <p className="text-xl text-muted-foreground">
              Trending experiences, dispensaries, and events
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularThisWeek.map((item) => (
              <Link key={item.id} to={`/${item.type}s/${item.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                    {item.rating && (
                      <div className="absolute top-3 right-3 bg-background/90 px-2 py-1 rounded">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                          <span className="text-xs font-medium">{item.rating}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{item.title}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-muted-foreground text-sm">
                        <MapPin className="h-3 w-3 mr-1" />
                        {item.location}
                      </div>
                      {item.price && (
                        <div className="font-bold text-primary text-sm">
                          ${item.price}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Explore Cannabis Tourism?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of travelers discovering amazing cannabis experiences worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link to="/destinations">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
              >
                <MapPin className="h-5 w-5 mr-2" />
                Explore Destinations
              </Button>
            </Link>
            <Link to="/experiences">
              <Button 
                variant="outline" 
                size="lg"
                className="border-border text-foreground hover:bg-muted w-full sm:w-auto"
              >
                <Calendar className="h-5 w-5 mr-2" />
                Browse Experiences
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="bg-muted/30 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-8">
            {KUSHSAVVY_TAXONOMY.map((category) => {
              const Icon = getCategoryIcon(category.slug);
              return (
                <div key={category.slug}>
                  <Link to={category.path}>
                    <h3 className="font-semibold text-foreground mb-3 flex items-center hover:text-primary transition-colors">
                      <Icon className="h-4 w-4 mr-2" />
                      {category.label}
                    </h3>
                  </Link>
                  <ul className="space-y-2">
                    {category.subcategories?.slice(0, 3).map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          to={sub.path}
                          className="text-muted-foreground hover:text-primary transition-colors text-sm"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          
          <div className="border-t border-border pt-8">
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-4">
                <strong>Age Verification Required:</strong> You must be 21+ to use this service. Please consume responsibly and follow local laws.
              </p>
              <p className="text-muted-foreground text-sm">
                © 2025 KushSavvy. All rights reserved. Cannabis tourism platform for legal jurisdictions only.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
