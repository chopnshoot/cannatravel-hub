import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, Star, Clock, Users, Search, Hotel, Store, Music, Calendar, BookOpen, TrendingUp, Eye, ChevronRight, Leaf, Car, Coffee, Plane, Compass } from 'lucide-react';
import Navigation from '@/components/Navigation';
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


  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background to-primary/5 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Discover Cannabis Tourism
            <span className="text-primary block">Worldwide</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            From Amsterdam coffeeshops to Colorado dispensaries, explore the world's best cannabis-friendly destinations, experiences, and accommodations.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder={searchPlaceholders[currentPlaceholder]}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg border-2 border-border hover:border-primary/50 focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {KUSHSAVVY_TAXONOMY.slice(0, 6).map((category) => {
              const Icon = getCategoryIcon(category.slug);
              return (
                <Link key={category.slug} to={category.path}>
                  <Button
                    variant="outline"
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

      {/* Featured Stays */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                420-Friendly Stays
              </h2>
              <p className="text-muted-foreground">
                Cannabis-friendly accommodations worldwide
              </p>
            </div>
            <Link to="/stays">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Stays
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockStays.map((stay) => (
              <Link key={stay.id} to={`/stays/${stay.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={stay.image_url}
                      alt={stay.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                      {stay.type === 'hotel' ? 'Hotel' : stay.type === 'rental' ? 'Rental' : stay.type === 'resort' ? 'Resort' : 'Boutique'}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{stay.name}</h3>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm">{stay.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm mb-2">
                      <MapPin className="h-3 w-3 mr-1" />
                      {stay.location}, {stay.city}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {stay.features.slice(0, 1).map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Leaf className="h-2 w-2 mr-1" />
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">
                          {stay.currency === 'USD' ? '$' : '€'}{stay.price_per_night}
                        </div>
                        <div className="text-xs text-muted-foreground">per night</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Dispensaries */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Trending Dispensaries
              </h2>
              <p className="text-muted-foreground">
                Popular cannabis retailers worldwide
              </p>
            </div>
            <Link to="/dispensaries">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Dispensaries
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockDispensaries.map((dispensary) => (
              <Link key={dispensary.id} to={`/dispensaries/${dispensary.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={dispensary.image_url}
                      alt={dispensary.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {dispensary.trending && (
                      <Badge className="absolute top-3 left-3 bg-red-500 text-white">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground line-clamp-1">{dispensary.name}</h3>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm">{dispensary.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="h-3 w-3 mr-1" />
                      {dispensary.location}, {dispensary.city}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Lounges */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Cannabis Lounges & Clubs
              </h2>
              <p className="text-muted-foreground">
                Social consumption venues and private clubs
              </p>
            </div>
            <Link to="/lounges">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Lounges
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockLounges.map((lounge) => (
              <Link key={lounge.id} to={`/lounges/${lounge.id}`}>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover-scale">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={lounge.image_url}
                      alt={lounge.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{lounge.name}</h3>
                      <div className="flex items-center">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm">{lounge.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-muted-foreground text-sm mb-3">
                      <MapPin className="h-3 w-3 mr-1" />
                      {lounge.location}, {lounge.city}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {lounge.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Cannabis Experiences
              </h2>
              <p className="text-muted-foreground">
                Tours, classes, and cannabis-enhanced activities
              </p>
            </div>
            <Link to="/experiences">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Experiences
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockExperiences.map((experience) => (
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

      {/* Upcoming Events */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Upcoming Events
              </h2>
              <p className="text-muted-foreground">
                Cannabis festivals, concerts, and gatherings
              </p>
            </div>
            <Link to="/events">
              <Button variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                See All Events
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockEvents.map((event) => (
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
                      <div className="flex items-center text-muted-foreground text-sm">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(event.date).toLocaleDateString()}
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
