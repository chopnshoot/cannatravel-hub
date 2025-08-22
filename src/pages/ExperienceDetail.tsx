import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  Calendar, 
  DollarSign, 
  ExternalLink,
  Share2,
  Heart,
  Play,
  ChevronRight,
  Search,
  ChevronDown,
  Check,
  Info,
  Shield,
  MessageCircle,
  ThumbsUp,
  XCircle,
  CreditCard,
  Wifi,
  Car
} from 'lucide-react';

interface Experience {
  id: number;
  title: string;
  description: string;
  category: string;
  provider_place_id: number;
  city: string;
  state: string;
  lat: number;
  lng: number;
  duration_minutes: number;
  schedule: any;
  next_available: string;
  price_type: string;
  price_from: number;
  booking_url: string;
  consumption_friendly: boolean;
  created_at: string;
  updated_at: string;
  destination_id: number;
  price: number;
  max_group_size: number;
  image_url: string;
  rating: number;
}

const ExperienceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [similarExperiences, setSimilarExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [travelers, setTravelers] = useState('2');

  // Mock data for demonstration - in a real app, this would come from the database
  const mockImages = [
    experience?.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    'https://images.unsplash.com/photo-1544966503-7cc531c3a52c?w=800',
    'https://images.unsplash.com/photo-1445851623945-5938ed75e8f9?w=800'
  ];

  const mockReviews = [
    {
      id: 1,
      author: "Alex M.",
      rating: 5,
      date: "Dec 2024",
      title: "Incredible Cannabis Tour Experience",
      content: "This cannabis tour was absolutely amazing! Our guide was incredibly knowledgeable about the local cannabis culture and history. The dispensary visits were educational and the product quality was top-notch. Perfect for both beginners and experienced enthusiasts."
    },
    {
      id: 2,
      author: "Maria S.",
      rating: 5,
      date: "Nov 2024", 
      title: "Perfect introduction to cannabis tourism",
      content: "As someone new to cannabis, this experience was perfect. The guide made sure everyone felt comfortable and explained everything clearly. Great way to learn about the industry in a safe, legal environment."
    },
    {
      id: 3,
      author: "David K.",
      rating: 4,
      date: "Nov 2024",
      title: "Great tour with amazing insights",
      content: "Really enjoyed the behind-the-scenes look at cannabis cultivation and processing. The group was small which made it very personalized. Would definitely recommend to anyone interested in cannabis culture."
    }
  ];

  const mockItinerary = [
    {
      time: "9:00 AM",
      title: "Meet your expert guide",
      description: "Begin your cannabis journey with a welcome briefing and safety overview from your knowledgeable local guide."
    },
    {
      time: "9:30 AM", 
      title: "Premium dispensary visit",
      description: "Tour a state-of-the-art dispensary and learn about different cannabis products, strains, and consumption methods."
    },
    {
      time: "11:00 AM",
      title: "Cannabis cultivation facility",
      description: "Get an exclusive behind-the-scenes look at how cannabis is grown, processed, and prepared for market."
    },
    {
      time: "12:30 PM",
      title: "Consumption lounge experience",
      description: "Relax in a comfortable, legal consumption space and try premium products (optional)."
    },
    {
      time: "2:00 PM",
      title: "Cannabis history & culture",
      description: "Learn about the history of cannabis legalization and its cultural impact on the local community."
    }
  ];

  const mockIncluded = [
    "Professional English-speaking cannabis guide",
    "Transportation between locations",
    "Dispensary tours with product education",
    "Small group experience (max 8 people)",
    "Educational materials and resources"
  ];

  const mockNotIncluded = [
    "Cannabis products for purchase",
    "Food and beverages",
    "Hotel pickup and drop-off",
    "Gratuities",
    "Personal expenses"
  ];

  useEffect(() => {
    if (id) {
      fetchExperienceDetail();
    }
  }, [id]);

  const fetchExperienceDetail = async () => {
    try {
      setLoading(true);
      
      if (!id || isNaN(parseInt(id))) {
        throw new Error('Invalid experience ID');
      }
      
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .eq('id', parseInt(id))
        .maybeSingle();

      if (error) throw error;
      setExperience(data);

      // Fetch similar experiences
      if (data) {
        const { data: similarData, error: similarError } = await supabase
          .from('experiences')
          .select('*')
          .neq('id', parseInt(id))
          .eq('category', data.category)
          .limit(4);

        if (similarError && similarError.code !== 'PGRST116') {
          throw similarError;
        }
        
        setSimilarExperiences(similarData || []);
      }

    } catch (error) {
      console.error('Error fetching experience:', error);
      toast({
        title: "Error",
        description: "Failed to load experience details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (minutes: number) => {
    if (!minutes) return '5 hours';
    if (minutes < 60) {
      return `${minutes} minutes`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours} hours ${remainingMinutes} minutes` : `${hours} hours`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getRatingBreakdown = () => {
    const totalReviews = mockReviews.length;
    return {
      5: Math.floor(totalReviews * 0.8),
      4: Math.floor(totalReviews * 0.15),
      3: Math.floor(totalReviews * 0.03),
      2: Math.floor(totalReviews * 0.01),
      1: Math.floor(totalReviews * 0.01)
    };
  };

  const getOverallRating = () => {
    if (experience?.rating) return experience.rating.toFixed(1);
    return '4.8';
  };

  const formatPrice = (price: number | null | undefined) => {
    if (!price) return '$99.23';
    return `$${price.toFixed(2)}`;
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

  if (!experience) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Experience Not Found</h1>
            <p className="text-muted-foreground mb-6">The experience you're looking for doesn't exist.</p>
            <Link to="/experiences">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Experiences
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/experiences" className="hover:text-foreground">Experiences</Link>
          <ChevronRight className="h-4 w-4" />
          <span>{experience.title}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{experience.title}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-rating fill-rating" />
              ))}
                           <span className="font-semibold text-foreground">{getOverallRating()}</span>
                           <span className="text-muted-foreground">({mockReviews.length} reviews)</span>
            </div>
            <Badge variant="secondary">
              {experience.category?.charAt(0).toUpperCase() + experience.category?.slice(1)}
            </Badge>
            <div className="text-sm text-special font-medium">
              🔥 Special Offer
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <MapPin className="h-4 w-4" />
            <span className="text-foreground">{experience.city}, {experience.state}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <div className="flex gap-4">
                {/* Thumbnail Gallery */}
                <div className="hidden md:flex flex-col gap-2 w-24">
                  {mockImages.slice(0, 5).map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`relative h-16 w-full rounded overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index ? 'border-primary' : 'border-transparent'
                      }`}
                    >
                      <img src={image} alt={`${experience.title} ${index + 1}`} className="w-full h-full object-cover" />
                      {index === 4 && mockImages.length > 5 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white text-xs font-medium">
                          +{mockImages.length - 5}
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Main Image */}
                <div className="flex-1">
                  <AspectRatio ratio={16/9}>
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <img 
                        src={mockImages[selectedImageIndex]} 
                        alt={experience.title} 
                        className="w-full h-full object-cover"
                      />
                      <button className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
                        <Play className="h-12 w-12 text-white" />
                      </button>
                    </div>
                  </AspectRatio>
                </div>
              </div>
            </div>

            {/* Tab Indicators */}
            <div className="mb-6">
              <div className="flex items-center gap-6 text-sm">
                 <div className="flex items-center gap-2">
                   <Clock className="h-4 w-4 text-muted-foreground" />
                   <span className="text-foreground">{formatDuration(experience.duration_minutes)}</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <Users className="h-4 w-4 text-muted-foreground" />
                   <span className="text-foreground">Small group</span>
                 </div>
                <Badge variant="outline" className="text-success border-success">
                  Free cancellation
                </Badge>
                <Badge variant="outline" className="text-info border-info">
                  Reserve now & pay later
                </Badge>
              </div>
            </div>

            {/* Tabs Navigation */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="included">What's Included</TabsTrigger>
                <TabsTrigger value="meeting">Meeting Point</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="additional">Additional Info</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-6">
                <div className="space-y-6">
                  <div>
                    <p className="text-lg leading-relaxed mb-4 text-foreground">
                      {experience.description || "Discover the world of cannabis through this immersive, educational experience. Join our expert guides as we take you on a journey through the legal cannabis industry, from cultivation to consumption."}
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      This comprehensive tour offers a unique opportunity to learn about cannabis culture, history, and modern industry practices in a safe, legal, and educational environment. Perfect for both cannabis enthusiasts and curious beginners looking to understand this rapidly evolving industry.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4 text-foreground">Why Travelers Choose This Experience</h3>
                    <ul className="space-y-2">
                       <li className="flex items-start gap-2">
                         <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                         <span className="text-foreground">Expert local guide with deep industry knowledge</span>
                       </li>
                       <li className="flex items-start gap-2">
                         <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                         <span className="text-foreground">Visit premium dispensaries and cultivation facilities</span>
                       </li>
                       <li className="flex items-start gap-2">
                         <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                         <span className="text-foreground">Learn about cannabis history and legalization process</span>
                       </li>
                       <li className="flex items-start gap-2">
                         <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                         <span className="text-foreground">Small group experience for personalized attention</span>
                       </li>
                       <li className="flex items-start gap-2">
                         <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                         <span className="text-foreground">Safe, legal, and educational environment</span>
                       </li>
                    </ul>
                  </div>

                  {/* Featured Experiences Preview */}
                  {similarExperiences.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Similar Experiences</h3>
                      <Carousel>
                        <CarouselContent>
                          {similarExperiences.slice(0, 3).map((exp) => (
                            <CarouselItem key={exp.id} className="md:basis-1/2 lg:basis-1/3">
                              <Link to={`/experiences/${exp.id}`}>
                                <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                                  <AspectRatio ratio={16/9}>
                                    <img
                                      src={exp.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                                      alt={exp.title}
                                      className="w-full h-full object-cover rounded-t-lg"
                                    />
                                  </AspectRatio>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 line-clamp-2">{exp.title}</h4>
                                    <div className="flex items-center justify-between text-sm">
                                      <div className="flex items-center gap-1">
                                        <Star className="h-3 w-3 text-rating fill-rating" />
                                        <span>{exp.rating}</span>
                                      </div>
                                      <span className="font-semibold">from {formatPrice(exp.price_from)}</span>
                                    </div>
                                  </CardContent>
                                </Card>
                              </Link>
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious />
                        <CarouselNext />
                      </Carousel>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* What's Included Tab */}
              <TabsContent value="included" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-success">✓ What's Included</h3>
                    <ul className="space-y-3">
                       {mockIncluded.map((item, index) => (
                         <li key={index} className="flex items-start gap-2">
                           <Check className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                           <span className="text-foreground">{item}</span>
                         </li>
                       ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4 text-destructive">✗ What's Not Included</h3>
                    <ul className="space-y-3">
                       {mockNotIncluded.map((item, index) => (
                         <li key={index} className="flex items-start gap-2">
                           <XCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                           <span className="text-foreground">{item}</span>
                         </li>
                       ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>

              {/* Meeting Point Tab */}
              <TabsContent value="meeting" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-success mb-2">📍 Meeting point</h4>
                          <p className="mb-2 text-foreground">Central Downtown Cannabis District</p>
                          <p className="text-muted-foreground text-sm mb-4">
                            Meet at the main entrance of the Cannabis Information Center, located at the heart of the legal district.
                          </p>
                          <Button variant="link" className="text-primary p-0 h-auto">
                            📍 Open in Google Maps
                          </Button>
                        </div>
                        <div>
                          <h4 className="font-semibold text-info mb-2">🏁 End point</h4>
                          <p className="text-muted-foreground">This activity ends back at the meeting point.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="bg-info/10 p-4 rounded-lg border border-info/20">
                    <h4 className="font-medium mb-2 text-info">⏰ Start time: 9:00 AM</h4>
                    <p className="text-sm text-muted-foreground">
                      Check-in: 8:45 AM - Your guide will be holding a CANNABIS TOURS sign, right by the information center entrance.
                    </p>
                  </div>
                </div>
              </TabsContent>

              {/* Itinerary Tab */}
              <TabsContent value="itinerary" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold text-foreground">Your Cannabis Experience Itinerary</h3>
                  <p className="text-muted-foreground">
                    Embark on an educational journey through the world of legal cannabis, guided by industry experts who will share their knowledge and passion for this fascinating plant.
                  </p>
                  
                  <div className="space-y-6">
                    {mockItinerary.map((stop, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          {index < mockItinerary.length - 1 && (
                            <div className="w-px h-16 bg-border mt-2" />
                          )}
                        </div>
                         <div className="flex-1 pb-8">
                           <div className="flex items-center gap-3 mb-2">
                             <h4 className="font-semibold text-foreground">{stop.title}</h4>
                             <Badge variant="outline" className="text-xs">{stop.time}</Badge>
                           </div>
                           <p className="text-muted-foreground">{stop.description}</p>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Additional Info Tab */}
              <TabsContent value="additional" className="mt-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <h4 className="font-semibold mb-3 text-foreground">Important Information</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Must be 21+ with valid ID</li>
                        <li>• Confirmation received at time of booking</li>
                        <li>• Not wheelchair accessible</li>
                        <li>• Near public transportation</li>
                        <li>• Not recommended for pregnant travelers</li>
                        <li>• Most travelers can participate</li>
                        <li>• This experience requires good weather</li>
                      </ul>
                    </div>
                     <div>
                       <h4 className="font-semibold mb-3 text-foreground">Cancellation Policy</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-success">
                            <Check className="h-4 w-4" />
                            <span>Free cancellation up to 24 hours before the experience starts (local time)</span>
                          </div>
                          <div className="flex items-center gap-2 text-success">
                            <Check className="h-4 w-4" />
                            <span>Reserve Now and Pay Later - Secure your spot while staying flexible</span>
                          </div>
                        </div>
                    </div>
                  </div>

                  <div className="bg-warning/10 border border-warning/20 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-warning">⚠️ Health & Safety</h4>
                    <p className="text-sm text-muted-foreground">
                      We operate in all weather conditions, please dress appropriately. If the venue is closed for maintenance, an alternative location will be visited instead.
                    </p>
                  </div>
                </div>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {/* Rating Overview */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="text-center md:text-left">
                          <div className="text-4xl font-bold mb-2 text-foreground">{getOverallRating()}</div>
                          <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-5 w-5 text-rating fill-rating" />
                            ))}
                          </div>
                           <p className="text-muted-foreground">Based on {mockReviews.length} reviews</p>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(getRatingBreakdown()).reverse().map(([rating, count]) => (
                            <div key={rating} className="flex items-center gap-3">
                              <span className="text-sm w-6 text-foreground">{rating} ★</span>
                              <div className="flex-1 bg-muted rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full" 
                                  style={{ width: `${(count / mockReviews.length) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm text-muted-foreground w-8">{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Search and Sort */}
                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="Search reviews..." className="pl-10" />
                    </div>
                    <Button variant="outline" className="gap-2">
                      Most Recent <ChevronDown className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Reviews List */}
                  <div className="space-y-4">
                    {mockReviews.map((review) => (
                      <Card key={review.id}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center gap-1 mb-1">
                                {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < review.rating ? 'text-rating fill-rating' : 'text-muted-foreground'}`} 
                                />
                                ))}
                              </div>
                              <h4 className="font-medium text-foreground">{review.title}</h4>
                            </div>
                             <div className="text-sm text-muted-foreground text-right">
                               <div className="text-foreground">{review.author}</div>
                               <div>{review.date}</div>
                             </div>
                          </div>
                          <p className="text-muted-foreground">{review.content}</p>
                          <div className="mt-4 flex items-center gap-4">
                             <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm">
                               <ThumbsUp className="h-4 w-4" />
                               <span className="text-foreground">Helpful</span>
                             </button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    Show More Reviews
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Special Offer Banner */}
                    <div className="bg-special/10 border border-special/20 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-special text-sm font-medium mb-1">
                        <span>🔥 Ends August 24</span>
                      </div>
                       <div className="text-lg font-bold">
                         <span className="text-special">-20%</span>
                         <span className="ml-2 text-foreground">{formatPrice(experience.price_from || experience.price)}</span>
                         <span className="text-sm text-muted-foreground"> per person</span>
                       </div>
                       <div className="text-sm text-muted-foreground">
                         Was $124.04
                       </div>
                    </div>

                    {/* Date & Travelers Selection - Hidden until native booking is implemented
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-2 block text-foreground">Date</label>
                        <Input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block text-foreground">Travelers</label>
                        <Input
                          type="number"
                          value={travelers}
                          onChange={(e) => setTravelers(e.target.value)}
                          min="1"
                          max={experience.max_group_size || 8}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block text-foreground">Start time</label>
                        <div className="flex items-center gap-2">
                          <span className="text-foreground">9:00 AM</span>
                          <Info className="h-4 w-4 text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                     */}

                    {/* Book on Vendor Site Button */}
                    {experience.booking_url ? (
                      <Button 
                        className="w-full bg-success hover:bg-success/90 text-white"
                        onClick={() => {
                          const urlWithUTM = `${experience.booking_url}?utm_source=cannatrips&utm_medium=referral&utm_campaign=experience_detail`;
                          window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
                        }}
                      >
                        Book on Vendor Site
                      </Button>
                    ) : (
                      <Button 
                        className="w-full" 
                        disabled 
                        title="Booking link unavailable"
                      >
                        Booking Unavailable
                      </Button>
                    )}

                    {/* Partner Site Notice */}
                    <div className="text-center text-sm text-muted-foreground">
                      You'll complete your booking on our partner's site
                    </div>

                    {/* Benefits */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-success">
                        <Check className="h-4 w-4" />
                        <span>Free cancellation up to 24 hours before the experience starts (local time)</span>
                      </div>
                      <div className="flex items-center gap-2 text-success">
                        <Check className="h-4 w-4" />
                        <span>Reserve Now and Pay Later - Secure your spot while staying flexible</span>
                      </div>
                    </div>

                    {/* Book Ahead Notice */}
                    <div className="bg-info/10 border border-info/20 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-info text-sm font-medium mb-1">
                        <Calendar className="h-4 w-4" />
                        <span>Book ahead!</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        On average, this is booked 50 days in advance.
                      </p>
                    </div>

                    {/* Share and Save */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => setIsWishlisted(!isWishlisted)}
                      >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-destructive text-destructive' : ''}`} />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Bottom Section - Compare Similar Experiences */}
        {similarExperiences.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Compare Similar Experiences</h3>
            <Carousel>
              <CarouselContent>
                {similarExperiences.map((exp) => (
                  <CarouselItem key={exp.id} className="md:basis-1/2 lg:basis-1/3">
                    <Link to={`/experiences/${exp.id}`}>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                        <div className="relative">
                          <AspectRatio ratio={16/9}>
                            <img
                              src={exp.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                              alt={exp.title}
                              className="w-full h-full object-cover rounded-t-lg"
                            />
                          </AspectRatio>
                          <div className="absolute top-3 left-3">
                            <Badge className="bg-special text-special-foreground">Special Offer</Badge>
                          </div>
                          <button className="absolute top-3 right-3">
                            <Heart className="h-5 w-5 text-white hover:fill-destructive hover:text-destructive" />
                          </button>
                        </div>
                        <CardContent className="p-4">
                          <div className="mb-2">
                            <div className="flex items-center gap-1 mb-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 text-rating fill-rating" />
                              ))}
                              <span className="text-sm font-medium">{exp.rating}</span>
                              <span className="text-xs text-muted-foreground">(150)</span>
                            </div>
                            <h4 className="font-medium line-clamp-2">{exp.title}</h4>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{formatDuration(exp.duration_minutes)}</span>
                            </div>
                            <Badge variant="outline" className="text-xs">Free Cancellation</Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold">from {formatPrice(exp.price_from)}</div>
                            <div className="text-xs text-muted-foreground">Price varies by group size</div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        )}

        {/* Fixed Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 lg:hidden">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div>
              <div className="text-lg font-bold">{formatPrice(experience.price_from || experience.price)} per person</div>
              <div className="text-sm text-muted-foreground">Lowest Price Guarantee</div>
            </div>
            {experience.booking_url ? (
              <Button 
                className="bg-success hover:bg-success/90"
                onClick={() => {
                  const urlWithUTM = `${experience.booking_url}?utm_source=cannatrips&utm_medium=referral&utm_campaign=experience_detail`;
                  window.open(urlWithUTM, '_blank', 'noopener,noreferrer');
                }}
              >
                Book on Vendor Site
              </Button>
            ) : (
              <Button disabled title="Booking link unavailable">
                Booking Unavailable
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceDetail;