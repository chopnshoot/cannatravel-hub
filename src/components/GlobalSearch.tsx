import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useLocation } from '@/contexts/LocationProvider';
import { sortByDistance, formatDistance } from '@/lib/geo';
import { Search, MapPin, Calendar, Building2, X } from 'lucide-react';

interface SearchResult {
  id: number;
  title: string;
  description?: string;
  type: 'destination' | 'experience' | 'dispensary';
  location?: string;
  image_url?: string;
  price?: number;
  rating?: number;
}

interface GlobalSearchProps {
  trigger?: React.ReactNode;
  placeholder?: string;
  showInline?: boolean;
}

const GlobalSearch = ({ 
  trigger, 
  placeholder = "Search destinations, experiences, dispensaries...",
  showInline = false 
}: GlobalSearchProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { getActiveLocation } = useLocation();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const searchTimer = setTimeout(() => {
      performSearch(query);
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    try {
      setLoading(true);
      const searchResults: SearchResult[] = [];

      // Search destinations
      const { data: destinations } = await supabase
        .from('destinations')
        .select('id, name, description, country, image_url')
        .or(`name.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%,country.ilike.%${searchQuery}%`)
        .limit(5);

      if (destinations) {
        searchResults.push(...destinations.map(dest => ({
          id: dest.id,
          title: dest.name,
          description: dest.description,
          type: 'destination' as const,
          location: dest.country,
          image_url: dest.image_url
        })));
      }

      // Search experiences
      const { data: experiences } = await supabase
        .from('experiences')
        .select('id, title, description, city, state, price, rating, image_url, category')
        .or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%,city.ilike.%${searchQuery}%,category.ilike.%${searchQuery}%`)
        .limit(5);

      if (experiences) {
        searchResults.push(...experiences.map(exp => ({
          id: exp.id,
          title: exp.title,
          description: exp.description,
          type: 'experience' as const,
          location: exp.city && exp.state ? `${exp.city}, ${exp.state}` : exp.city || exp.state,
          price: exp.price,
          rating: exp.rating,
          image_url: exp.image_url
        })));
      }

      // Search dispensaries (places)
      const { data: dispensaries } = await supabase
        .from('places')
        .select('id, name, address, city, state, rating')
        .eq('subtype', 'dispensary')
        .or(`name.ilike.%${searchQuery}%,address.ilike.%${searchQuery}%,city.ilike.%${searchQuery}%`)
        .limit(5);

      if (dispensaries) {
        searchResults.push(...dispensaries.map(disp => ({
          id: disp.id,
          title: disp.name,
          description: disp.address,
          type: 'dispensary' as const,
          location: disp.city && disp.state ? `${disp.city}, ${disp.state}` : disp.city || disp.state,
          rating: disp.rating
        })));
      }

      setResults(searchResults);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResultClick = (result: SearchResult) => {
    switch (result.type) {
      case 'destination':
        navigate(`/destinations/${result.id}`);
        break;
      case 'experience':
        navigate(`/experiences/${result.id}`);
        break;
      case 'dispensary':
        navigate(`/dispensaries/${result.id}`);
        break;
    }
    setIsOpen(false);
    setQuery('');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'destination':
        return <MapPin className="h-4 w-4" />;
      case 'experience':
        return <Calendar className="h-4 w-4" />;
      case 'dispensary':
        return <Building2 className="h-4 w-4" />;
      default:
        return <Search className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'destination':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'experience':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'dispensary':
        return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const SearchContent = () => (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
          autoFocus
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            onClick={() => setQuery('')}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {loading && (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto"></div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {results.map((result) => (
            <Card 
              key={`${result.type}-${result.id}`}
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => handleResultClick(result)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {result.image_url && (
                    <img
                      src={result.image_url}
                      alt={result.title}
                      className="w-12 h-12 rounded object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm truncate">{result.title}</h4>
                      <Badge className={`${getTypeColor(result.type)} text-xs`}>
                        <span className="flex items-center gap-1">
                          {getTypeIcon(result.type)}
                          {result.type}
                        </span>
                      </Badge>
                    </div>
                    {result.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                        {result.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {result.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {result.location}
                        </span>
                      )}
                      {result.price && (
                        <span>${result.price}</span>
                      )}
                      {result.rating && (
                        <span>★ {result.rating}</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {query.length >= 2 && !loading && results.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No results found for "{query}"</p>
          <p className="text-sm mt-1">Try different keywords or check your spelling</p>
        </div>
      )}
    </div>
  );

  if (showInline) {
    return <SearchContent />;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="w-full justify-start text-muted-foreground">
            <Search className="h-4 w-4 mr-2" />
            {placeholder}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <SearchContent />
      </DialogContent>
    </Dialog>
  );
};

export default GlobalSearch;