import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { ArrowLeft, MapPin, Clock, Users, Star, Calendar, DollarSign, ExternalLink } from 'lucide-react';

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
  const [loading, setLoading] = useState(true);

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
        .single();

      if (error) throw error;
      setExperience(data);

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
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/experiences">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Experiences
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
              alt={experience.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-background/90">
                {experience.category?.charAt(0).toUpperCase() + experience.category?.slice(1)}
              </Badge>
            </div>
            <div className="absolute top-4 right-4 bg-background/90 px-3 py-2 rounded">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-primary fill-primary" />
                <span className="font-medium">{experience.rating}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            {experience.city && experience.state && (
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">{experience.city}, {experience.state}</span>
              </div>
            )}
            
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {experience.title}
            </h1>
            
            {experience.description && (
              <p className="text-lg text-muted-foreground mb-6">
                {experience.description}
              </p>
            )}

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span>{formatDuration(experience.duration_minutes)}</span>
              </div>
              {experience.max_group_size && (
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span>Max {experience.max_group_size} people</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-muted-foreground" />
                <span className="font-semibold">${experience.price_from || experience.price}</span>
              </div>
              {experience.next_available && (
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span>{formatDate(experience.next_available)}</span>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              {experience.booking_url ? (
                <a href={experience.booking_url} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="gap-2">
                    <ExternalLink className="h-5 w-5" />
                    Book Experience
                  </Button>
                </a>
              ) : (
                <Button size="lg" disabled>
                  Booking Coming Soon
                </Button>
              )}
              <Link to="/experiences">
                <Button variant="outline" size="lg">
                  Browse More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Experience Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Experience Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Category</span>
                <Badge variant="outline">
                  {experience.category?.charAt(0).toUpperCase() + experience.category?.slice(1)}
                </Badge>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{formatDuration(experience.duration_minutes)}</span>
              </div>
              
              {experience.max_group_size && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Group Size</span>
                  <span>Up to {experience.max_group_size} people</span>
                </div>
              )}
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price</span>
                <span className="font-semibold">${experience.price_from || experience.price}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cannabis Friendly</span>
                <Badge variant={experience.consumption_friendly ? "default" : "secondary"}>
                  {experience.consumption_friendly ? "Yes" : "No"}
                </Badge>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rating</span>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-primary fill-primary" />
                  <span>{experience.rating}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Card */}
          {experience.city && experience.state && (
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">{experience.city}, {experience.state}</p>
                    {experience.lat && experience.lng && (
                      <p className="text-sm text-muted-foreground">
                        {experience.lat.toFixed(4)}, {experience.lng.toFixed(4)}
                      </p>
                    )}
                  </div>
                </div>
                
                {experience.next_available && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Next Available</h4>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{formatDate(experience.next_available)}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExperienceDetail;