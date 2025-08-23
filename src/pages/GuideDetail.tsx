import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { MapPin, Calendar, Clock, User, ArrowLeft, Eye, Share2, BookOpen } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Guide {
  id: string;
  title: string;
  type: string;
  location: string;
  country: string;
  published_date: string;
  updated_date: string;
  reading_time: number;
  image_url: string;
  description: string;
  author: string;
  views: number;
  tags: string[];
  featured: boolean;
  content: string;
  author_bio: string;
  related_guides: string[];
  difficulty_level: string;
  season_best: string;
}

const GuideDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [guide, setGuide] = useState<Guide | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGuide();
  }, [id]);

  const fetchGuide = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API call
      const mockGuide: Guide = {
        id: id || '1',
        title: 'Ultimate Cannabis Travel Guide to Amsterdam',
        type: 'city_guide',
        location: 'Amsterdam',
        country: 'Netherlands',
        published_date: '2024-01-15',
        updated_date: '2024-01-20',
        reading_time: 12,
        image_url: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800',
        description: 'Complete guide to cannabis-friendly travel in Amsterdam, including the best coffee shops, accommodations, and cultural experiences.',
        author: 'Cannabis Travel Expert',
        views: 15420,
        tags: ['Amsterdam', 'Netherlands', 'Coffee Shops', 'Cannabis Tourism'],
        featured: true,
        content: `
          <h2>Welcome to Amsterdam's Cannabis Scene</h2>
          <p>Amsterdam has been a pioneer in cannabis tolerance and culture for decades. This comprehensive guide will help you navigate the city's unique cannabis landscape while enjoying everything this beautiful city has to offer.</p>
          
          <h3>Understanding Dutch Cannabis Laws</h3>
          <p>While cannabis is technically illegal in the Netherlands, it's tolerated under specific conditions. Coffee shops are licensed establishments where adults can purchase and consume small amounts of cannabis.</p>
          
          <h3>Best Coffee Shops to Visit</h3>
          <ul>
            <li><strong>The Bulldog:</strong> One of the most famous coffee shop chains in Amsterdam</li>
            <li><strong>Coffeeshop Amsterdam:</strong> Known for high-quality products and knowledgeable staff</li>
            <li><strong>Grey Area:</strong> Small but renowned for excellent cannabis strains</li>
            <li><strong>Barney's Coffeeshop:</strong> Multiple Cannabis Cup winners</li>
          </ul>
          
          <h3>Cannabis-Friendly Accommodations</h3>
          <p>Many hotels in Amsterdam are cannabis-friendly, but it's always best to check their policies. Some recommended options include boutique hotels in the Jordaan district and hostels near Vondelpark.</p>
          
          <h3>Cultural Experiences</h3>
          <p>Don't miss the Hash, Marihuana & Hemp Museum, which provides fascinating insights into cannabis history and culture. The city also offers cannabis-themed walking tours.</p>
          
          <h3>Practical Tips</h3>
          <ul>
            <li>Always consume responsibly and know your limits</li>
            <li>Smoking is only allowed in designated coffee shops, not in public</li>
            <li>Bring valid ID - you must be 18+ to enter coffee shops</li>
            <li>Consider trying different consumption methods like edibles or vaporizers</li>
          </ul>
          
          <h3>Getting Around</h3>
          <p>Amsterdam's excellent public transportation system and bike-friendly infrastructure make it easy to explore the city safely. Consider using trams or cycling to get around after consuming cannabis.</p>
        `,
        author_bio: 'Experienced cannabis travel writer with over 10 years of exploring cannabis-friendly destinations worldwide.',
        related_guides: ['Barcelona Cannabis Guide', 'Colorado Cannabis Tourism', 'California Cannabis Road Trip'],
        difficulty_level: 'Beginner',
        season_best: 'Year-round'
      };

      setGuide(mockGuide);
    } catch (error) {
      console.error('Error fetching guide:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'city_guide': return 'bg-primary/10 text-primary border-primary/20';
      case 'strain_guide': return 'bg-success/10 text-success border-success/20';
      case 'law_guide': return 'bg-warning/10 text-warning border-warning/20';
      case 'culture_guide': return 'bg-info/10 text-info border-info/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const shareGuide = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: guide?.title,
          text: guide?.description,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to copying URL to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
            <div className="h-64 bg-muted rounded mb-8"></div>
            <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-muted rounded w-full mb-2"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!guide) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Guide not found</h2>
            <Link to="/guides">
              <Button>Back to Guides</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/guides">Guides</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{guide.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <Link to="/guides" className="inline-flex items-center mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Guides
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-foreground mb-4">{guide.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1" />
                  {guide.author}
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(guide.published_date)}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {guide.reading_time} min read
                </div>
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {guide.views.toLocaleString()} views
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {guide.location}, {guide.country}
                </div>
              </div>

              <p className="text-lg text-muted-foreground mb-6">{guide.description}</p>
            </div>
            
            <div className="flex flex-col items-end gap-2 ml-6">
              <Badge className={`${getTypeColor(guide.type)}`}>
                {guide.type.replace('_', ' ')}
              </Badge>
              {guide.featured && (
                <Badge variant="secondary">
                  Featured Guide
                </Badge>
              )}
              <Button variant="outline" size="sm" onClick={shareGuide}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {guide.tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Hero Image */}
        <div className="aspect-video mb-8">
          <img
            src={guide.image_url}
            alt={guide.title}
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Guide Metadata */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Difficulty Level</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{guide.difficulty_level}</Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Best Time to Visit</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{guide.season_best}</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div 
            className="text-foreground"
            dangerouslySetInnerHTML={{ __html: guide.content }}
          />
        </div>

        {/* Author Bio */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2" />
              About the Author
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">{guide.author}</h4>
                <p className="text-muted-foreground">{guide.author_bio}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Guides */}
        {guide.related_guides.length > 0 && (
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center">
              <BookOpen className="h-6 w-6 mr-2" />
              Related Guides
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {guide.related_guides.map((relatedGuide, index) => (
                <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-base">{relatedGuide}</CardTitle>
                    <CardDescription>
                      Explore more cannabis travel guides
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GuideDetail;