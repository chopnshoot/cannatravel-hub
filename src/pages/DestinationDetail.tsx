import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
import { ArrowLeft, MapPin, Info, Calendar, Star } from 'lucide-react';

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
  const [loading, setLoading] = useState(true);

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

      // Fetch related experiences (if any are linked to destinations)
      const { data: experiencesData, error: experiencesError } = await supabase
        .from('experiences')
        .select('*')
        .eq('destination_id', parseInt(id));

      if (experiencesError && experiencesError.code !== 'PGRST116') {
        throw experiencesError;
      }
      
      setExperiences(experiencesData || []);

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
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/destinations">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Destinations
            </Button>
          </Link>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src={destination.image_url}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4">
              <Badge className={getLegalStatusColor(destination.legal_status)}>
                {formatLegalStatus(destination.legal_status)}
              </Badge>
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <span className="text-muted-foreground">{destination.country}</span>
            </div>
            
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {destination.name}
            </h1>
            
            <p className="text-lg text-muted-foreground mb-6">
              {destination.description}
            </p>

            <div className="flex gap-4">
              <Link to="/experiences">
                <Button size="lg">
                  <Calendar className="h-5 w-5 mr-2" />
                  Find Experiences
                </Button>
              </Link>
              <Link to="/dispensaries">
                <Button variant="outline" size="lg">
                  <MapPin className="h-5 w-5 mr-2" />
                  Find Dispensaries
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Legal Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="h-5 w-5" />
              Legal Status Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 mb-4">
              <Badge className={getLegalStatusColor(destination.legal_status)}>
                {formatLegalStatus(destination.legal_status)}
              </Badge>
            </div>
            <p className="text-muted-foreground">
              {destination.legal_status === 'legal' && 
                'Cannabis is fully legal for recreational use in this destination. You can purchase and consume cannabis products according to local regulations.'}
              {destination.legal_status === 'decriminalized' && 
                'Cannabis is decriminalized in this destination. Possession may be allowed in small amounts, but sales may still be restricted.'}
              {destination.legal_status === 'medical_only' && 
                'Only medical cannabis is legal in this destination. Recreational use is not permitted.'}
              {destination.legal_status === 'illegal' && 
                'Cannabis is illegal in this destination. Please respect local laws and regulations.'}
            </p>
          </CardContent>
        </Card>

        {/* Related Experiences */}
        {experiences.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Experiences in {destination.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experiences.map((experience) => (
                <Link key={experience.id} to={`/experiences/${experience.id}`}>
                  <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={experience.image_url || 'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800'}
                        alt={experience.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-background/90 px-2 py-1 rounded">
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-primary fill-primary" />
                          <span className="text-xs font-medium">{experience.rating}</span>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2 line-clamp-1">{experience.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {experience.description || 'Amazing cannabis experience awaits you.'}
                      </p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{experience.category}</Badge>
                        <span className="font-bold text-primary">${experience.price_from}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DestinationDetail;