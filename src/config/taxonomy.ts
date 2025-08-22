export interface TaxonomyItem {
  label: string;
  slug: string;
  path: string;
  description?: string;
  subcategories?: TaxonomyItem[];
  monetization_opportunities?: string[];
  seo_keywords?: string[];
  phase?: 1 | 2 | 3;
}

export const KUSHSAVVY_TAXONOMY: TaxonomyItem[] = [
  {
    label: "Stays",
    slug: "stays",
    path: "/stays",
    description: "420-friendly accommodations worldwide",
    phase: 1,
    seo_keywords: ["420-friendly hotels", "cannabis-friendly airbnb", "weed-friendly accommodations"],
    monetization_opportunities: ["booking_commissions", "featured_listings", "premium_placements"],
    subcategories: [
      {
        label: "420-Friendly Hotels",
        slug: "hotels",
        path: "/stays/hotels",
        description: "Cannabis-friendly hotels and resorts",
        seo_keywords: ["420 friendly hotels", "cannabis hotels"],
        monetization_opportunities: ["booking_commissions", "sponsored_listings"]
      },
      {
        label: "Vacation Rentals",
        slug: "rentals",
        path: "/stays/rentals",
        description: "Airbnb-style cannabis-friendly vacation rentals",
        seo_keywords: ["420 airbnb", "cannabis vacation rentals"],
        monetization_opportunities: ["booking_commissions", "host_subscriptions"]
      },
      {
        label: "Resorts & Retreats",
        slug: "resorts",
        path: "/stays/resorts",
        description: "Cannabis wellness resorts and retreat centers",
        seo_keywords: ["cannabis retreats", "420 resorts", "weed wellness"],
        monetization_opportunities: ["booking_commissions", "partnership_fees"]
      },
      {
        label: "Boutique & B&Bs",
        slug: "boutique",
        path: "/stays/boutique",
        description: "Boutique hotels and bed & breakfasts",
        seo_keywords: ["cannabis boutique hotels", "420 bed and breakfast"],
        monetization_opportunities: ["booking_commissions", "featured_listings"]
      }
    ]
  },
  {
    label: "Dispensaries",
    slug: "dispensaries",
    path: "/dispensaries",
    description: "Cannabis retail locations and delivery services",
    phase: 1,
    seo_keywords: ["dispensaries near me", "cannabis shops", "weed stores"],
    monetization_opportunities: ["monthly_listings", "vendor_claims", "sponsored_placements"],
    subcategories: [
      {
        label: "Recreational Dispensaries",
        slug: "recreational",
        path: "/dispensaries/recreational",
        description: "Adult-use cannabis dispensaries",
        seo_keywords: ["recreational dispensaries", "adult use cannabis"],
        monetization_opportunities: ["listing_fees", "sponsored_products"]
      },
      {
        label: "Medical Dispensaries",
        slug: "medical",
        path: "/dispensaries/medical",
        description: "Medical marijuana dispensaries",
        seo_keywords: ["medical marijuana dispensaries", "MMJ dispensaries"],
        monetization_opportunities: ["listing_fees", "medical_partnerships"]
      },
      {
        label: "Delivery Services",
        slug: "delivery",
        path: "/dispensaries/delivery",
        description: "Cannabis delivery and courier services",
        seo_keywords: ["cannabis delivery", "weed delivery service"],
        monetization_opportunities: ["delivery_commissions", "premium_listings"]
      },
      {
        label: "Smoke Shops & Gear",
        slug: "smoke-shops",
        path: "/dispensaries/smoke-shops",
        description: "Head shops and cannabis accessories",
        seo_keywords: ["smoke shops", "head shops", "cannabis accessories"],
        monetization_opportunities: ["affiliate_commissions", "product_placements"]
      }
    ]
  },
  {
    label: "Lounges & Clubs",
    slug: "lounges",
    path: "/lounges",
    description: "Social cannabis consumption venues",
    phase: 1,
    seo_keywords: ["cannabis lounges", "social consumption", "cannabis clubs"],
    monetization_opportunities: ["venue_memberships", "event_upsells", "sponsored_events"],
    subcategories: [
      {
        label: "Cannabis Lounges",
        slug: "social-lounges",
        path: "/lounges/social-lounges",
        description: "Public cannabis consumption lounges",
        seo_keywords: ["cannabis lounges", "social consumption lounges"],
        monetization_opportunities: ["venue_partnerships", "event_bookings"]
      },
      {
        label: "Private Social Clubs",
        slug: "private-clubs",
        path: "/lounges/private-clubs",
        description: "Members-only cannabis social clubs",
        seo_keywords: ["private cannabis clubs", "members only cannabis"],
        monetization_opportunities: ["membership_fees", "exclusive_partnerships"]
      },
      {
        label: "Rooftop & Outdoor Lounges",
        slug: "outdoor",
        path: "/lounges/outdoor",
        description: "Outdoor cannabis consumption spaces",
        seo_keywords: ["outdoor cannabis lounges", "rooftop cannabis"],
        monetization_opportunities: ["premium_listings", "seasonal_promotions"]
      }
    ]
  },
  {
    label: "Experiences",
    slug: "experiences",
    path: "/experiences",
    description: "Cannabis-enhanced activities and tours",
    phase: 2,
    seo_keywords: ["cannabis tours", "420 experiences", "weed activities"],
    monetization_opportunities: ["booking_commissions", "experience_partnerships", "affiliate_fees"],
    subcategories: [
      {
        label: "Cannabis Tours",
        slug: "tours",
        path: "/experiences/tours",
        description: "Guided cannabis tours and walks",
        seo_keywords: ["cannabis tours", "dispensary tours", "grow tours"],
        monetization_opportunities: ["tour_commissions", "guide_partnerships"]
      },
      {
        label: "Creative Nights",
        slug: "creative",
        path: "/experiences/creative",
        description: "Puff & Paint, cooking classes, creative workshops",
        seo_keywords: ["puff and paint", "cannabis cooking classes", "creative cannabis"],
        monetization_opportunities: ["workshop_commissions", "instructor_fees"]
      },
      {
        label: "Wellness",
        slug: "wellness",
        path: "/experiences/wellness",
        description: "Cannabis yoga, spas, wellness retreats",
        seo_keywords: ["cannabis yoga", "420 wellness", "cannabis spa"],
        monetization_opportunities: ["wellness_partnerships", "retreat_commissions"]
      },
      {
        label: "Outdoor Adventures",
        slug: "outdoor",
        path: "/experiences/outdoor",
        description: "Cannabis-friendly outdoor activities",
        seo_keywords: ["cannabis hiking", "420 outdoor adventures", "cannabis boat tours"],
        monetization_opportunities: ["adventure_partnerships", "gear_affiliates"]
      }
    ]
  },
  {
    label: "Events",
    slug: "events",
    path: "/events",
    description: "Cannabis festivals, concerts, and gatherings",
    phase: 2,
    seo_keywords: ["cannabis events", "420 festivals", "cannabis concerts"],
    monetization_opportunities: ["ticketing_commission", "event_partnerships", "vendor_booths"],
    subcategories: [
      {
        label: "Cannabis Festivals",
        slug: "festivals",
        path: "/events/festivals",
        description: "Cannabis festivals and outdoor events",
        seo_keywords: ["cannabis festivals", "420 festivals", "hemp festivals"],
        monetization_opportunities: ["ticket_sales", "vendor_partnerships"]
      },
      {
        label: "Club Nights & DJ Events",
        slug: "nightlife",
        path: "/events/nightlife",
        description: "Cannabis-friendly nightlife and DJ events",
        seo_keywords: ["cannabis nightlife", "420 club nights", "cannabis DJ events"],
        monetization_opportunities: ["event_partnerships", "venue_commissions"]
      },
      {
        label: "Comedy Shows & Performances",
        slug: "comedy",
        path: "/events/comedy",
        description: "Cannabis comedy shows and entertainment",
        seo_keywords: ["cannabis comedy", "420 comedy shows", "stoner comedy"],
        monetization_opportunities: ["ticket_commissions", "venue_partnerships"]
      },
      {
        label: "Industry Expos & Conferences",
        slug: "industry",
        path: "/events/industry",
        description: "Cannabis industry events and trade shows",
        seo_keywords: ["cannabis expo", "cannabis conference", "industry events"],
        monetization_opportunities: ["exhibitor_fees", "sponsorship_packages"]
      }
    ]
  },
  {
    label: "Destinations",
    slug: "destinations",
    path: "/destinations",
    description: "Cannabis-friendly travel destinations worldwide",
    phase: 1,
    seo_keywords: ["cannabis destinations", "420 travel", "cannabis tourism"],
    monetization_opportunities: ["destination_partnerships", "travel_affiliate", "guide_sales"],
    subcategories: [
      {
        label: "Cannabis-Legal Countries",
        slug: "legal-countries",
        path: "/destinations/legal-countries",
        description: "Countries with legal cannabis",
        seo_keywords: ["legal cannabis countries", "cannabis legal destinations"],
        monetization_opportunities: ["travel_partnerships", "destination_guides"]
      },
      {
        label: "Top Cannabis Cities",
        slug: "cannabis-cities",
        path: "/destinations/cannabis-cities",
        description: "Best cities for cannabis tourism",
        seo_keywords: ["best cannabis cities", "cannabis tourism cities"],
        monetization_opportunities: ["city_partnerships", "local_guides"]
      },
      {
        label: "Cannabis Culture Hubs",
        slug: "culture-hubs",
        path: "/destinations/culture-hubs",
        description: "Centers of cannabis culture and history",
        seo_keywords: ["cannabis culture", "cannabis history destinations"],
        monetization_opportunities: ["cultural_partnerships", "educational_content"]
      }
    ]
  },
  {
    label: "Guides",
    slug: "guides",
    path: "/guides",
    description: "Cannabis travel guides and legal information",
    phase: 3,
    seo_keywords: ["cannabis travel guide", "cannabis laws", "420 travel tips"],
    monetization_opportunities: ["affiliate_links", "premium_content", "advertising"],
    subcategories: [
      {
        label: "Local Cannabis Laws",
        slug: "laws",
        path: "/guides/laws",
        description: "Cannabis laws and regulations by location",
        seo_keywords: ["cannabis laws", "where can you smoke weed", "cannabis legal guide"],
        monetization_opportunities: ["legal_partnerships", "premium_guides"]
      },
      {
        label: "Neighborhood Guides",
        slug: "neighborhoods",
        path: "/guides/neighborhoods",
        description: "Cannabis-friendly neighborhood guides",
        seo_keywords: ["cannabis neighborhoods", "420 friendly areas", "cannabis districts"],
        monetization_opportunities: ["local_partnerships", "real_estate_affiliates"]
      },
      {
        label: "Transportation",
        slug: "transportation",
        path: "/guides/transportation",
        description: "Cannabis-friendly transportation options",
        seo_keywords: ["420 friendly rides", "cannabis transportation", "cannabis tour buses"],
        monetization_opportunities: ["transport_partnerships", "booking_commissions"]
      },
      {
        label: "Safety & Travel Tips",
        slug: "safety",
        path: "/guides/safety",
        description: "Cannabis travel safety and tips",
        seo_keywords: ["cannabis travel safety", "420 travel tips", "cannabis tourism guide"],
        monetization_opportunities: ["insurance_affiliates", "safety_partnerships"]
      }
    ]
  }
];

// Helper functions for working with taxonomy
export const getTaxonomyBySlug = (slug: string): TaxonomyItem | undefined => {
  for (const item of KUSHSAVVY_TAXONOMY) {
    if (item.slug === slug) return item;
    if (item.subcategories) {
      const subItem = item.subcategories.find(sub => sub.slug === slug);
      if (subItem) return subItem;
    }
  }
  return undefined;
};

export const getTaxonomyByPath = (path: string): TaxonomyItem | undefined => {
  for (const item of KUSHSAVVY_TAXONOMY) {
    if (item.path === path) return item;
    if (item.subcategories) {
      const subItem = item.subcategories.find(sub => sub.path === path);
      if (subItem) return subItem;
    }
  }
  return undefined;
};

export const getPhaseItems = (phase: 1 | 2 | 3): TaxonomyItem[] => {
  return KUSHSAVVY_TAXONOMY.filter(item => item.phase === phase);
};

export const getAllPaths = (): string[] => {
  const paths: string[] = [];
  KUSHSAVVY_TAXONOMY.forEach(item => {
    paths.push(item.path);
    if (item.subcategories) {
      item.subcategories.forEach(sub => paths.push(sub.path));
    }
  });
  return paths;
};