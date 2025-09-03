import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const COUNTRIES = [
  { code: 'US', name: 'United States', currency: 'USD', flag: '🇺🇸' },
  { code: 'IN', name: 'India', currency: 'INR', flag: '🇮🇳' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP', flag: '🇬🇧' },
  { code: 'EU', name: 'European Union', currency: 'EUR', flag: '🇪🇺' },
  { code: 'JP', name: 'Japan', currency: 'JPY', flag: '🇯🇵' },
  { code: 'AU', name: 'Australia', currency: 'AUD', flag: '🇦🇺' },
  { code: 'CA', name: 'Canada', currency: 'CAD', flag: '🇨🇦' },
  { code: 'SG', name: 'Singapore', currency: 'SGD', flag: '🇸🇬' },
  { code: 'TH', name: 'Thailand', currency: 'THB', flag: '🇹🇭' },
  { code: 'ID', name: 'Indonesia', currency: 'IDR', flag: '🇮🇩' },
  { code: 'MY', name: 'Malaysia', currency: 'MYR', flag: '🇲🇾' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED', flag: '🇦🇪' },
  { code: 'ZA', name: 'South Africa', currency: 'ZAR', flag: '🇿🇦' },
  { code: 'BR', name: 'Brazil', currency: 'BRL', flag: '🇧🇷' },
  { code: 'MX', name: 'Mexico', currency: 'MXN', flag: '🇲🇽' }
];

export const CURRENCIES = {
  USD: { symbol: '$', rate: 1 },
  INR: { symbol: '₹', rate: 83.12 },
  GBP: { symbol: '£', rate: 0.79 },
  EUR: { symbol: '€', rate: 0.92 },
  JPY: { symbol: '¥', rate: 148.41 },
  AUD: { symbol: 'A$', rate: 1.53 },
  CAD: { symbol: 'C$', rate: 1.35 },
  SGD: { symbol: 'S$', rate: 1.34 },
  THB: { symbol: '฿', rate: 35.78 },
  IDR: { symbol: 'Rp', rate: 15650 },
  MYR: { symbol: 'RM', rate: 4.65 },
  AED: { symbol: 'د.إ', rate: 3.67 },
  ZAR: { symbol: 'R', rate: 18.45 },
  BRL: { symbol: 'R$', rate: 5.42 },
  MXN: { symbol: 'Mex$', rate: 17.25 }
};

export function formatCurrency(amount: number, currencyCode = 'USD'): string {
  const currency = CURRENCIES[currencyCode as keyof typeof CURRENCIES];
  const convertedAmount = amount * currency.rate;
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(convertedAmount);
}

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(d);
}

export function generateDateRange(startDate: Date, days: number): Date[] {
  const dates: Date[] = [];
  const start = new Date(startDate);
  
  for (let i = 0; i < days; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    dates.push(date);
  }
  
  return dates;
}

// Mock admin credentials - In production, these would be in a secure database
export const ADMIN_CREDENTIALS = {
  email: 'admin@travelai.com',
  password: 'Admin@123'
};

// Expanded destinations list with more options and focus on Indian destinations
export const DESTINATIONS = [
  // Popular Indian Cities
  'Mumbai, India',
  'Delhi, India',
  'Jaipur, India',
  'Agra, India',
  'Varanasi, India',
  'Goa, India',
  'Udaipur, India',
  'Rishikesh, India',
  'Darjeeling, India',
  'Amritsar, India',
  'Kolkata, India',
  'Chennai, India',
  'Bengaluru, India',
  'Hyderabad, India',
  'Kochi, India',
  'Shimla, India',
  'Manali, India',
  'Leh-Ladakh, India',
  'Munnar, India',
  'Coorg, India',
  'Hampi, India',
  'Mysore, India',
  'Pondicherry, India',
  'Jodhpur, India',
  'Pushkar, India',
  'Ooty, India',
  'Gangtok, India',
  'Andaman Islands, India',
  
  // Popular Global Cities
  'Paris, France',
  'Tokyo, Japan',
  'New York, USA',
  'Rome, Italy',
  'Sydney, Australia',
  'Barcelona, Spain',
  'Dubai, UAE',
  'London, UK',
  'Singapore',
  'Bali, Indonesia',
  'Cairo, Egypt',
  'Cape Town, South Africa',
  'Rio de Janeiro, Brazil',
  'Amsterdam, Netherlands',
  
  // Asian Destinations
  'Bangkok, Thailand',
  'Seoul, South Korea',
  'Kyoto, Japan',
  'Hanoi, Vietnam',
  'Siem Reap, Cambodia',
  'Kuala Lumpur, Malaysia',
  'Hong Kong',
  'Shanghai, China',
  'Kathmandu, Nepal',
  'Phuket, Thailand',
  'Hoi An, Vietnam',
  
  // European Destinations
  'Prague, Czech Republic',
  'Vienna, Austria',
  'Budapest, Hungary',
  'Florence, Italy',
  'Santorini, Greece',
  'Lisbon, Portugal',
  'Berlin, Germany',
  'Edinburgh, UK',
  'Dubrovnik, Croatia',
  'Reykjavik, Iceland',
  
  // North American Destinations
  'Vancouver, Canada',
  'Toronto, Canada',
  'San Francisco, USA',
  'Chicago, USA',
  'New Orleans, USA',
  'Mexico City, Mexico',
  'Cancun, Mexico',
  
  // Oceania
  'Melbourne, Australia',
  'Gold Coast, Australia',
  'Perth, Australia',
  'Auckland, New Zealand',
  'Queenstown, New Zealand',
  'Fiji Islands'
];

export const INTERESTS = [
  'History & Culture',
  'Food & Cuisine',
  'Adventure & Outdoors',
  'Art & Museums',
  'Shopping',
  'Nightlife',
  'Relaxation & Wellness',
  'Photography',
  'Family-friendly',
  'Local experiences',
  'Heritage Sites',
  'Wildlife & Nature',
  'Beach & Water Sports',
  'Religious Places',
  'Architecture',
  'Traditional Markets',
  'Music & Dance',
  'Festivals & Events',
  // Spiritual/Religious Interests
  'Spiritual Retreats',
  'Pilgrimage Sites',
  'Meditation & Yoga',
  'Temple Architecture',
  'Religious Festivals',
  'Sacred Rituals',
  'Devotional Music',
  'Spiritual Learning'
];

export interface PopularPlace {
  name: string;
  description: string;
  image: string;
  rating: number;
  type: string;
}

// Expanded popular places with more destinations and focus on Indian locations
export const POPULAR_PLACES: Record<string, PopularPlace[]> = {
  'Mumbai, India': [
    {
      name: 'Gateway of India',
      description: 'Historic arch monument built in the 20th century',
      image: 'https://images.pexels.com/photos/5087165/pexels-photo-5087165.jpeg',
      rating: 4.5,
      type: 'Monument'
    },
    {
      name: 'Marine Drive',
      description: 'Iconic 3.6-kilometer-long boulevard along the coastline',
      image: 'https://images.pexels.com/photos/5244261/pexels-photo-5244261.jpeg',
      rating: 4.7,
      type: 'Landmark'
    },
    {
      name: 'Elephanta Caves',
      description: 'Ancient cave temples dedicated to Lord Shiva',
      image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg',
      rating: 4.6,
      type: 'Heritage'
    },
    {
      name: 'Chhatrapati Shivaji Terminus',
      description: 'Historic railway station and UNESCO World Heritage Site',
      image: 'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg',
      rating: 4.4,
      type: 'Architecture'
    }
  ],
  'Delhi, India': [
    {
      name: 'Red Fort',
      description: 'Historic fort that served as the main residence of the Mughal Emperors',
      image: 'https://images.pexels.com/photos/13047304/pexels-photo-13047304.jpeg',
      rating: 4.5,
      type: 'Monument'
    },
    {
      name: 'Qutub Minar',
      description: 'UNESCO World Heritage Site with the tallest brick minaret in the world',
      image: 'https://images.pexels.com/photos/13047304/pexels-photo-13047304.jpeg',
      rating: 4.6,
      type: 'Heritage'
    },
    {
      name: 'Humayun\'s Tomb',
      description: 'Magnificent garden tomb that inspired the Taj Mahal',
      image: 'https://images.pexels.com/photos/13047304/pexels-photo-13047304.jpeg',
      rating: 4.7,
      type: 'Heritage'
    },
    {
      name: 'India Gate',
      description: 'War memorial dedicated to soldiers who died in World War I',
      image: 'https://images.pexels.com/photos/13047304/pexels-photo-13047304.jpeg',
      rating: 4.5,
      type: 'Monument'
    }
  ],
  'Jaipur, India': [
    {
      name: 'Amber Fort',
      description: 'Magnificent fort complex with stunning architecture and views',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.7,
      type: 'Fort'
    },
    {
      name: 'Hawa Mahal',
      description: 'Iconic "Palace of Winds" with its unique honeycomb facade',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Palace'
    },
    {
      name: 'City Palace',
      description: 'Royal residence with museums, courtyards, and gardens',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.6,
      type: 'Palace'
    },
    {
      name: 'Jantar Mantar',
      description: 'UNESCO World Heritage site with ancient astronomical instruments',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.4,
      type: 'Observatory'
    }
  ],
  'Agra, India': [
    {
      name: 'Taj Mahal',
      description: 'Iconic white marble mausoleum and UNESCO World Heritage Site',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.9,
      type: 'Monument'
    },
    {
      name: 'Agra Fort',
      description: 'UNESCO World Heritage site with impressive Mughal architecture',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.6,
      type: 'Fort'
    },
    {
      name: 'Fatehpur Sikri',
      description: 'Ancient fortified city with beautiful red sandstone buildings',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Heritage'
    },
    {
      name: 'Mehtab Bagh',
      description: 'Garden complex with perfect views of the Taj Mahal across the river',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.4,
      type: 'Garden'
    }
  ],
  'Goa, India': [
    {
      name: 'Calangute Beach',
      description: 'Popular beach known as the "Queen of Beaches" in Goa',
      image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
      rating: 4.3,
      type: 'Beach'
    },
    {
      name: 'Basilica of Bom Jesus',
      description: 'UNESCO World Heritage site housing the remains of St. Francis Xavier',
      image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
      rating: 4.5,
      type: 'Religious'
    },
    {
      name: 'Fort Aguada',
      description: '17th-century Portuguese fort with a lighthouse and stunning sea views',
      image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
      rating: 4.4,
      type: 'Fort'
    },
    {
      name: 'Dudhsagar Falls',
      description: 'Spectacular four-tiered waterfall surrounded by lush forest',
      image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
      rating: 4.7,
      type: 'Nature'
    }
  ],
  'Udaipur, India': [
    {
      name: 'City Palace',
      description: 'Magnificent palace complex on the banks of Lake Pichola',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.7,
      type: 'Palace'
    },
    {
      name: 'Lake Pichola',
      description: 'Artificial freshwater lake with beautiful islands and palaces',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.8,
      type: 'Lake'
    },
    {
      name: 'Jag Mandir',
      description: 'Palace built on an island in Lake Pichola',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Palace'
    },
    {
      name: 'Bagore Ki Haveli',
      description: 'Historic haveli with cultural performances and museum',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.4,
      type: 'Museum'
    }
  ],
  'Varanasi, India': [
    {
      name: 'Kashi Vishwanath Temple',
      description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.8,
      type: 'Temple'
    },
    {
      name: 'Dashashwamedh Ghat',
      description: 'Main ghat where the famous Ganga Aarti takes place',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.7,
      type: 'Ghat'
    },
    {
      name: 'Sarnath',
      description: 'Buddhist pilgrimage site where Buddha gave his first sermon',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.6,
      type: 'Historical'
    },
    {
      name: 'Manikarnika Ghat',
      description: 'One of the oldest and most sacred cremation grounds',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Ghat'
    }
  ],
  'Amritsar, India': [
    {
      name: 'Golden Temple',
      description: 'Most sacred Sikh temple covered in gold',
      image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg',
      rating: 4.9,
      type: 'Gurudwara'
    },
    {
      name: 'Jallianwala Bagh',
      description: 'Memorial of 1919 massacre',
      image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg',
      rating: 4.5,
      type: 'Memorial'
    },
    {
      name: 'Wagah Border Ceremony',
      description: 'Famous flag lowering ceremony at the India-Pakistan border',
      image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg',
      rating: 4.7,
      type: 'Ceremony'
    },
    {
      name: 'Partition Museum',
      description: 'Museum dedicated to the 1947 Partition of India',
      image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg',
      rating: 4.6,
      type: 'Museum'
    }
  ],
  'Darjeeling, India': [
    {
      name: 'Tiger Hill',
      description: 'Famous viewpoint for sunrise over the Himalayas',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.7,
      type: 'Viewpoint'
    },
    {
      name: 'Darjeeling Himalayan Railway',
      description: 'UNESCO World Heritage "Toy Train" with stunning mountain views',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.6,
      type: 'Railway'
    },
    {
      name: 'Happy Valley Tea Estate',
      description: 'Historic tea garden offering tours and tea tasting',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Tea Garden'
    },
    {
      name: 'Padmaja Naidu Himalayan Zoological Park',
      description: 'Zoo specializing in breeding programs for endangered Himalayan species',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.4,
      type: 'Zoo'
    }
  ],
  'Rishikesh, India': [
    {
      name: 'Laxman Jhula',
      description: 'Famous suspension bridge across the Ganges River',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.5,
      type: 'Landmark'
    },
    {
      name: 'Triveni Ghat',
      description: 'Sacred bathing ghat and site of evening Ganga Aarti',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.6,
      type: 'Ghat'
    },
    {
      name: 'Beatles Ashram',
      description: 'Abandoned ashram where the Beatles stayed in 1968',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.4,
      type: 'Historical'
    },
    {
      name: 'Neelkanth Mahadev Temple',
      description: 'Ancient temple dedicated to Lord Shiva',
      image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
      rating: 4.7,
      type: 'Temple'
    }
  ],
  'Paris, France': [
    {
      name: 'Eiffel Tower',
      description: 'Iconic iron lattice tower on the Champ de Mars',
      image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg',
      rating: 4.8,
      type: 'Monument'
    },
    {
      name: 'Louvre Museum',
      description: 'World\'s largest art museum and historic monument',
      image: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg',
      rating: 4.7,
      type: 'Museum'
    },
    {
      name: 'Notre-Dame Cathedral',
      description: 'Medieval Catholic cathedral on the Île de la Cité',
      image: 'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg',
      rating: 4.6,
      type: 'Religious'
    },
    {
      name: 'Montmartre',
      description: 'Historic hill district known for artists and the Sacré-Cœur Basilica',
      image: 'https://images.pexels.com/photos/705764/pexels-photo-705764.jpeg',
      rating: 4.5,
      type: 'District'
    }
  ],
  'Tokyo, Japan': [
    {
      name: 'Senso-ji Temple',
      description: 'Ancient Buddhist temple in Asakusa',
      image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg',
      rating: 4.6,
      type: 'Temple'
    },
    {
      name: 'Shibuya Crossing',
      description: 'Famous scramble crossing and shopping district',
      image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
      rating: 4.5,
      type: 'Landmark'
    },
    {
      name: 'Meiji Shrine',
      description: 'Shinto shrine dedicated to Emperor Meiji and Empress Shōken',
      image: 'https://images.pexels.com/photos/3400050/pexels-photo-3400050.jpeg',
      rating: 4.7,
      type: 'Shrine'
    },
    {
      name: 'Tokyo Skytree',
      description: 'Tallest tower in Japan with observation decks',
      image: 'https://images.pexels.com/photos/2187605/pexels-photo-2187605.jpeg',
      rating: 4.5,
      type: 'Tower'
    }
  ],
  'Bangkok, Thailand': [
    {
      name: 'Grand Palace',
      description: 'Former royal residence with stunning architecture',
      image: 'https://images.pexels.com/photos/1581970/pexels-photo-1581970.jpeg',
      rating: 4.7,
      type: 'Palace'
    },
    {
      name: 'Wat Arun',
      description: 'Temple of Dawn with distinctive spires on the Chao Phraya River',
      image: 'https://images.pexels.com/photos/1134422/pexels-photo-1134422.jpeg',
      rating: 4.6,
      type: 'Temple'
    },
    {
      name: 'Chatuchak Weekend Market',
      description: 'One of the world\'s largest weekend markets',
      image: 'https://images.pexels.com/photos/2659475/pexels-photo-2659475.jpeg',
      rating: 4.5,
      type: 'Market'
    },
    {
      name: 'Wat Pho',
      description: 'Temple of the Reclining Buddha with traditional Thai massage school',
      image: 'https://images.pexels.com/photos/1581970/pexels-photo-1581970.jpeg',
      rating: 4.7,
      type: 'Temple'
    }
  ],
  'Bali, Indonesia': [
    {
      name: 'Tanah Lot Temple',
      description: 'Ancient Hindu temple perched on a rock formation in the sea',
      image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
      rating: 4.7,
      type: 'Temple'
    },
    {
      name: 'Ubud Monkey Forest',
      description: 'Natural forest sanctuary home to over 700 monkeys',
      image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
      rating: 4.5,
      type: 'Nature'
    },
    {
      name: 'Tegallalang Rice Terraces',
      description: 'Stunning terraced rice fields using traditional Balinese irrigation',
      image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
      rating: 4.8,
      type: 'Landscape'
    },
    {
      name: 'Uluwatu Temple',
      description: 'Ancient sea temple perched on a steep cliff with stunning sunset views',
      image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
      rating: 4.6,
      type: 'Temple'
    }
  ],
  'Rome, Italy': [
    {
      name: 'Colosseum',
      description: 'Ancient Roman amphitheater used for gladiatorial contests',
      image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
      rating: 4.8,
      type: 'Monument'
    },
    {
      name: 'Vatican City',
      description: 'Home to St. Peter\'s Basilica and the Sistine Chapel',
      image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
      rating: 4.9,
      type: 'Religious'
    },
    {
      name: 'Trevi Fountain',
      description: 'Baroque masterpiece and one of the most famous fountains in the world',
      image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
      rating: 4.7,
      type: 'Landmark'
    },
    {
      name: 'Roman Forum',
      description: 'Ancient government buildings at the center of Roman public life',
      image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
      rating: 4.6,
      type: 'Historical'
    }
  ]
};

export interface PopularDestination {
  name: string;
  description: string;
  image: string;
  rating: number;
  priceLevel: 'budget' | 'moderate' | 'luxury';
  bestTimeToVisit: string;
  highlights: string[];
}

// New popular destinations data with more detailed information and focus on Indian locations
export const POPULAR_DESTINATIONS: PopularDestination[] = [
  {
    name: 'Varanasi, India',
    description: 'One of the world\'s oldest continuously inhabited cities and a spiritual center',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.6,
    priceLevel: 'budget',
    bestTimeToVisit: 'November-February',
    highlights: ['Ganges River Ghats', 'Kashi Vishwanath Temple', 'Sarnath', 'Morning Boat Ride', 'Evening Aarti']
  },
  {
    name: 'Jaipur, India',
    description: 'The Pink City known for its stunning palaces, forts, and vibrant culture',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.7,
    priceLevel: 'budget',
    bestTimeToVisit: 'October-March',
    highlights: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Jal Mahal']
  },
  {
    name: 'Goa, India',
    description: 'Beach paradise with a unique blend of Indian and Portuguese cultures',
    image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
    rating: 4.8,
    priceLevel: 'moderate',
    bestTimeToVisit: 'November-February',
    highlights: ['Calangute Beach', 'Old Goa Churches', 'Dudhsagar Falls', 'Spice Plantations', 'Nightlife']
  },
  {
    name: 'Udaipur, India',
    description: 'Romantic city of lakes and palaces known as the "Venice of the East"',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.8,
    priceLevel: 'moderate',
    bestTimeToVisit: 'October-March',
    highlights: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Bagore Ki Haveli', 'Sajjangarh Palace']
  },
  {
    name: 'Darjeeling, India',
    description: 'Picturesque hill station famous for its tea plantations and Himalayan views',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.7,
    priceLevel: 'budget',
    bestTimeToVisit: 'March-May, October-November',
    highlights: ['Tiger Hill Sunrise', 'Darjeeling Himalayan Railway', 'Tea Gardens', 'Batasia Loop', 'Peace Pagoda']
  },
  {
    name: 'Rishikesh, India',
    description: 'Yoga capital of the world nestled in the Himalayas along the Ganges River',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.6,
    priceLevel: 'budget',
    bestTimeToVisit: 'February-April, September-November',
    highlights: ['Yoga & Meditation', 'Laxman Jhula', 'River Rafting', 'Beatles Ashram', 'Ganga Aarti']
  },
  {
    name: 'Amritsar, India',
    description: 'Home to the Golden Temple and center of Sikh culture and history',
    image: 'https://images.pexels.com/photos/8078844/pexels-photo-8078844.jpeg',
    rating: 4.8,
    priceLevel: 'budget',
    bestTimeToVisit: 'October-March',
    highlights: ['Golden Temple', 'Wagah Border Ceremony', 'Jallianwala Bagh', 'Punjabi Cuisine', 'Partition Museum']
  },
  {
    name: 'Agra, India',
    description: 'Home to the iconic Taj Mahal and other Mughal architectural wonders',
    image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
    rating: 4.7,
    priceLevel: 'budget',
    bestTimeToVisit: 'October-March',
    highlights: ['Taj Mahal', 'Agra Fort', 'Fatehpur Sikri', 'Mehtab Bagh', 'Itimad-ud-Daulah']
  },
  {
    name: 'Paris, France',
    description: 'The City of Light offers unparalleled art, cuisine, and romance',
    image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg',
    rating: 4.8,
    priceLevel: 'luxury',
    bestTimeToVisit: 'April-June, September-October',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Montmartre', 'Seine River Cruise']
  },
  {
    name: 'Tokyo, Japan',
    description: 'A fascinating blend of ultramodern and traditional culture',
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
    rating: 4.9,
    priceLevel: 'luxury',
    bestTimeToVisit: 'March-April (cherry blossoms), October-November',
    highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Meiji Shrine', 'Tokyo Skytree', 'Tsukiji Fish Market']
  },
  {
    name: 'Bali, Indonesia',
    description: 'Island paradise with stunning beaches, rice terraces, and spiritual temples',
    image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
    rating: 4.7,
    priceLevel: 'moderate',
    bestTimeToVisit: 'April-October (dry season)',
    highlights: ['Ubud Monkey Forest', 'Tanah Lot Temple', 'Tegallalang Rice Terraces', 'Uluwatu Temple', 'Kuta Beach']
  },
  {
    name: 'Rome, Italy',
    description: 'Eternal city with ancient ruins, art masterpieces, and incredible cuisine',
    image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
    rating: 4.8,
    priceLevel: 'luxury',
    bestTimeToVisit: 'April-May, September-October',
    highlights: ['Colosseum', 'Vatican City', 'Roman Forum', 'Trevi Fountain', 'Pantheon']
  }
];