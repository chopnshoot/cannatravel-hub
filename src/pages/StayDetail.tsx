import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { MapPin, Star, Wifi, Car, Coffee, Utensils, ArrowLeft, Users, Bath, Bed } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Stay {
  id: string;
  name: string;
  type: string;
  location: string;
  city: string;
  country: string;
  rating: number;
  reviews_count: number;
  price_per_night: number;
  currency: string;
  image_url: string;
  images: string[];
  description: string;
  amenities: string[];
  cannabis_friendly_features: string[];
  max_guests: number;
  bedrooms: number;
  bathrooms: number;
  check_in: string;
  check_out: string;
  host_name: string;
  cancellation_policy: string;
}

const StayDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [stay, setStay] = useState<Stay | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchStay();
  }, [id]);

  const fetchStay = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API call
      const mockStay: Stay = {
        id: id || '1',
        name: 'Cannabis-Friendly Mountain Retreat',
        type: 'cabin',
        location: '123 Mountain View Drive',
        city: 'Denver',
        country: 'USA',
        rating: 4.8,
        reviews_count: 142,
        price_per_night: 189,
        currency: 'USD',
        image_url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
        images: [
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
        ],
        description: 'Experience the perfect cannabis-friendly getaway in this stunning mountain retreat. Located in the heart of Colorado, this cabin offers breathtaking views and complete privacy for your cannabis consumption needs.',
        amenities: ['WiFi', 'Kitchen', 'Parking', 'Air Conditioning', 'Heating', 'Washing Machine'],
        cannabis_friendly_features: ['Designated Smoking Areas', 'Vaporizer Friendly', 'Cannabis Storage', 'Odor Control'],
        max_guests: 6,
        bedrooms: 3,
        bathrooms: 2,
        check_in: '3:00 PM',
        check_out: '11:00 AM',
        host_name: 'Sarah M.',
        cancellation_policy: 'Free cancellation up to 48 hours before check-in'
      };

      setStay(mockStay);
    } catch (error) {
      console.error('Error fetching stay:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'hotel': return '🏨';
      case 'cabin': return '🏡';
      case 'apartment': return '🏠';
      case 'villa': return '🏘️';
      default: return '🏢';
    }
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return <Wifi className="h-4 w-4" />;
      case 'parking': return <Car className="h-4 w-4" />;
      case 'kitchen': return <Utensils className="h-4 w-4" />;
      default: return <Coffee className="h-4 w-4" />;
    }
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

  if (!stay) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Stay not found</h2>
            <Link to="/stays">
              <Button>Back to Stays</Button>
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
              <BreadcrumbLink href="/stays">Stays</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{stay.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Link to="/stays" className="inline-flex items-center mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Stays
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="aspect-video mb-4">
                <img
                  src={stay.images[selectedImage]}
                  alt={stay.name}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {stay.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${stay.name} ${index + 1}`}
                    className={`aspect-video object-cover rounded cursor-pointer transition-opacity ${
                      selectedImage === index ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Stay Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{stay.name}</h1>
                  <div className="flex items-center text-muted-foreground mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {stay.location}, {stay.city}, {stay.country}
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                    <span className="font-medium text-foreground">{stay.rating}</span>
                    <span className="text-muted-foreground ml-1">({stay.reviews_count} reviews)</span>
                  </div>
                </div>
                <Badge className="text-lg">
                  {getTypeIcon(stay.type)} {stay.type}
                </Badge>
              </div>

              <p className="text-muted-foreground mb-6">{stay.description}</p>

              {/* Property Details */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-muted-foreground" />
                  <span className="text-foreground">{stay.max_guests} guests</span>
                </div>
                <div className="flex items-center">
                  <Bed className="h-5 w-5 mr-2 text-muted-foreground" />
                  <span className="text-foreground">{stay.bedrooms} bedrooms</span>
                </div>
                <div className="flex items-center">
                  <Bath className="h-5 w-5 mr-2 text-muted-foreground" />
                  <span className="text-foreground">{stay.bathrooms} bathrooms</span>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {stay.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      {getAmenityIcon(amenity)}
                      <span className="ml-2 text-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cannabis Features */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">Cannabis-Friendly Features</h3>
                <div className="grid grid-cols-1 gap-2">
                  {stay.cannabis_friendly_features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <Badge variant="outline" className="text-sm">
                        🌿 {feature}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle className="text-2xl">
                  ${stay.price_per_night}
                  <span className="text-base font-normal text-muted-foreground"> / night</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-medium text-foreground">Check-in</div>
                    <div className="text-muted-foreground">{stay.check_in}</div>
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Check-out</div>
                    <div className="text-muted-foreground">{stay.check_out}</div>
                  </div>
                </div>

                <Button className="w-full" size="lg">
                  Book Now
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  You won't be charged yet
                </div>

                <div className="border-t pt-4">
                  <div className="text-sm">
                    <div className="font-medium text-foreground mb-1">Hosted by {stay.host_name}</div>
                    <div className="text-muted-foreground">{stay.cancellation_policy}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StayDetail;