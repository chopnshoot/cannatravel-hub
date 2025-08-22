import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { Filter, X, MapPin, DollarSign, Star, Calendar } from 'lucide-react';

export interface FilterOptions {
  priceRange: [number, number];
  location: string;
  category: string;
  rating: number;
  features: string[];
  sortBy: string;
  dateRange?: {
    start: string;
    end: string;
  };
}

interface AdvancedFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
  categories?: string[];
  locations?: string[];
  features?: string[];
  maxPrice?: number;
  showDateFilter?: boolean;
  type: 'destinations' | 'experiences' | 'dispensaries';
}

const AdvancedFilters = ({
  filters,
  onFiltersChange,
  onClearFilters,
  categories = [],
  locations = [],
  features = [],
  maxPrice = 1000,
  showDateFilter = false,
  type
}: AdvancedFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const updateFilter = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleFeature = (feature: string) => {
    const newFeatures = filters.features.includes(feature)
      ? filters.features.filter(f => f !== feature)
      : [...filters.features, feature];
    updateFilter('features', newFeatures);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters.location) count++;
    if (filters.category) count++;
    if (filters.rating > 0) count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice) count++;
    if (filters.features.length > 0) count++;
    if (filters.dateRange?.start || filters.dateRange?.end) count++;
    return count;
  };

  const getSortOptions = () => {
    const baseOptions = [
      { value: 'relevance', label: 'Most Relevant' },
      { value: 'rating', label: 'Highest Rated' },
      { value: 'price_low', label: 'Price: Low to High' },
      { value: 'price_high', label: 'Price: High to Low' },
      { value: 'name', label: 'Name A-Z' }
    ];

    if (type === 'experiences') {
      baseOptions.splice(2, 0, { value: 'date', label: 'Next Available' });
    }

    return baseOptions;
  };

  const getTypeSpecificCategories = () => {
    const baseCategories = [...categories];
    
    if (type === 'experiences') {
      return [
        'Tours & Experiences',
        'Cannabis Education',
        'Consumption Lounges',
        'Outdoor Adventures',
        'Cultural Experiences',
        'Food & Dining',
        'Wellness & Spa',
        ...baseCategories
      ];
    } else if (type === 'dispensaries') {
      return [
        'Recreational',
        'Medical',
        'Delivery',
        'Drive-Through',
        ...baseCategories
      ];
    }
    
    return baseCategories;
  };

  const getTypeSpecificFeatures = () => {
    const baseFeatures = [...features];
    
    if (type === 'experiences') {
      return [
        'Beginner Friendly',
        'Expert Guide',
        'Group Discount',
        'Private Tour',
        'Transport Included',
        'Cannabis Included',
        'Food Included',
        'Photo Opportunities',
        ...baseFeatures
      ];
    } else if (type === 'dispensaries') {
      return [
        'Delivery Available',
        'Online Ordering',
        '24/7 Hours',
        'ATM Available',
        'Parking',
        'Wheelchair Accessible',
        'Security Guard',
        'Lab Tested',
        ...baseFeatures
      ];
    } else if (type === 'destinations') {
      return [
        'Cannabis Legal',
        'Tourist Friendly',
        'English Speaking',
        'Safe Area',
        'Public Transport',
        'Nightlife',
        'Beach Access',
        'Mountain Views',
        ...baseFeatures
      ];
    }
    
    return baseFeatures;
  };

  return (
    <div className="flex items-center gap-2">
      {/* Active Filters Display */}
      <div className="flex items-center gap-2 flex-wrap">
        {filters.location && (
          <Badge variant="secondary" className="gap-1">
            <MapPin className="h-3 w-3" />
            {filters.location}
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={() => updateFilter('location', '')}
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        )}
        
        {filters.category && (
          <Badge variant="secondary" className="gap-1">
            {filters.category}
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={() => updateFilter('category', '')}
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        )}

        {filters.rating > 0 && (
          <Badge variant="secondary" className="gap-1">
            <Star className="h-3 w-3" />
            {filters.rating}+ stars
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={() => updateFilter('rating', 0)}
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        )}

        {(filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice) && (
          <Badge variant="secondary" className="gap-1">
            <DollarSign className="h-3 w-3" />
            ${filters.priceRange[0]} - ${filters.priceRange[1]}
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={() => updateFilter('priceRange', [0, maxPrice])}
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        )}

        {filters.features.map((feature) => (
          <Badge key={feature} variant="secondary" className="gap-1">
            {feature}
            <Button
              variant="ghost"
              size="sm"
              className="h-4 w-4 p-0 hover:bg-transparent"
              onClick={() => toggleFeature(feature)}
            >
              <X className="h-3 w-3" />
            </Button>
          </Badge>
        ))}
      </div>

      {/* Filter Sheet */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" className="relative">
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {getActiveFilterCount() > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                {getActiveFilterCount()}
              </Badge>
            )}
          </Button>
        </SheetTrigger>
        
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filter {type}</SheetTitle>
            <SheetDescription>
              Narrow down your search results with these filters
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-6 mt-6">
            {/* Sort By */}
            <div className="space-y-2">
              <Label>Sort By</Label>
              <Select value={filters.sortBy} onValueChange={(value) => updateFilter('sortBy', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {getSortOptions().map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            {locations.length > 0 && (
              <div className="space-y-2">
                <Label>Location</Label>
                <Select value={filters.location} onValueChange={(value) => updateFilter('location', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any location</SelectItem>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Category */}
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={filters.category} onValueChange={(value) => updateFilter('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Any category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any category</SelectItem>
                  {getTypeSpecificCategories().map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div className="space-y-4">
              <Label>Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}</Label>
              <Slider
                value={filters.priceRange}
                onValueChange={(value) => updateFilter('priceRange', value)}
                max={maxPrice}
                step={10}
                className="w-full"
              />
            </div>

            {/* Rating */}
            <div className="space-y-4">
              <Label>Minimum Rating: {filters.rating === 0 ? 'Any' : `${filters.rating} stars`}</Label>
              <Slider
                value={[filters.rating]}
                onValueChange={(value) => updateFilter('rating', value[0])}
                max={5}
                step={0.5}
                className="w-full"
              />
            </div>

            {/* Date Range (for experiences) */}
            {showDateFilter && (
              <div className="space-y-2">
                <Label>Date Range</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs">From</Label>
                    <Input
                      type="date"
                      value={filters.dateRange?.start || ''}
                      onChange={(e) => updateFilter('dateRange', { 
                        ...filters.dateRange, 
                        start: e.target.value 
                      })}
                    />
                  </div>
                  <div>
                    <Label className="text-xs">To</Label>
                    <Input
                      type="date"
                      value={filters.dateRange?.end || ''}
                      onChange={(e) => updateFilter('dateRange', { 
                        ...filters.dateRange, 
                        end: e.target.value 
                      })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Features */}
            {getTypeSpecificFeatures().length > 0 && (
              <div className="space-y-2">
                <Label>Features</Label>
                <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                  {getTypeSpecificFeatures().map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <Checkbox
                        id={feature}
                        checked={filters.features.includes(feature)}
                        onCheckedChange={() => toggleFeature(feature)}
                      />
                      <Label htmlFor={feature} className="text-sm font-normal">
                        {feature}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clear Filters */}
            <Button
              variant="outline"
              onClick={() => {
                onClearFilters();
                setIsOpen(false);
              }}
              className="w-full"
            >
              Clear All Filters
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default AdvancedFilters;