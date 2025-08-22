import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { MapPin, Calendar, Clock, Users, Search, Filter, Ticket } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { supabase } from '@/integrations/supabase/client';

// Event interface for type safety
interface Event {
  id: string;
  name: string;
  type: string;
  location: string;
  city: string;
  country: string;
  date: string;
  time: string;
  price: number;
  currency: string;
  image_url: string;
  description: string;
  organizer: string;
  capacity: number;
  tickets_available: boolean;
  tags: string[];
  source_url?: string;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('date');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      // Fetch events from Supabase
      const { data: eventsData, error } = await supabase
        .from('events')
        .select('*')
        .order('starts_at', { ascending: true });

      if (error) throw error;

      // Transform Supabase data to match component interface
      const transformedEvents: Event[] = (eventsData || []).map(event => ({
        id: event.id.toString(),
        name: event.title,
        type: event.event_type || 'other',
        location: event.address || 'Location TBD',
        city: event.address?.split(',')[1]?.trim() || 'Unknown',
        country: 'USA', // Default for now
        date: new Date(event.starts_at).toISOString().split('T')[0],
        time: new Date(event.starts_at).toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        }),
        price: event.price_amount ? Number(event.price_amount) : 0,
        currency: 'USD',
        image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800', // Default image
        description: `Event at ${event.address || 'venue TBD'}`,
        organizer: 'Event Organizer',
        capacity: 1000, // Default capacity
        tickets_available: true,
        tags: event.event_type ? [event.event_type] : ['Event'],
        source_url: event.source_url
      }));

      setEvents(transformedEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      // Fallback to empty array on error
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || event.type === selectedType;
    const matchesCity = selectedCity === 'all' || event.city === selectedCity;
    
    return matchesSearch && matchesType && matchesCity;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const cities = [...new Set(events.map(event => event.city))];
  const eventTypes = [
    { value: 'festival', label: 'Cannabis Festivals' },
    { value: 'nightlife', label: 'Club Nights & DJ Events' },
    { value: 'comedy', label: 'Comedy Shows' },
    { value: 'industry', label: 'Industry Events' }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'festival': return 'bg-success/10 text-success border-success/20';
      case 'nightlife': return 'bg-primary/10 text-primary border-primary/20';
      case 'comedy': return 'bg-warning/10 text-warning border-warning/20';
      case 'industry': return 'bg-info/10 text-info border-info/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'festival': return 'Festival';
      case 'nightlife': return 'Nightlife';
      case 'comedy': return 'Comedy';
      case 'industry': return 'Industry';
      default: return type;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
                <BreadcrumbPage>Events</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Cannabis Events & Festivals
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover cannabis festivals, concerts, and gatherings worldwide
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search events, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Event Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {eventTypes.map(type => (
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
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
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
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No events found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={event.image_url} 
                    alt={event.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge 
                    className={`absolute top-3 left-3 ${getTypeColor(event.type)}`}
                  >
                    {formatType(event.type)}
                  </Badge>
                  {event.tickets_available && (
                    <Badge className="absolute top-3 right-3 bg-success text-success-foreground">
                      <Ticket className="h-3 w-3 mr-1" />
                      Available
                    </Badge>
                  )}
                </div>
                
                <CardHeader>
                  <CardTitle className="text-lg mb-2">{event.name}</CardTitle>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}, {event.city}
                    </div>
                    
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {formatDate(event.date)}
                    </div>
                    
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {event.time}
                    </div>

                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      Up to {event.capacity.toLocaleString()} attendees
                    </div>
                  </div>

                  <CardDescription className="text-sm my-3">
                    {event.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {event.tags.slice(0, 2).map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-lg font-bold text-foreground">
                      {event.price > 0 ? `$${event.price}` : 'Free'}
                    </div>
                    {event.source_url ? (
                      <Button 
                        onClick={() => {
                          const urlWithUTM = `${event.source_url}?utm_source=cannatrips&utm_medium=referral&utm_campaign=events_list`;
                          window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
                        }}
                      >
                        Get Tickets
                      </Button>
                    ) : (
                      <Button disabled title="Ticket link unavailable">
                        Tickets Unavailable
                      </Button>
                    )}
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

export default Events;