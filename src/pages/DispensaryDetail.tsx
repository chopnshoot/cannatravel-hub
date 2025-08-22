import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import DispensaryMap from '@/components/DispensaryMap';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  Phone, 
  Globe, 
  Clock, 
  Info,
  Navigation as NavigationIcon,
  CheckCircle,
  XCircle,
  Heart,
  Share2,
  Camera,
  Edit3,
  MessageCircle,
  Accessibility,
  Car,
  Wifi,
  CreditCard,
  Shield,
  Users,
  ThumbsUp,
  Search,
  ChevronDown,
  Plus
} from 'lucide-react';

interface Dispensary {
  id: number;
  name: string;
  slug: string;
  address: string;
  city: string;
  state: string;
  postal_code: string;
  rating: number;
  rating_count: number;
  website: string;
  phone: string;
  features: any;
  hours: any;
  lat: number;
  lng: number;
  subtype: string;
  created_at: string;
  updated_at: string;
}

const DispensaryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [dispensary, setDispensary] = useState<Dispensary | null>(null);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Mock data for demonstration
  const mockReviews = [
    {
      id: 1,
      author: "Mitch R.",
      location: "Mesa, AZ",
      rating: 5,
      date: "May 28, 2025",
      isFirstReview: true,
      content: "Great selection and knowledgeable staff. Competitive pricing. Very welcoming owner. Highly recommended.",
      helpful: 2,
      thanks: 2,
      love: 3,
      ohNo: 0
    },
    {
      id: 2,
      author: "Sarah K.",
      location: "Brooklyn, NY",
      rating: 5,
      date: "May 15, 2025",
      content: "Amazing quality products and the budtenders really know their stuff. Clean facility and great atmosphere.",
      helpful: 5,
      thanks: 1,
      love: 2,
      ohNo: 0
    }
  ];

  const mockAmenities = [
    { name: "Wheelchair accessible", icon: Accessibility, available: true },
    { name: "ADA-compliant main entrance", icon: Accessibility, available: true },
    { name: "Accessible parking near entrance", icon: Car, available: true },
    { name: "No steps or stairs", icon: Accessibility, available: true },
    { name: "ATM on site", icon: CreditCard, available: true },
    { name: "Security cameras", icon: Shield, available: true },
    { name: "WiFi available", icon: Wifi, available: false },
    { name: "Online ordering", icon: Globe, available: true }
  ];

  useEffect(() => {
    if (id) {
      fetchDispensaryDetail();
    }
  }, [id]);

  const fetchDispensaryDetail = async () => {
    try {
      setLoading(true);
      
      if (!id || isNaN(parseInt(id))) {
        throw new Error('Invalid dispensary ID');
      }
      
      const { data, error } = await supabase
        .from('places')
        .select('*')
        .eq('id', parseInt(id))
        .eq('subtype', 'dispensary')
        .maybeSingle();

      if (error) throw error;
      setDispensary(data);

    } catch (error) {
      console.error('Error fetching dispensary:', error);
      toast({
        title: "Error",
        description: "Failed to load dispensary details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatPhoneNumber = (phone: string) => {
    if (!phone) return null;
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6)}`;
    }
    return phone;
  };

  const formatHours = (hours: any) => {
    if (!hours || typeof hours !== 'object') {
      // Return default hours as shown in reference
      return [
        { day: 'Mon', hours: '8:00 AM - 10:00 PM' },
        { day: 'Tue', hours: '8:00 AM - 10:00 PM' },
        { day: 'Wed', hours: '8:00 AM - 10:00 PM' },
        { day: 'Thu', hours: '8:00 AM - 10:00 PM' },
        { day: 'Fri', hours: '8:00 AM - 12:00 AM (Next day)' },
        { day: 'Sat', hours: '8:00 AM - 12:00 AM (Next day)' },
        { day: 'Sun', hours: '12:00 PM - 8:00 PM' }
      ];
    }
    
    const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames = {
      monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed', thursday: 'Thu',
      friday: 'Fri', saturday: 'Sat', sunday: 'Sun'
    };

    return daysOrder.map(day => {
      const dayHours = hours[day];
      if (!dayHours) return null;
      
      return {
        day: dayNames[day as keyof typeof dayNames],
        hours: typeof dayHours === 'string' ? dayHours : 
               dayHours.open && dayHours.close ? `${dayHours.open} - ${dayHours.close}` : 'Closed'
      };
    }).filter(Boolean);
  };

  const getOverallRating = () => {
    if (dispensary?.rating) return dispensary.rating.toFixed(1);
    return '5.0';
  };

  const getRatingBreakdown = () => {
    const totalReviews = mockReviews.length;
    return {
      5: totalReviews,
      4: 0,
      3: 0,
      2: 0,
      1: 0
    };
  };

  const getCurrentStatus = () => {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Simple logic - in a real app, you'd parse the actual hours
    if (currentHour >= 8 && currentHour < 22) {
      return { status: 'Open', nextChange: '12:00 AM (Next day)', color: 'text-green-600' };
    } else if (currentHour >= 22 || currentHour < 8) {
      return { status: 'Closed', nextChange: '8:00 AM', color: 'text-red-600' };
    }
    return { status: 'Open', nextChange: '10:00 PM', color: 'text-green-600' };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!dispensary) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Dispensary Not Found</h1>
            <p className="text-muted-foreground mb-6">The dispensary you're looking for doesn't exist.</p>
            <Link to="/dispensaries">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dispensaries
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formattedHours = formatHours(dispensary.hours);
  const currentStatus = getCurrentStatus();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Hero Section */}
        <div className="relative mb-8">
          <AspectRatio ratio={21/9}>
            <div 
              className="w-full h-full bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg flex items-center justify-center bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1536924285913-7d12c7d5e6a6?w=1200)',
                backgroundBlendMode: 'overlay'
              }}
            >
              <div className="text-center text-white z-10">
                <h1 className="text-5xl font-bold mb-4">{dispensary.name}</h1>
                <div className="flex items-center justify-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="text-xl font-semibold ml-2">{getOverallRating()}</span>
                  <span className="text-lg">({mockReviews.length} review{mockReviews.length !== 1 ? 's' : ''})</span>
                </div>
                <div className="flex items-center justify-center gap-4 text-lg">
                  <Badge variant="secondary" className="bg-blue-600 text-white">
                    ✓ Claimed
                  </Badge>
                  <span>•</span>
                  <span>Cannabis Dispensaries</span>
                </div>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <span className={currentStatus.color}>{currentStatus.status}</span>
                  <span>8:00 AM - 12:00 AM (Next day)</span>
                  <Button variant="link" className="text-blue-300 hover:text-blue-200 p-0 h-auto">
                    See hours
                  </Button>
                  <span className="text-muted-foreground">• Updated 3 weeks ago</span>
                </div>
              </div>
              <div className="absolute top-4 right-4">
                <span className="bg-black/70 text-white px-3 py-1 rounded text-sm">See all 7 photos</span>
              </div>
            </div>
          </AspectRatio>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <Button variant="destructive" className="gap-2">
            <Edit3 className="h-4 w-4" />
            Write a review
          </Button>
          <Button variant="outline" className="gap-2">
            <Camera className="h-4 w-4" />
            Add photos/videos
          </Button>
          <Button variant="outline" className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button
            variant="outline" 
            className="gap-2"
            onClick={() => setIsWishlisted(!isWishlisted)}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
            Save
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Location & Hours */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Location & Hours</CardTitle>
                  <Button variant="link" className="text-primary">
                    Suggest an edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Map */}
                  <div>
                    {dispensary.lat && dispensary.lng ? (
                      <DispensaryMap
                        latitude={dispensary.lat}
                        longitude={dispensary.lng}
                        name={dispensary.name}
                        address={dispensary.address}
                      />
                    ) : (
                      <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center">
                        <span className="text-muted-foreground">Map not available</span>
                      </div>
                    )}
                    <div className="mt-4 space-y-2">
                      <p className="font-semibold">{dispensary.address}</p>
                      <p className="text-muted-foreground">{dispensary.city}, {dispensary.state} {dispensary.postal_code}</p>
                      <Button variant="outline" size="sm">
                        Get directions
                      </Button>
                    </div>
                  </div>

                  {/* Hours */}
                  <div>
                    <div className="space-y-3">
                      {formattedHours.map((dayInfo: any, index: number) => (
                        <div key={index} className="flex justify-between">
                          <span className="font-medium">{dayInfo.day}</span>
                          <span>{dayInfo.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Amenities and More */}
            <Card>
              <CardHeader>
                <CardTitle>Amenities and More</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockAmenities.slice(0, 4).map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <amenity.icon className="h-5 w-5 text-muted-foreground" />
                        <span className={amenity.available ? 'text-foreground' : 'text-muted-foreground line-through'}>
                          {amenity.name}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    {mockAmenities.length - 4} More Attributes
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* About the Business */}
            <Card>
              <CardHeader>
                <CardTitle>About the Business</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At {dispensary.name}, we provide exceptional cannabis grown with integrity and purpose. We believe in 
                  accessibility, education, and giving back to our community. We're committed to Good Plants, Good 
                  People, and a Good Life. Our shelves won't be lined with corporate cannabis, but will be a place for...
                </p>
                <Button variant="link" className="text-primary p-0 h-auto">
                  Read more
                </Button>
              </CardContent>
            </Card>

            {/* Reviews */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Reviews</CardTitle>
                  <div className="text-sm text-muted-foreground">
                    With so few reviews, your opinion of {dispensary.name} could be huge.{' '}
                    <Button variant="link" className="text-primary p-0 h-auto">
                      Start your review today.
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Overall Rating */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 text-red-500 fill-red-500" />
                      ))}
                      <span className="text-2xl font-bold">{getOverallRating()}</span>
                    </div>
                    <p className="text-muted-foreground">{mockReviews.length} reviews</p>
                  </div>

                  {/* Rating Breakdown */}
                  <div className="space-y-2">
                    {Object.entries(getRatingBreakdown()).reverse().map(([rating, count]) => (
                      <div key={rating} className="flex items-center gap-3">
                        <span className="text-sm w-10">{rating} stars</span>
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full" 
                            style={{ width: count > 0 ? '100%' : '0%' }}
                          />
                        </div>
                        <span className="text-sm text-muted-foreground w-8">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Search and Sort */}
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search reviews" className="pl-10" />
                  </div>
                  <Button variant="outline" className="gap-2">
                    Yelp Sort <ChevronDown className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="gap-2">
                    Filter by rating <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="border-b last:border-b-0 pb-6 last:pb-0">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-semibold">{review.author}</span>
                            <span className="text-muted-foreground">{review.location}</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < review.rating ? 'text-red-500 fill-red-500' : 'text-muted-foreground'}`} 
                                />
                              ))}
                            </div>
                            <span className="text-muted-foreground">{review.date}</span>
                          </div>
                          {review.isFirstReview && (
                            <Badge variant="outline" className="mb-2">First to Review</Badge>
                          )}
                          <p className="text-muted-foreground mb-4">{review.content}</p>
                          <div className="flex items-center gap-6">
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                              <ThumbsUp className="h-4 w-4" />
                              <span>Helpful {review.helpful}</span>
                            </button>
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                              <MessageCircle className="h-4 w-4" />
                              <span>Thanks {review.thanks}</span>
                            </button>
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                              <Heart className="h-4 w-4" />
                              <span>Love this {review.love}</span>
                            </button>
                            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                              <XCircle className="h-4 w-4" />
                              <span>Oh no {review.ohNo}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-center mt-6 text-sm text-muted-foreground">
                  1 of {mockReviews.length}
                </div>
              </CardContent>
            </Card>

            {/* Ask the Community */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Ask the Community</CardTitle>
                  <Button variant="outline" size="sm" className="gap-2">
                    Ask a question <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Yelp users haven't asked any questions yet about {dispensary.name}.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <h3 className="font-semibold text-lg mb-2">{dispensary.website || 'stayallgood.com'}</h3>
                    <Button variant="link" className="text-primary p-0">
                      <Globe className="h-4 w-4 mr-2" />
                      Visit Website
                    </Button>
                  </div>

                  <div className="text-center border-t pt-4">
                    <p className="font-semibold text-lg mb-2">
                      {formatPhoneNumber(dispensary.phone) || '(929) 420-0021'}
                    </p>
                    <Button variant="link" className="text-primary p-0">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now
                    </Button>
                  </div>

                  <div className="text-center border-t pt-4">
                    <Button variant="link" className="text-primary p-0">
                      <NavigationIcon className="h-4 w-4 mr-2" />
                      Get Directions
                    </Button>
                    <p className="text-sm text-muted-foreground mt-1">
                      {dispensary.address}<br />
                      {dispensary.city}, {dispensary.state} {dispensary.postal_code}
                    </p>
                  </div>

                  <div className="text-center border-t pt-4">
                    <Button variant="link" className="text-primary p-0">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message the business
                    </Button>
                  </div>

                  <div className="text-center border-t pt-4">
                    <Button variant="outline" className="gap-2">
                      <Edit3 className="h-4 w-4" />
                      Suggest an edit
                    </Button>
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

export default DispensaryDetail;