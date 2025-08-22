import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Calendar, Clock, Users, Ticket, Search, Filter, Music } from 'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

interface Event {
  id: string;
  name: string;
  type: 'festival' | 'nightlife' | 'comedy' | 'industry';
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
      // Mock data for now - replace with actual Supabase query
      const mockEvents: Event[] = [
        {
          id: '1',
          name: 'Cannabis Cup 2025',
          type: 'festival',
          location: 'Golden Gate Park',
          city: 'San Francisco',
          country: 'USA',
          date: '2025-04-20',
          time: '10:00 AM',
          price: 75,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
          description: 'The premier cannabis festival featuring competitions, live music, and vendors',
          organizer: 'High Times',
          capacity: 10000,
          tickets_available: true,
          tags: ['Competition', 'Live Music', 'Vendors', 'Food']
        },
        {
          id: '2',
          name: 'Elevated Comedy Night',
          type: 'comedy',
          location: 'The Comedy Store',
          city: 'Los Angeles',
          country: 'USA',
          date: '2025-03-15',
          time: '8:00 PM',
          price: 35,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1541845157-a6d2d100c931?w=800',
          description: 'Cannabis-themed comedy show featuring top stand-up comedians',
          organizer: 'Stoned Comedy',
          capacity: 200,
          tickets_available: true,
          tags: ['Comedy', 'Stand-up', 'Cannabis Friendly', 'Adult Only']
        },
        {
          id: '3',
          name: 'MJBizCon 2025',
          type: 'industry',
          location: 'Las Vegas Convention Center',
          city: 'Las Vegas',
          country: 'USA',
          date: '2025-05-10',
          time: '9:00 AM',
          price: 350,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
          description: 'The largest cannabis business conference and expo in North America',
          organizer: 'MJBiz',
          capacity: 25000,
          tickets_available: true,
          tags: ['Business', 'Networking', 'Education', 'Expo']
        },
        {
          id: '4',
          name: 'Green Beats Festival',
          type: 'nightlife',
          location: 'Red Rocks Amphitheatre',
          city: 'Denver',
          country: 'USA',
          date: '2025-06-21',
          time: '6:00 PM',
          price: 120,
          currency: 'USD',
          image_url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
          description: 'Electronic music festival with cannabis consumption areas',
          organizer: 'Green Events',
          capacity: 8000,
          tickets_available: true,
          tags: ['Electronic Music', 'Outdoor', 'Cannabis Friendly', 'Dancing']
        }
      ];
      setEvents(mockEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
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
      case 'festival': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'nightlife': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'comedy': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'industry': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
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
                      ${event.price}
                    </div>
                    <Button asChild>
                      <Link to={`/events/${event.id}`}>
                        View Event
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

export default Events;