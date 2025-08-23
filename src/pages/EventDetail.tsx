import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { MapPin, Calendar, Clock, Users, ArrowLeft, Ticket, ExternalLink } from 'lucide-react';
import Navigation from '@/components/Navigation';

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
  images: string[];
  description: string;
  organizer: string;
  capacity: number;
  tickets_available: boolean;
  tags: string[];
  source_url?: string;
  full_description: string;
  lineup: string[];
  venue_details: string;
  age_restriction: string;
}

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API call
      const mockEvent: Event = {
        id: id || '1',
        name: 'Cannabis Cup 2024',
        type: 'festival',
        location: 'Amsterdam Exhibition Center',
        city: 'Amsterdam',
        country: 'Netherlands',
        date: '2024-04-20',
        time: '10:00 AM',
        price: 89,
        currency: 'EUR',
        image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
        images: [
          'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
          'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
          'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800'
        ],
        description: 'The world\'s largest cannabis festival returns to Amsterdam for an unforgettable celebration.',
        organizer: 'High Times Magazine',
        capacity: 15000,
        tickets_available: true,
        tags: ['Cannabis', 'Festival', 'Music', 'Culture'],
        source_url: 'https://cannabiscup.com/tickets',
        full_description: 'Join us for the most prestigious cannabis event in the world! The Cannabis Cup 2024 brings together the best growers, processors, and cannabis enthusiasts from around the globe. Experience live music, educational seminars, product exhibitions, and the famous Cannabis Cup competitions. This three-day festival celebrates cannabis culture in the heart of Amsterdam.',
        lineup: ['DJ Green Leaf', 'The Herb Band', 'Cannabis Comedy Hour', 'Educational Seminars'],
        venue_details: 'Amsterdam Exhibition Center - Hall 1-4, with outdoor stages and vendor areas',
        age_restriction: '21+ (18+ with medical card)'
      };

      setEvent(mockEvent);
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'festival': return 'bg-success/10 text-success border-success/20';
      case 'nightlife': return 'bg-primary/10 text-primary border-primary/20';
      case 'comedy': return 'bg-warning/10 text-warning border-warning/20';
      case 'industry': return 'bg-info/10 text-info border-info/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
            <div className="h-96 bg-muted rounded mb-8"></div>
            <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-muted rounded w-full mb-2"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Event not found</h2>
            <Link to="/events">
              <Button>Back to Events</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/events">Events</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{event.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Link to="/events" className="inline-flex items-center mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Events
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="aspect-video mb-4">
                <img
                  src={event.images[selectedImage]}
                  alt={event.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {event.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${event.name} ${index + 1}`}
                    className={`aspect-video object-cover rounded cursor-pointer transition-opacity ${
                      selectedImage === index ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Event Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{event.name}</h1>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {event.location}, {event.city}, {event.country}
                  </div>
                  <div className="text-muted-foreground mb-2">
                    Organized by {event.organizer}
                  </div>
                </div>
                <Badge className={`text-sm ${getTypeColor(event.type)}`}>
                  {event.type}
                </Badge>
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-foreground">{formatDate(event.date)}</div>
                    <div className="text-sm text-muted-foreground">{event.time}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-foreground">Up to {event.capacity.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Attendees</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Ticket className="h-5 w-5 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium text-foreground">
                      {event.price > 0 ? `€${event.price}` : 'Free'}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {event.tickets_available ? 'Available' : 'Sold Out'}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">{event.full_description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {event.tags.map((tag, index) => (
                  <Badge key={index} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Lineup */}
              {event.lineup && event.lineup.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Lineup & Activities</h3>
                  <div className="space-y-2">
                    {event.lineup.map((item, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        <span className="text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Venue Details */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Venue Details</h3>
                <p className="text-muted-foreground">{event.venue_details}</p>
                <p className="text-sm text-muted-foreground mt-2">Age Restriction: {event.age_restriction}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Ticket Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-2xl">
                  {event.price > 0 ? `€${event.price}` : 'Free'}
                  <span className="text-base font-normal text-muted-foreground"> / ticket</span>
                </CardTitle>
                <CardDescription>
                  <Badge 
                    variant={event.tickets_available ? "default" : "destructive"}
                    className="text-xs"
                  >
                    {event.tickets_available ? (
                      <>
                        <Ticket className="h-3 w-3 mr-1" />
                        Available
                      </>
                    ) : (
                      'Sold Out'
                    )}
                  </Badge>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground font-medium">{formatDate(event.date)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground font-medium">{event.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Capacity:</span>
                    <span className="text-foreground font-medium">{event.capacity.toLocaleString()}</span>
                  </div>
                </div>

                {event.source_url ? (
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => {
                      const urlWithUTM = `${event.source_url}?utm_source=cannatrips&utm_medium=referral&utm_campaign=event_detail`;
                      window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
                    }}
                    disabled={!event.tickets_available}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    {event.tickets_available ? 'Get Tickets' : 'Sold Out'}
                  </Button>
                ) : (
                  <Button className="w-full" size="lg" disabled>
                    Tickets Unavailable
                  </Button>
                )}

                {event.tickets_available && (
                  <div className="text-center text-sm text-muted-foreground">
                    Tickets available through official vendor
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;