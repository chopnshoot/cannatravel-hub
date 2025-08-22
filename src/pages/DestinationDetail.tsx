import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { 
  ArrowLeft, 
  MapPin, 
  Info, 
  Calendar, 
  Star, 
  Share2, 
  Heart, 
  Clock, 
  Users, 
  Check, 
  X, 
  ChevronRight,
  Search,
  ChevronDown,
  Play
} from 'lucide-react';

interface Destination {
  id: number;
  name: string;
  country: string;
  description: string;
  image_url: string;
  legal_status: string;
  created_at: string;
  updated_at: string;
}

interface Experience {
  id: number;
  title: string;
  description: string;
  price_from: number;
  duration_minutes: number;
  max_group_size: number;
  image_url: string;
  rating: number;
  category: string;
  city: string;
  state: string;
}

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [similarDestinations, setSimilarDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Mock data for demonstration - in a real app, this would come from the database
  const mockImages = [
    destination?.image_url || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
    'https://images.unsplash.com/photo-1534081333815-ae5019106622?w=800',
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    'https://images.unsplash.com/photo-1597149041044-0e4ebd7135ce?w=800'
  ];

  const mockReviews = [
    {
      id: 1,
      author: "Sarah M.",
      rating: 5,
      date: "Nov 2024",
      title: "Amazing destination for cannabis enthusiasts",
      content: "This destination exceeded all expectations. The legal framework makes it so easy to explore cannabis culture safely and responsibly. The local dispensaries are top-notch and the experiences available are unforgettable."
    },
    {
      id: 2,
      author: "Mike R.",
      rating: 4,
      date: "Oct 2024", 
      title: "Great experience overall",
      content: "Wonderful place to visit. The cannabis tours were educational and fun. Only minor issue was some crowded areas during peak season, but overall highly recommend!"
    },
    {
      id: 3,
      author: "Emma L.",
      rating: 5,
      date: "Oct 2024",
      title: "Perfect for first-time visitors",
      content: "As someone new to cannabis tourism, this destination was perfect. Very welcoming community and great guidance from local experts."
    }
  ];

  const mockAttractions = [
    {
      name: "Historic Cannabis District",
      description: "Explore the rich history of cannabis culture in this beautifully preserved district.",
      duration: "2-3 hours",
      type: "Cultural"
    },
    {
      name: "Premium Dispensary Row",
      description: "Visit the finest dispensaries featuring top-quality products and expert budtenders.",
      duration: "1-2 hours", 
      type: "Shopping"
    },
    {
      name: "Cannabis Gardens",
      description: "Beautiful botanical gardens featuring various cannabis strains and educational exhibits.",
      duration: "2-4 hours",
      type: "Nature"
    }
  ];

  useEffect(() => {
    if (id) {
      fetchDestinationDetail();
    }
  }, [id]);

  const fetchDestinationDetail = async () => {
    try {
      setLoading(true);
      
      if (!id || isNaN(parseInt(id))) {
        throw new Error('Invalid destination ID');
      }
      
      // Fetch destination details
      const { data: destinationData, error: destinationError } = await supabase
        .from('destinations')
        .select('*')
        .eq('id', parseInt(id))
        .single();

      if (destinationError) throw destinationError;
      setDestination(destinationData);

      // Fetch related experiences
      const { data: experiencesData, error: experiencesError } = await supabase
        .from('experiences')
        .select('*')
        .eq('destination_id', parseInt(id))
        .limit(6);

      if (experiencesError && experiencesError.code !== 'PGRST116') {
        throw experiencesError;
      }
      
      setExperiences(experiencesData || []);

      // Fetch similar destinations
      const { data: similarData, error: similarError } = await supabase
        .from('destinations')
        .select('*')
        .neq('id', parseInt(id))
        .limit(4);

      if (similarError && similarError.code !== 'PGRST116') {
        throw similarError;
      }
      
      setSimilarDestinations(similarData || []);

    } catch (error) {
      console.error('Error fetching destination:', error);
      toast({
        title: "Error",
        description: "Failed to load destination details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getLegalStatusColor = (status: string) => {
    switch (status) {
      case 'legal':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'decriminalized':
        return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20';
      case 'medical_only':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'illegal':
        return 'bg-red-500/10 text-red-600 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const formatLegalStatus = (status: string) => {
    switch (status) {
      case 'medical_only':
        return 'Medical Only';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const getRatingBreakdown = () => {
    const totalReviews = mockReviews.length;
    return {
      5: Math.floor(totalReviews * 0.7),
      4: Math.floor(totalReviews * 0.2),
      3: Math.floor(totalReviews * 0.05),
      2: Math.floor(totalReviews * 0.03),
      1: Math.floor(totalReviews * 0.02)
    };
  };

  const getOverallRating = () => {
    const total = mockReviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / mockReviews.length).toFixed(1);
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

  if (!destination) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Destination Not Found</h1>
            <p className="text-muted-foreground mb-6">The destination you're looking for doesn't exist.</p>
            <Link to="/destinations">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Destinations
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
          <Link to="/destinations" className="hover:text-foreground">Destinations</Link>
          <ChevronRight className="h-4 w-4" />
          <span>{destination.name}</span>
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">{destination.name}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
              ))}
              <span className="font-semibold">{getOverallRating()}</span>
              <span className="text-muted-foreground">({mockReviews.length} reviews)</span>
            </div>
            <Badge className={getLegalStatusColor(destination.legal_status)}>
              {formatLegalStatus(destination.legal_status)}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <MapPin className="h-4 w-4" />
            <span>{destination.country}</span>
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
                      <img src={image} alt={`${destination.name} ${index + 1}`} className="w-full h-full object-cover" />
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
                        alt={destination.name} 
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

            {/* Tabs Navigation */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="attractions">Attractions</TabsTrigger>
                <TabsTrigger value="legal">Legal Info</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="experiences">Experiences</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-6">
                <div className="space-y-6">
                  <div>
                    <p className="text-lg leading-relaxed">{destination.description}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Why Visit {destination.name}</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Experience world-class cannabis culture in a legal, safe environment</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Visit premium dispensaries with expert guidance</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Join educational tours and cultural experiences</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Connect with like-minded travelers and locals</span>
                      </li>
                    </ul>
                  </div>

                  {/* Related Experiences Preview */}
                  {experiences.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold mb-4">Featured Experiences</h3>
                      <Carousel>
                        <CarouselContent>
                          {experiences.slice(0, 3).map((experience) => (
                            <CarouselItem key={experience.id} className="md:basis-1/2 lg:basis-1/3">
                              <Link to={`/experiences/${experience.id}`}>
                                <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                                  <AspectRatio ratio={16/9}>
                                    <img
                                      src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                                      alt={experience.title}
                                      className="w-full h-full object-cover rounded-t-lg"
                                    />
                                  </AspectRatio>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 line-clamp-2">{experience.title}</h4>
                                    <div className="flex items-center justify-between text-sm">
                                      <div className="flex items-center gap-1">
                                        <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                                        <span>{experience.rating}</span>
                                      </div>
                                      <span className="font-semibold">from ${experience.price_from}</span>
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

              {/* Attractions Tab */}
              <TabsContent value="attractions" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Top Attractions</h3>
                  <div className="space-y-4">
                    {mockAttractions.map((attraction, index) => (
                      <Card key={index}>
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium">
                                  {index + 1}
                                </div>
                                <h4 className="font-semibold">{attraction.name}</h4>
                              </div>
                              <p className="text-muted-foreground mb-2">{attraction.description}</p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Clock className="h-4 w-4" />
                                  <span>{attraction.duration}</span>
                                </div>
                                <Badge variant="secondary">{attraction.type}</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Legal Info Tab */}
              <TabsContent value="legal" className="mt-6">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Cannabis Legal Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3 mb-4">
                        <Badge className={getLegalStatusColor(destination.legal_status)}>
                          {formatLegalStatus(destination.legal_status)}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {destination.legal_status === 'legal' && 
                          'Cannabis is fully legal for recreational use in this destination. You can purchase and consume cannabis products according to local regulations.'}
                        {destination.legal_status === 'decriminalized' && 
                          'Cannabis is decriminalized in this destination. Possession may be allowed in small amounts, but sales may still be restricted.'}
                        {destination.legal_status === 'medical_only' && 
                          'Only medical cannabis is legal in this destination. Recreational use is not permitted.'}
                        {destination.legal_status === 'illegal' && 
                          'Cannabis is illegal in this destination. Please respect local laws and regulations.'}
                      </p>
                      
                      <div className="space-y-3">
                        <h4 className="font-medium">Important Guidelines:</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Always consume responsibly and follow local laws</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Purchase only from licensed dispensaries</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Respect public spaces and private property</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Never drive under the influence</span>
                          </li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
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
                          <div className="text-4xl font-bold mb-2">{getOverallRating()}</div>
                          <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                            ))}
                          </div>
                          <p className="text-muted-foreground">Based on {mockReviews.length} reviews</p>
                        </div>
                        <div className="space-y-2">
                          {Object.entries(getRatingBreakdown()).reverse().map(([rating, count]) => (
                            <div key={rating} className="flex items-center gap-3">
                              <span className="text-sm w-6">{rating} ★</span>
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
                      <input 
                        type="text" 
                        placeholder="Search reviews..." 
                        className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
                      />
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
                                    className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} 
                                  />
                                ))}
                              </div>
                              <h4 className="font-medium">{review.title}</h4>
                            </div>
                            <div className="text-sm text-muted-foreground text-right">
                              <div>{review.author}</div>
                              <div>{review.date}</div>
                            </div>
                          </div>
                          <p className="text-muted-foreground">{review.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    Show More Reviews
                  </Button>
                </div>
              </TabsContent>

              {/* Experiences Tab */}
              <TabsContent value="experiences" className="mt-6">
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">All Experiences in {destination.name}</h3>
                  {experiences.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {experiences.map((experience) => (
                        <Link key={experience.id} to={`/experiences/${experience.id}`}>
                          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                            <AspectRatio ratio={16/9}>
                              <img
                                src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                                alt={experience.title}
                                className="w-full h-full object-cover rounded-t-lg"
                              />
                            </AspectRatio>
                            <CardContent className="p-6">
                              <h4 className="font-semibold mb-2 line-clamp-2">{experience.title}</h4>
                              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {experience.description || 'Amazing cannabis experience awaits you.'}
                              </p>
                              <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-4">
                                  <div className="flex items-center gap-1">
                                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    <span>{experience.rating}</span>
                                  </div>
                                  <Badge variant="secondary">{experience.category}</Badge>
                                </div>
                                <span className="font-semibold text-lg">from ${experience.price_from}</span>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Card>
                      <CardContent className="p-8 text-center">
                        <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h4 className="font-medium mb-2">No Experiences Yet</h4>
                        <p className="text-muted-foreground mb-4">
                          We're working on adding exciting cannabis experiences to this destination.
                        </p>
                        <Link to="/experiences">
                          <Button>Browse All Experiences</Button>
                        </Link>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>
            </Tabs>

            {/* Similar Destinations */}
            {similarDestinations.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xl font-semibold mb-6">Similar Destinations</h3>
                <Carousel>
                  <CarouselContent>
                    {similarDestinations.map((dest) => (
                      <CarouselItem key={dest.id} className="md:basis-1/2 lg:basis-1/3">
                        <Link to={`/destinations/${dest.id}`}>
                          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                            <AspectRatio ratio={16/9}>
                              <img
                                src={dest.image_url}
                                alt={dest.name}
                                className="w-full h-full object-cover rounded-t-lg"
                              />
                            </AspectRatio>
                            <CardContent className="p-4">
                              <h4 className="font-medium mb-2">{dest.name}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{dest.country}</p>
                              <Badge className={getLegalStatusColor(dest.legal_status)} variant="outline">
                                {formatLegalStatus(dest.legal_status)}
                              </Badge>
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

          {/* Sidebar - Action Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => setIsWishlisted(!isWishlisted)}
                      >
                        <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                        Save
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2">
                        <Share2 className="h-4 w-4" />
                        Share
                      </Button>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Explore {destination.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        Discover amazing cannabis experiences and dispensaries in this destination.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Link to={`/experiences?destination=${destination.id}`} className="block">
                        <Button className="w-full gap-2">
                          <Calendar className="h-4 w-4" />
                          Find Experiences
                        </Button>
                      </Link>
                      <Link to={`/dispensaries?destination=${destination.id}`} className="block">
                        <Button variant="outline" className="w-full gap-2">
                          <MapPin className="h-4 w-4" />
                          Find Dispensaries
                        </Button>
                      </Link>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-green-600">
                          <Check className="h-4 w-4" />
                          <span>Expert local guidance</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-600">
                          <Check className="h-4 w-4" />
                          <span>Safe & legal experiences</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-600">
                          <Check className="h-4 w-4" />
                          <span>Curated recommendations</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="mt-4">
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-4">Quick Facts</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Legal Status</span>
                      <Badge className={getLegalStatusColor(destination.legal_status)} variant="outline">
                        {formatLegalStatus(destination.legal_status)}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Average Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                        <span>{getOverallRating()}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experiences</span>
                      <span>{experiences.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;