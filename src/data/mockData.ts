// Mock data for KushSavvy homepage

export interface MockStay {
  id: string;
  name: string;
  type: 'hotel' | 'rental' | 'resort' | 'boutique';
  location: string;
  city: string;
  country: string;
  rating: number;
  price_per_night: number;
  currency: string;
  image_url: string;
  features: string[];
}

export interface MockDispensary {
  id: string;
  name: string;
  type: 'recreational' | 'medical' | 'delivery' | 'smoke-shop';
  location: string;
  city: string;
  rating: number;
  image_url: string;
  trending: boolean;
}

export interface MockLounge {
  id: string;
  name: string;
  type: 'social-lounge' | 'private-club' | 'outdoor';
  location: string;
  city: string;
  rating: number;
  image_url: string;
  tags: string[];
}

export interface MockExperience {
  id: string;
  title: string;
  type: 'tour' | 'creative' | 'wellness' | 'outdoor';
  location: string;
  price: number;
  duration: string;
  rating: number;
  image_url: string;
  description: string;
}

export interface MockEvent {
  id: string;
  name: string;
  type: 'festival' | 'nightlife' | 'comedy' | 'industry';
  date: string;
  location: string;
  city: string;
  price: number;
  image_url: string;
}

export interface MockGuide {
  id: string;
  title: string;
  type: 'laws' | 'neighborhoods' | 'transportation' | 'safety';
  location: string;
  reading_time: number;
  image_url: string;
  featured: boolean;
}

export interface MockDestination {
  id: string;
  name: string;
  country: string;
  description: string;
  image_url: string;
  highlights: string[];
}

// Featured Stays
export const mockStays: MockStay[] = [
  {
    id: '1',
    name: 'Green Leaf Hotel Denver',
    type: 'hotel',
    location: 'Downtown Denver',
    city: 'Denver',
    country: 'USA',
    rating: 4.5,
    price_per_night: 180,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    features: ['Cannabis Concierge', 'Smoking Areas', 'Storage Lockers']
  },
  {
    id: '2',
    name: 'Amsterdam Cannabis Villa',
    type: 'rental',
    location: 'Jordaan District',
    city: 'Amsterdam',
    country: 'Netherlands',
    rating: 4.8,
    price_per_night: 220,
    currency: 'EUR',
    image_url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
    features: ['Private Smoking Lounge', 'Vaporizer Included', 'Local Guide']
  },
  {
    id: '3',
    name: 'Wellness Cannabis Retreat',
    type: 'resort',
    location: 'Mendocino Coast',
    city: 'Mendocino',
    country: 'USA',
    rating: 4.9,
    price_per_night: 350,
    currency: 'USD',
    image_url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    features: ['CBD Spa', 'Cannabis Yoga', 'Infused Dining']
  }
];

// Trending Dispensaries
export const mockDispensaries: MockDispensary[] = [
  {
    id: '1',
    name: 'Green Door Dispensary',
    type: 'recreational',
    location: 'Mission District',
    city: 'San Francisco',
    rating: 4.7,
    image_url: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800',
    trending: true
  },
  {
    id: '2',
    name: 'Amsterdam Coffeeshop Central',
    type: 'recreational',
    location: 'Red Light District',
    city: 'Amsterdam',
    rating: 4.4,
    image_url: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800',
    trending: true
  },
  {
    id: '3',
    name: 'Mile High Dispensary',
    type: 'recreational',
    location: 'RiNo District',
    city: 'Denver',
    rating: 4.6,
    image_url: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
    trending: true
  },
  {
    id: '4',
    name: 'Premium Cannabis Delivery',
    type: 'delivery',
    location: 'West Hollywood',
    city: 'Los Angeles',
    rating: 4.8,
    image_url: 'https://images.unsplash.com/photo-1586883308313-b3b5e1e60b13?w=800',
    trending: true
  }
];

// Featured Lounges
export const mockLounges: MockLounge[] = [
  {
    id: '1',
    name: 'Cloud 9 Social Lounge',
    type: 'social-lounge',
    location: 'Mission District',
    city: 'San Francisco',
    rating: 4.6,
    image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    tags: ['Social', 'Cocktails', 'Live Music']
  },
  {
    id: '2',
    name: 'The Green Room',
    type: 'private-club',
    location: 'West Village',
    city: 'New York',
    rating: 4.8,
    image_url: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800',
    tags: ['Private Club', 'Exclusive', 'Manhattan']
  },
  {
    id: '3',
    name: 'Sunset Terrace Cannabis Lounge',
    type: 'outdoor',
    location: 'Venice Beach',
    city: 'Los Angeles',
    rating: 4.4,
    image_url: 'https://images.unsplash.com/photo-1544537806-52ad0c04c7bb?w=800',
    tags: ['Rooftop', 'Ocean Views', 'Outdoor']
  }
];

// Featured Experiences
export const mockExperiences: MockExperience[] = [
  {
    id: '1',
    title: 'Puff & Paint Cannabis Art Class',
    type: 'creative',
    location: 'Denver',
    price: 75,
    duration: '2 hours',
    rating: 4.8,
    image_url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800',
    description: 'Creative cannabis-infused painting class with supplies included'
  },
  {
    id: '2',
    title: 'Amsterdam Coffeeshop Walking Tour',
    type: 'tour',
    location: 'Amsterdam',
    price: 45,
    duration: '3 hours',
    rating: 4.6,
    image_url: 'https://images.unsplash.com/photo-1459679749680-18eb25d17cdc?w=800',
    description: 'Guided tour of Amsterdam\'s famous coffeeshops and cannabis culture'
  },
  {
    id: '3',
    title: 'Cannabis Yoga & Meditation',
    type: 'wellness',
    location: 'Los Angeles',
    price: 65,
    duration: '90 minutes',
    rating: 4.9,
    image_url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    description: 'Relaxing yoga session enhanced with mindful cannabis consumption'
  },
  {
    id: '4',
    title: 'Mountain Cannabis Hiking Adventure',
    type: 'outdoor',
    location: 'Colorado',
    price: 120,
    duration: '4 hours',
    rating: 4.7,
    image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
    description: 'Guided hiking experience through Colorado\'s beautiful mountains'
  }
];

// Upcoming Events
export const mockEvents: MockEvent[] = [
  {
    id: '1',
    name: 'Cannabis Cup 2025',
    type: 'festival',
    date: '2025-04-20',
    location: 'Golden Gate Park',
    city: 'San Francisco',
    price: 75,
    image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800'
  },
  {
    id: '2',
    name: 'Elevated Comedy Night',
    type: 'comedy',
    date: '2025-03-15',
    location: 'The Comedy Store',
    city: 'Los Angeles',
    price: 35,
    image_url: 'https://images.unsplash.com/photo-1541845157-a6d2d100c931?w=800'
  },
  {
    id: '3',
    name: 'MJBizCon 2025',
    type: 'industry',
    date: '2025-05-10',
    location: 'Las Vegas Convention Center',
    city: 'Las Vegas',
    price: 350,
    image_url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'
  }
];

// Featured Guides
export const mockGuides: MockGuide[] = [
  {
    id: '1',
    title: 'Cannabis Laws in New York 2025: Complete Guide',
    type: 'laws',
    location: 'New York',
    reading_time: 8,
    image_url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    featured: true
  },
  {
    id: '2',
    title: 'Brooklyn\'s Cannabis Scene: Neighborhood Guide',
    type: 'neighborhoods',
    location: 'Brooklyn',
    reading_time: 12,
    image_url: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800',
    featured: false
  },
  {
    id: '3',
    title: 'Cannabis Travel Safety: International Guide',
    type: 'safety',
    location: 'International',
    reading_time: 15,
    image_url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
    featured: true
  }
];

// Featured Destinations
export const mockDestinations: MockDestination[] = [
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    country: 'Netherlands',
    description: 'The world\'s cannabis capital with historic coffeeshops, cannabis tours, and vibrant culture',
    image_url: 'https://images.unsplash.com/photo-1459679749680-18eb25d17cdc?w=800',
    highlights: ['Coffee shops', 'Cannabis tours', 'Social lounges']
  },
  {
    id: 'denver',
    name: 'Denver',
    country: 'USA',
    description: 'Mile High City offering dispensaries, mountain retreats, and outdoor cannabis adventures',
    image_url: 'https://images.unsplash.com/photo-1619856699906-09e1f58c98b1?w=800',
    highlights: ['Dispensaries', '420-friendly stays', 'Mountain retreats']
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    description: 'Mediterranean cannabis culture with private clubs and beachside experiences',
    image_url: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800',
    highlights: ['Cannabis clubs', 'Mediterranean escapes', 'Private lounges']
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'USA',
    description: 'Cannabis innovation hub with premium dispensaries and celebrity experiences',
    image_url: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=800',
    highlights: ['Premium dispensaries', 'Celebrity experiences', 'Wellness retreats']
  }
];

// Search placeholder texts that rotate - focused on events & experiences
export const searchPlaceholders = [
  "Find cannabis festivals near me...",
  "Book Puff & Paint experiences...",
  "Discover 420 events this weekend...",
  "Explore cannabis cooking classes...",
  "Find cannabis yoga sessions...",
  "Search for cannabis tours...",
  "Join cannabis social events...",
  "Book cannabis wellness retreats..."
];

// Popular this week (mixed content)
export const popularThisWeek = [
  {
    id: '1',
    title: 'Puff & Paint Cannabis Art Class',
    type: 'experience',
    location: 'Denver',
    image_url: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800',
    rating: 4.8,
    price: 75
  },
  {
    id: '2',
    title: 'Green Door Dispensary',
    type: 'dispensary',
    location: 'San Francisco',
    image_url: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800',
    rating: 4.7,
    price: null
  },
  {
    id: '3',
    title: 'Cannabis Cup 2025',
    type: 'event',
    location: 'San Francisco',
    image_url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800',
    rating: null,
    price: 75
  },
  {
    id: '4',
    title: 'Cloud 9 Social Lounge',
    type: 'lounge',
    location: 'San Francisco',
    image_url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    rating: 4.6,
    price: null
  }
];