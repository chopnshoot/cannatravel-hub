import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Navigation from '@/components/Navigation';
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
  XCircle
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
        .single();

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
    // Basic phone formatting - you might want to use a library for more robust formatting
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `(${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6)}`;
    }
    return phone;
  };

  const formatHours = (hours: any) => {
    if (!hours || typeof hours !== 'object') return null;
    
    const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames = {
      monday: 'Monday',
      tuesday: 'Tuesday', 
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday'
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

  const renderFeatures = (features: any) => {
    if (!features || typeof features !== 'object') return null;
    
    const featuresList = Array.isArray(features) ? features : Object.keys(features).filter(key => features[key]);
    
    return featuresList.map((feature: string, index: number) => (
      <div key={index} className="flex items-center gap-2">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <span className="text-sm">{feature.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
      </div>
    ));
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
  const features = renderFeatures(dispensary.features);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link to="/dispensaries">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dispensaries
            </Button>
          </Link>
        </div>

        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {dispensary.name}
              </h1>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{dispensary.city}, {dispensary.state}</span>
                </div>
                {dispensary.rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-primary fill-primary" />
                    <span>{dispensary.rating}</span>
                    {dispensary.rating_count > 0 && (
                      <span className="text-sm">({dispensary.rating_count} reviews)</span>
                    )}
                  </div>
                )}
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {dispensary.subtype.charAt(0).toUpperCase() + dispensary.subtype.slice(1)}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1" />
                  <div>
                    <p className="font-medium">{dispensary.address}</p>
                    <p className="text-muted-foreground">
                      {dispensary.city}, {dispensary.state} {dispensary.postal_code}
                    </p>
                  </div>
                </div>

                {dispensary.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <a 
                      href={`tel:${dispensary.phone}`}
                      className="hover:text-primary transition-colors"
                    >
                      {formatPhoneNumber(dispensary.phone)}
                    </a>
                  </div>
                )}

                {dispensary.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <a 
                      href={dispensary.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Visit Website
                    </a>
                  </div>
                )}

                {dispensary.lat && dispensary.lng && (
                  <div className="flex items-center gap-3">
                    <NavigationIcon className="h-5 w-5 text-primary" />
                    <a 
                      href={`https://maps.google.com/?q=${dispensary.lat},${dispensary.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Get Directions
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Features */}
            {features && features.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Features & Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {features}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hours */}
            {formattedHours && formattedHours.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {formattedHours.map((dayInfo: any, index: number) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-muted-foreground">{dayInfo.day}</span>
                        <span className="font-medium">{dayInfo.hours}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dispensary.phone && (
                  <Button className="w-full" variant="outline">
                    <Phone className="h-4 w-4 mr-2" />
                    <a href={`tel:${dispensary.phone}`}>Call Now</a>
                  </Button>
                )}
                
                {dispensary.website && (
                  <Button className="w-full" variant="outline">
                    <Globe className="h-4 w-4 mr-2" />
                    <a href={dispensary.website} target="_blank" rel="noopener noreferrer">
                      Visit Website
                    </a>
                  </Button>
                )}
                
                {dispensary.lat && dispensary.lng && (
                  <Button className="w-full">
                    <NavigationIcon className="h-4 w-4 mr-2" />
                    <a 
                      href={`https://maps.google.com/?q=${dispensary.lat},${dispensary.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get Directions
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Rating */}
            {dispensary.rating > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Rating</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Star className="h-6 w-6 text-primary fill-primary" />
                    <span className="text-2xl font-bold">{dispensary.rating}</span>
                  </div>
                  {dispensary.rating_count > 0 && (
                    <p className="text-sm text-muted-foreground">
                      Based on {dispensary.rating_count} review{dispensary.rating_count !== 1 ? 's' : ''}
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DispensaryDetail;