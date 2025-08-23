import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { MapPin, Star, Clock, Phone, Globe, ArrowLeft, Users, Wifi, Music } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Lounge {
  id: string;
  name: string;
  type: string;
  location: string;
  city: string;
  country: string;
  rating: number;
  reviews_count: number;
  image_url: string;
  images: string[];
  description: string;
  features: string[];
  hours: {
    [key: string]: string;
  };
  phone: string;
  website: string;
  entry_fee: number;
  currency: string;
  age_restriction: string;
  dress_code: string;
  smoking_areas: string[];
}

const LoungeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [lounge, setLounge] = useState<Lounge | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchLounge();
  }, [id]);

  const fetchLounge = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API call
      const mockLounge: Lounge = {
        id: id || '1',
        name: 'Green Cloud Lounge',
        type: 'social_club',
        location: '456 Cannabis Ave',
        city: 'Amsterdam',
        country: 'Netherlands',
        rating: 4.6,
        reviews_count: 89,
        image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        images: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800'
        ],
        description: 'A premium cannabis social club offering a relaxed atmosphere for cannabis enthusiasts. Features comfortable seating areas, a variety of consumption methods, and a friendly community environment.',
        features: ['Vaporizers Available', 'WiFi', 'Music System', 'Comfortable Seating', 'Air Filtration', 'Refreshments'],
        hours: {
          'Monday': '2:00 PM - 12:00 AM',
          'Tuesday': '2:00 PM - 12:00 AM',
          'Wednesday': '2:00 PM - 12:00 AM',
          'Thursday': '2:00 PM - 1:00 AM',
          'Friday': '2:00 PM - 2:00 AM',
          'Saturday': '12:00 PM - 2:00 AM',
          'Sunday': '12:00 PM - 12:00 AM'
        },
        phone: '+31 20 123 4567',
        website: 'https://greencloudlounge.nl',
        entry_fee: 15,
        currency: 'EUR',
        age_restriction: '21+',
        dress_code: 'Casual',
        smoking_areas: ['Indoor Lounge', 'Outdoor Terrace', 'Private Booths']
      };

      setLounge(mockLounge);
    } catch (error) {
      console.error('Error fetching lounge:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'social_club': return '🏛️';
      case 'cafe': return '☕';
      case 'bar': return '🍺';
      case 'lounge': return '🛋️';
      default: return '🏢';
    }
  };

  const getFeatureIcon = (feature: string) => {
    if (feature.toLowerCase().includes('wifi')) return <Wifi className="h-4 w-4" />;
    if (feature.toLowerCase().includes('music')) return <Music className="h-4 w-4" />;
    if (feature.toLowerCase().includes('seating')) return <Users className="h-4 w-4" />;
    return <Star className="h-4 w-4" />;
  };

  const getCurrentDayHours = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return lounge?.hours[today] || 'Hours not available';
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

  if (!lounge) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Lounge not found</h2>
            <Link to="/lounges">
              <Button>Back to Lounges</Button>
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
              <BreadcrumbLink href="/lounges">Lounges</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{lounge.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Link to="/lounges" className="inline-flex items-center mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Lounges
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="aspect-video mb-4">
                <img
                  src={lounge.images[selectedImage]}
                  alt={lounge.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {lounge.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${lounge.name} ${index + 1}`}
                    className={`aspect-video object-cover rounded cursor-pointer transition-opacity ${
                      selectedImage === index ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Lounge Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{lounge.name}</h1>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {lounge.location}, {lounge.city}, {lounge.country}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                    <span className="font-medium text-foreground">{lounge.rating}</span>
                    <span className="text-muted-foreground ml-1">({lounge.reviews_count} reviews)</span>
                  </div>
                </div>
                <Badge className="text-lg">
                  {getTypeIcon(lounge.type)} {lounge.type.replace('_', ' ')}
                </Badge>
              </div>

              <p className="text-muted-foreground mb-6">{lounge.description}</p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Features & Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {lounge.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      {getFeatureIcon(feature)}
                      <span className="ml-2 text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Smoking Areas */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Smoking Areas</h3>
                <div className="grid grid-cols-1 gap-2">
                  {lounge.smoking_areas.map((area, index) => (
                    <Badge key={index} variant="outline" className="w-fit">
                      🌿 {area}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Hours */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Hours</h3>
                <div className="space-y-2">
                  {Object.entries(lounge.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between">
                      <span className="font-medium text-foreground">{day}</span>
                      <span className="text-muted-foreground">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Info Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-2xl">
                  €{lounge.entry_fee}
                  <span className="text-base font-normal text-muted-foreground"> entry fee</span>
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="h-4 w-4 mr-1" />
                    Today: {getCurrentDayHours()}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Age Restriction</div>
                    <div className="text-muted-foreground">{lounge.age_restriction}</div>
                  </div>
                  
                  <div className="text-sm">
                    <div className="font-medium text-foreground">Dress Code</div>
                    <div className="text-muted-foreground">{lounge.dress_code}</div>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <a href={`tel:${lounge.phone}`} className="text-sm text-primary hover:underline">
                      {lounge.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a 
                      href={lounge.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      Visit Website
                    </a>
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  Get Directions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoungeDetail;