import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Calendar, BookOpen, Shield, Car, Search, Filter, Eye, Clock } from 'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

interface Guide {
  id: string;
  title: string;
  type: 'laws' | 'neighborhoods' | 'transportation' | 'safety';
  location: string;
  city?: string;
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
}

const Guides = () => {
  const [guides, setGuides] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('updated');

  useEffect(() => {
    fetchGuides();
  }, []);

  const fetchGuides = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual Supabase query
      const mockGuides: Guide[] = [
        {
          id: '1',
          title: 'Cannabis Laws in New York 2025: Complete Guide',
          type: 'laws',
          location: 'New York State',
          city: 'New York',
          country: 'USA',
          published_date: '2025-01-15',
          updated_date: '2025-01-15',
          reading_time: 8,
          image_url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
          description: 'Everything you need to know about New York\'s cannabis laws, possession limits, where you can consume, and legal penalties.',
          author: 'Legal Team',
          views: 15420,
          tags: ['Legal', 'New York', 'Possession', 'Consumption'],
          featured: true
        },
        {
          id: '2',
          title: 'Brooklyn\'s Cannabis Scene: Neighborhood Guide',
          type: 'neighborhoods',
          location: 'Brooklyn',
          city: 'New York',
          country: 'USA',
          published_date: '2025-01-10',
          updated_date: '2025-01-12',
          reading_time: 12,
          image_url: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800',
          description: 'Explore Brooklyn\'s cannabis-friendly neighborhoods, from Williamsburg to Park Slope, with dispensary recommendations and local tips.',
          author: 'NYC Cannabis Guide',
          views: 8934,
          tags: ['Brooklyn', 'Neighborhoods', 'Dispensaries', 'Local Tips'],
          featured: false
        },
        {
          id: '3',
          title: '420-Friendly Transportation in California',
          type: 'transportation',
          location: 'California',
          country: 'USA',
          published_date: '2025-01-08',
          updated_date: '2025-01-08',
          reading_time: 6,
          image_url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
          description: 'Guide to cannabis-friendly transportation options in California, including ride services, tour buses, and travel regulations.',
          author: 'Transport Team',
          views: 5672,
          tags: ['Transportation', 'California', 'Ride Share', 'Tours'],
          featured: false
        },
        {
          id: '4',
          title: 'Cannabis Travel Safety: International Guide',
          type: 'safety',
          location: 'International',
          country: 'Global',
          published_date: '2024-12-20',
          updated_date: '2025-01-05',
          reading_time: 15,
          image_url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
          description: 'Essential safety tips for cannabis travelers, including international laws, customs regulations, and travel insurance considerations.',
          author: 'Safety Experts',
          views: 12890,
          tags: ['Safety', 'International', 'Travel', 'Customs', 'Insurance'],
          featured: true
        },
        {
          id: '5',
          title: 'Amsterdam Cannabis Laws: Tourist Guide 2025',
          type: 'laws',
          location: 'Amsterdam',
          city: 'Amsterdam',
          country: 'Netherlands',
          published_date: '2024-12-15',
          updated_date: '2025-01-03',
          reading_time: 10,
          image_url: 'https://images.unsplash.com/photo-1459679749680-18eb25d17cdc?w=800',
          description: 'Updated guide to Amsterdam\'s cannabis laws for tourists, including coffeeshop regulations, possession limits, and what to avoid.',
          author: 'Amsterdam Insider',
          views: 22150,
          tags: ['Amsterdam', 'Laws', 'Coffeeshops', 'Tourism'],
          featured: true
        },
        {
          id: '6',
          title: 'Denver Cannabis Districts: Complete Neighborhood Guide',
          type: 'neighborhoods',
          location: 'Denver',
          city: 'Denver',
          country: 'USA',
          published_date: '2024-12-10',
          updated_date: '2024-12-28',
          reading_time: 14,
          image_url: 'https://images.unsplash.com/photo-1619856699906-09e1f58c98b1?w=800',
          description: 'Explore Denver\'s cannabis-friendly districts, from RiNo to Capitol Hill, with dispensary maps, consumption lounges, and local culture.',
          author: 'Denver Cannabis',
          views: 7823,
          tags: ['Denver', 'Districts', 'Lounges', 'Culture'],
          featured: false
        }
      ];
      setGuides(mockGuides);
    } catch (error) {
      console.error('Error fetching guides:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredGuides = guides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         guide.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = selectedType === 'all' || guide.type === selectedType;
    const matchesCountry = selectedCountry === 'all' || guide.country === selectedCountry;
    
    return matchesSearch && matchesType && matchesCountry;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'updated':
        return new Date(b.updated_date).getTime() - new Date(a.updated_date).getTime();
      case 'published':
        return new Date(b.published_date).getTime() - new Date(a.published_date).getTime();
      case 'views':
        return b.views - a.views;
      case 'title':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  const countries = [...new Set(guides.map(guide => guide.country))];
  const guideTypes = [
    { value: 'laws', label: 'Local Cannabis Laws' },
    { value: 'neighborhoods', label: 'Neighborhood Guides' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'safety', label: 'Safety & Travel Tips' }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'laws': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'neighborhoods': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'transportation': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'safety': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'laws': return Shield;
      case 'neighborhoods': return MapPin;
      case 'transportation': return Car;
      case 'safety': return Shield;
      default: return BookOpen;
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'laws': return 'Laws';
      case 'neighborhoods': return 'Neighborhoods';
      case 'transportation': return 'Transportation';
      case 'safety': return 'Safety';
      default: return type;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Guides</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Cannabis Travel Guides
          </h1>
          <p className="text-lg text-muted-foreground">
            Essential guides for cannabis travelers: laws, neighborhoods, safety tips, and more
          </p>
        </div>

        {/* Featured Guides */}
        {guides.some(guide => guide.featured) && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Featured Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {guides.filter(guide => guide.featured).slice(0, 3).map((guide) => {
                const TypeIcon = getTypeIcon(guide.type);
                return (
                  <Card key={guide.id} className="overflow-hidden hover:shadow-lg transition-shadow border-primary/20">
                    <div className="relative">
                      <img 
                        src={guide.image_url} 
                        alt={guide.title}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                        Featured
                      </Badge>
                      <Badge 
                        className={`absolute top-3 right-3 ${getTypeColor(guide.type)}`}
                      >
                        <TypeIcon className="h-3 w-3 mr-1" />
                        {formatType(guide.type)}
                      </Badge>
                    </div>
                    
                    <CardHeader>
                      <CardTitle className="text-lg line-clamp-2">{guide.title}</CardTitle>
                      
                      <div className="flex items-center text-sm text-muted-foreground space-x-4">
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {guide.views.toLocaleString()}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {guide.reading_time} min read
                        </div>
                      </div>

                      <CardDescription className="text-sm line-clamp-3">
                        {guide.description}
                      </CardDescription>

                      <div className="flex justify-between items-center">
                        <div className="text-xs text-muted-foreground">
                          Updated {formatDate(guide.updated_date)}
                        </div>
                        <Button asChild>
                          <Link to={`/guides/${guide.id}`}>
                            Read Guide
                          </Link>
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search guides, topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Guide Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {guideTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger>
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {countries.map(country => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="updated">Recently Updated</SelectItem>
                <SelectItem value="published">Recently Published</SelectItem>
                <SelectItem value="views">Most Viewed</SelectItem>
                <SelectItem value="title">Title A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* All Guides */}
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-foreground mb-4">All Guides</h2>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <div className="w-full h-48 bg-muted animate-pulse" />
                <CardHeader>
                  <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                  <div className="h-3 bg-muted rounded animate-pulse w-2/3" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : filteredGuides.length === 0 ? (
          <div className="text-center py-12">
            <Filter className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No guides found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide) => {
              const TypeIcon = getTypeIcon(guide.type);
              return (
                <Card key={guide.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img 
                      src={guide.image_url} 
                      alt={guide.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge 
                      className={`absolute top-3 left-3 ${getTypeColor(guide.type)}`}
                    >
                      <TypeIcon className="h-3 w-3 mr-1" />
                      {formatType(guide.type)}
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-2">{guide.title}</CardTitle>
                    
                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {guide.views.toLocaleString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {guide.reading_time} min read
                      </div>
                    </div>

                    <CardDescription className="text-sm line-clamp-3">
                      {guide.description}
                    </CardDescription>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {guide.tags.slice(0, 2).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-xs text-muted-foreground">
                        Updated {formatDate(guide.updated_date)}
                      </div>
                      <Button asChild>
                        <Link to={`/guides/${guide.id}`}>
                          Read Guide
                        </Link>
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Guides;