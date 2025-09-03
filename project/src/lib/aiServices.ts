// AI Services for Travel Platform - Optimized for Performance
export interface TravelPreferences {
  interests: string[];
  budget: number;
  duration: number;
  activities: string[];
  fitnessLevel: 'low' | 'moderate' | 'high';
  travelStyle: 'relaxed' | 'moderate' | 'packed';
  groupSize: number;
  accessibility: string[];
}

export interface ItineraryDay {
  day: number;
  date: string;
  activities: Activity[];
  totalCost: number;
  travelTime: number;
  weather: WeatherInfo;
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  location: string;
  duration: number;
  cost: number;
  type: 'sightseeing' | 'dining' | 'activity' | 'transport' | 'accommodation';
  coordinates: [number, number];
  bookingUrl?: string;
  tips: string[];
  difficulty: 'easy' | 'moderate' | 'challenging';
}

export interface WeatherInfo {
  temperature: number;
  condition: string;
  humidity: number;
  precipitation: number;
  icon: string;
}

export interface VisaRequirement {
  required: boolean;
  type: string;
  processingTime: string;
  cost: number;
  documents: string[];
  embassyInfo: {
    address: string;
    phone: string;
    website: string;
  };
}

export interface SafetyAlert {
  level: 'low' | 'medium' | 'high' | 'critical';
  type: 'weather' | 'political' | 'health' | 'crime' | 'transport';
  title: string;
  description: string;
  recommendations: string[];
  lastUpdated: Date;
}

export interface CarbonFootprint {
  totalEmissions: number;
  breakdown: {
    flights: number;
    accommodation: number;
    localTransport: number;
    activities: number;
  };
  alternatives: {
    description: string;
    savings: number;
    cost: number;
  }[];
}

// Optimized AI-powered itinerary generation - No artificial delays
export const generatePersonalizedItinerary = async (
  destination: string,
  preferences: TravelPreferences,
  startDate: Date,
  endDate: Date
): Promise<ItineraryDay[]> => {
  // Removed artificial delay for instant loading
  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const itinerary: ItineraryDay[] = [];

  for (let i = 0; i < days; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const activities = generateActivitiesForDay(destination, preferences, i + 1);
    
    itinerary.push({
      day: i + 1,
      date: currentDate.toISOString().split('T')[0],
      activities,
      totalCost: activities.reduce((sum, activity) => sum + activity.cost, 0),
      travelTime: activities.reduce((sum, activity) => sum + (activity.type === 'transport' ? activity.duration : 0), 0),
      weather: generateWeatherInfo()
    });
  }

  return itinerary;
};

// Improved activity generation with more reasonable pricing
const generateActivitiesForDay = (destination: string, preferences: TravelPreferences, day: number): Activity[] => {
  const activities: Activity[] = [];
  
  // Adjust costs based on budget preference - more reasonable multipliers
  const budgetMultiplier = preferences.budget < 200 ? 0.5 : 
                          preferences.budget < 400 ? 0.8 : 1.2;
  
  // Get destination-specific activities
  const destinationActivities = getDestinationSpecificActivities(destination);
  
  // Morning activity - use destination-specific if available
  const morningActivity = destinationActivities.morning || {
    title: getActivityByInterest(preferences.interests[0] || 'Sightseeing'),
    description: 'Start your day with this amazing experience',
    location: `${destination} City Center`,
    cost: Math.floor(Math.random() * 15 + 8) * budgetMultiplier // More reasonable pricing
  };
  
  activities.push({
    id: `${day}-morning`,
    time: '09:00',
    title: morningActivity.title,
    description: morningActivity.description,
    location: morningActivity.location || `${destination} City Center`,
    duration: 120,
    cost: morningActivity.cost,
    type: 'sightseeing',
    coordinates: [0, 0],
    tips: ['Arrive early to avoid crowds', 'Bring comfortable shoes'],
    difficulty: preferences.fitnessLevel === 'high' ? 'challenging' : 'moderate'
  });

  // Lunch - use destination-specific if available
  const lunchActivity = destinationActivities.lunch || {
    title: 'Local Cuisine Experience',
    description: 'Taste authentic local flavors',
    location: `Traditional Restaurant, ${destination}`,
    cost: Math.floor(Math.random() * 10 + 8) * budgetMultiplier // More reasonable pricing
  };
  
  activities.push({
    id: `${day}-lunch`,
    time: '12:30',
    title: lunchActivity.title,
    description: lunchActivity.description,
    location: lunchActivity.location || `Traditional Restaurant, ${destination}`,
    duration: 90,
    cost: lunchActivity.cost,
    type: 'dining',
    coordinates: [0, 0],
    tips: ['Try the local specialty', 'Ask for recommendations'],
    difficulty: 'easy'
  });

  // Afternoon activity - use destination-specific if available
  const afternoonActivity = destinationActivities.afternoon || {
    title: getActivityByInterest(preferences.interests[1] || 'Culture'),
    description: 'Explore more of what this destination offers',
    location: `${destination} Historic District`,
    cost: Math.floor(Math.random() * 15 + 10) * budgetMultiplier // More reasonable pricing
  };
  
  activities.push({
    id: `${day}-afternoon`,
    time: '15:00',
    title: afternoonActivity.title,
    description: afternoonActivity.description,
    location: afternoonActivity.location || `${destination} Historic District`,
    duration: 180,
    cost: afternoonActivity.cost,
    type: 'activity',
    coordinates: [0, 0],
    tips: ['Perfect for photos', 'Learn about local history'],
    difficulty: 'moderate'
  });

  // Evening - use destination-specific if available
  const eveningActivity = destinationActivities.evening || {
    title: 'Sunset Experience',
    description: 'End your day with beautiful views',
    location: `${destination} Viewpoint`,
    cost: Math.floor(Math.random() * 10 + 5) * budgetMultiplier // More reasonable pricing
  };
  
  activities.push({
    id: `${day}-evening`,
    time: '19:00',
    title: eveningActivity.title,
    description: eveningActivity.description,
    location: eveningActivity.location || `${destination} Viewpoint`,
    duration: 120,
    cost: eveningActivity.cost,
    type: 'sightseeing',
    coordinates: [0, 0],
    tips: ['Best time for sunset photos', 'Bring a jacket'],
    difficulty: 'easy'
  });

  return activities;
};

// New function to provide destination-specific activities with more accurate pricing and authentic experiences
const getDestinationSpecificActivities = (destination: string): {
  morning?: { title: string; description: string; location: string; cost: number };
  lunch?: { title: string; description: string; location: string; cost: number };
  afternoon?: { title: string; description: string; location: string; cost: number };
  evening?: { title: string; description: string; location: string; cost: number };
} => {
  const destinationMap: Record<string, any> = {
    'Paris, France': {
      morning: {
        title: 'Louvre Museum Visit',
        description: 'Explore one of the world\'s largest art museums and see the Mona Lisa',
        location: 'Louvre Museum, Paris',
        cost: 17 // Actual ticket price
      },
      lunch: {
        title: 'Parisian Café Experience',
        description: 'Enjoy authentic French cuisine at a charming local café',
        location: 'Le Marais District, Paris',
        cost: 20 // More reasonable lunch price
      },
      afternoon: {
        title: 'Eiffel Tower Visit',
        description: 'Ascend the iconic Eiffel Tower for panoramic views of Paris',
        location: 'Eiffel Tower, Paris',
        cost: 26 // Actual ticket price to summit
      },
      evening: {
        title: 'Seine River Cruise',
        description: 'Enjoy the city lights on a relaxing river cruise',
        location: 'Seine River, Paris',
        cost: 15 // Actual basic cruise price
      }
    },
    'Tokyo, Japan': {
      morning: {
        title: 'Meiji Shrine Visit',
        description: 'Experience tranquility at this beautiful Shinto shrine',
        location: 'Meiji Shrine, Shibuya, Tokyo',
        cost: 0 // Free entry
      },
      lunch: {
        title: 'Authentic Ramen Experience',
        description: 'Taste delicious authentic Japanese ramen',
        location: 'Shinjuku District, Tokyo',
        cost: 10 // Typical ramen price
      },
      afternoon: {
        title: 'Senso-ji Temple & Asakusa',
        description: 'Explore Tokyo\'s oldest temple and traditional shopping street',
        location: 'Asakusa, Tokyo',
        cost: 0 // Free entry
      },
      evening: {
        title: 'Shibuya Crossing & Nightlife',
        description: 'Experience the famous crossing and vibrant nightlife',
        location: 'Shibuya, Tokyo',
        cost: 8 // Small cost for street food or drink
      }
    },
    'Rome, Italy': {
      morning: {
        title: 'Colosseum & Roman Forum',
        description: 'Step back in time at these ancient Roman landmarks',
        location: 'Colosseum, Rome',
        cost: 16 // Actual ticket price
      },
      lunch: {
        title: 'Traditional Italian Lunch',
        description: 'Enjoy authentic pasta and pizza at a local trattoria',
        location: 'Trastevere, Rome',
        cost: 15 // Reasonable lunch price
      },
      afternoon: {
        title: 'Vatican Museums & Sistine Chapel',
        description: 'Marvel at Michelangelo\'s masterpiece and incredible art collections',
        location: 'Vatican City, Rome',
        cost: 17 // Actual ticket price
      },
      evening: {
        title: 'Trevi Fountain & Spanish Steps',
        description: 'Visit these iconic landmarks beautifully lit at night',
        location: 'Historic Center, Rome',
        cost: 0 // Free attractions
      }
    },
    'New York, USA': {
      morning: {
        title: 'Central Park Exploration',
        description: 'Stroll through the iconic urban park and visit Bethesda Fountain',
        location: 'Central Park, New York',
        cost: 0 // Free entry
      },
      lunch: {
        title: 'New York Pizza Experience',
        description: 'Try the famous NY-style pizza at a local favorite',
        location: 'Manhattan, New York',
        cost: 10 // Reasonable lunch price
      },
      afternoon: {
        title: 'Metropolitan Museum of Art',
        description: 'Explore one of the world\'s greatest art collections',
        location: 'Fifth Avenue, New York',
        cost: 25 // Actual suggested donation
      },
      evening: {
        title: 'Times Square & Broadway',
        description: 'Experience the bright lights and energy of Times Square',
        location: 'Midtown Manhattan, New York',
        cost: 0 // Free to visit (not including shows)
      }
    },
    'Mumbai, India': {
      morning: {
        title: 'Gateway of India Visit',
        description: 'Explore this iconic monument and take a harbor view',
        location: 'Colaba, Mumbai',
        cost: 0 // Free attraction
      },
      lunch: {
        title: 'Street Food Tour',
        description: 'Sample Mumbai\'s famous street food delicacies',
        location: 'Juhu Beach, Mumbai',
        cost: 5 // Reasonable street food cost
      },
      afternoon: {
        title: 'Elephanta Caves Excursion',
        description: 'Take a boat to these ancient cave temples',
        location: 'Elephanta Island, Mumbai Harbor',
        cost: 10 // Ferry and entry fee
      },
      evening: {
        title: 'Marine Drive Sunset',
        description: 'Stroll along the "Queen\'s Necklace" and enjoy the sunset views',
        location: 'Marine Drive, Mumbai',
        cost: 0 // Free attraction
      }
    },
    'Bangkok, Thailand': {
      morning: {
        title: 'Grand Palace & Wat Phra Kaew',
        description: 'Visit the magnificent royal palace and Temple of the Emerald Buddha',
        location: 'Phra Nakhon, Bangkok',
        cost: 15 // Actual entry fee
      },
      lunch: {
        title: 'Thai Street Food Experience',
        description: 'Sample authentic Thai cuisine at a local market',
        location: 'Chinatown (Yaowarat), Bangkok',
        cost: 5 // Reasonable street food cost
      },
      afternoon: {
        title: 'Wat Arun Temple',
        description: 'Explore the stunning Temple of Dawn on the riverside',
        location: 'Bangkok Yai, Bangkok',
        cost: 3 // Actual entry fee
      },
      evening: {
        title: 'Chao Phraya River Dinner Cruise',
        description: 'Enjoy dinner while cruising past illuminated landmarks',
        location: 'Chao Phraya River, Bangkok',
        cost: 25 // Basic dinner cruise
      }
    },
    'Bali, Indonesia': {
      morning: {
        title: 'Ubud Monkey Forest',
        description: 'Walk through this sacred sanctuary filled with monkeys and temples',
        location: 'Ubud, Bali',
        cost: 5 // Actual entry fee
      },
      lunch: {
        title: 'Traditional Balinese Lunch',
        description: 'Enjoy authentic local cuisine with rice field views',
        location: 'Ubud, Bali',
        cost: 7 // Reasonable lunch price
      },
      afternoon: {
        title: 'Tegallalang Rice Terraces',
        description: 'Marvel at the stunning stepped rice paddies',
        location: 'Tegallalang, Bali',
        cost: 2 // Small entrance donation
      },
      evening: {
        title: 'Uluwatu Temple Sunset & Kecak Dance',
        description: 'Watch the sunset at this clifftop temple and traditional fire dance',
        location: 'Uluwatu, Bali',
        cost: 10 // Entry and performance fee
      }
    },
    'Varanasi, India': {
      morning: {
        title: 'Sunrise Boat Ride on the Ganges',
        description: 'Experience the spiritual morning rituals along the sacred river',
        location: 'Dashashwamedh Ghat, Varanasi',
        cost: 5 // Typical boat ride cost
      },
      lunch: {
        title: 'Traditional Vegetarian Thali',
        description: 'Enjoy a complete Indian meal with local specialties',
        location: 'Old City, Varanasi',
        cost: 3 // Reasonable local meal price
      },
      afternoon: {
        title: 'Kashi Vishwanath Temple Visit',
        description: 'Visit one of the most sacred Hindu temples dedicated to Lord Shiva',
        location: 'Vishwanath Gali, Varanasi',
        cost: 0 // Free entry (donations optional)
      },
      evening: {
        title: 'Evening Ganga Aarti Ceremony',
        description: 'Witness the spectacular fire ritual performed by priests',
        location: 'Dashashwamedh Ghat, Varanasi',
        cost: 0 // Free to watch
      }
    },
    'Jaipur, India': {
      morning: {
        title: 'Amber Fort Visit',
        description: 'Explore this magnificent hilltop fort with stunning architecture',
        location: 'Amber, Jaipur',
        cost: 7 // Actual entry fee
      },
      lunch: {
        title: 'Rajasthani Thali Experience',
        description: 'Taste traditional Rajasthani cuisine with local specialties',
        location: 'Old City, Jaipur',
        cost: 5 // Reasonable meal price
      },
      afternoon: {
        title: 'City Palace & Jantar Mantar',
        description: 'Visit the royal residence and ancient astronomical instruments',
        location: 'City Center, Jaipur',
        cost: 10 // Combined entry fee
      },
      evening: {
        title: 'Hawa Mahal & Local Bazaars',
        description: 'See the Palace of Winds and shop at colorful markets',
        location: 'Old City, Jaipur',
        cost: 3 // Small entry fee + shopping
      }
    },
    'Goa, India': {
      morning: {
        title: 'Calangute Beach Relaxation',
        description: 'Enjoy the sun and sand at one of Goa\'s most popular beaches',
        location: 'North Goa',
        cost: 0 // Free beach access
      },
      lunch: {
        title: 'Goan Seafood Lunch',
        description: 'Savor fresh seafood with Portuguese-influenced Goan spices',
        location: 'Beach Shack, Calangute',
        cost: 8 // Reasonable meal price
      },
      afternoon: {
        title: 'Old Goa Churches Tour',
        description: 'Explore UNESCO World Heritage churches from the Portuguese era',
        location: 'Old Goa',
        cost: 0 // Free entry
      },
      evening: {
        title: 'Sunset Cruise & Beach Party',
        description: 'Experience Goa\'s famous nightlife starting with a sunset boat ride',
        location: 'Mandovi River & Baga Beach',
        cost: 15 // Cruise and basic drinks
      }
    },
    'Agra, India': {
      morning: {
        title: 'Taj Mahal Sunrise Visit',
        description: 'Experience the breathtaking Taj Mahal in the golden morning light',
        location: 'Taj Mahal, Agra',
        cost: 15 // Foreign tourist entry fee (lower for locals)
      },
      lunch: {
        title: 'Traditional Mughlai Cuisine',
        description: 'Enjoy authentic Mughlai dishes at a local restaurant',
        location: 'Sadar Bazaar, Agra',
        cost: 6 // Reasonable meal price
      },
      afternoon: {
        title: 'Agra Fort Exploration',
        description: 'Discover the impressive Mughal architecture of this UNESCO site',
        location: 'Agra Fort, Agra',
        cost: 8 // Entry fee
      },
      evening: {
        title: 'Mehtab Bagh Sunset',
        description: 'View the Taj Mahal from across the river at sunset',
        location: 'Mehtab Bagh, Agra',
        cost: 3 // Entry fee
      }
    },
    'Udaipur, India': {
      morning: {
        title: 'City Palace Complex Tour',
        description: 'Explore the magnificent palace complex on Lake Pichola',
        location: 'City Palace, Udaipur',
        cost: 8 // Entry fee
      },
      lunch: {
        title: 'Lakeside Dining Experience',
        description: 'Enjoy traditional Rajasthani cuisine with lake views',
        location: 'Lake Pichola, Udaipur',
        cost: 7 // Reasonable meal price
      },
      afternoon: {
        title: 'Boat Ride on Lake Pichola',
        description: 'Cruise around the lake and visit Jag Mandir Island',
        location: 'Lake Pichola, Udaipur',
        cost: 5 // Boat ride fee
      },
      evening: {
        title: 'Bagore Ki Haveli Cultural Show',
        description: 'Watch traditional Rajasthani dance and music performances',
        location: 'Bagore Ki Haveli, Udaipur',
        cost: 4 // Show ticket
      }
    },
    'Darjeeling, India': {
      morning: {
        title: 'Tiger Hill Sunrise',
        description: 'Witness spectacular sunrise views of the Himalayas',
        location: 'Tiger Hill, Darjeeling',
        cost: 2 // Entry fee
      },
      lunch: {
        title: 'Tibetan Cuisine Experience',
        description: 'Enjoy momos and thukpa at a local Tibetan restaurant',
        location: 'Chowrasta, Darjeeling',
        cost: 4 // Reasonable meal price
      },
      afternoon: {
        title: 'Darjeeling Himalayan Railway Ride',
        description: 'Take a joy ride on the UNESCO World Heritage "Toy Train"',
        location: 'Darjeeling Railway Station',
        cost: 6 // Ticket price
      },
      evening: {
        title: 'Tea Garden Visit',
        description: 'Tour a famous Darjeeling tea estate and sample fresh tea',
        location: 'Happy Valley Tea Estate, Darjeeling',
        cost: 3 // Tour fee
      }
    },
    'Rishikesh, India': {
      morning: {
        title: 'Yoga by the Ganges',
        description: 'Start your day with a rejuvenating yoga session by the sacred river',
        location: 'Parmarth Niketan, Rishikesh',
        cost: 5 // Class fee
      },
      lunch: {
        title: 'Organic Vegetarian Lunch',
        description: 'Enjoy healthy vegetarian food at a riverside café',
        location: 'Laxman Jhula Area, Rishikesh',
        cost: 4 // Meal price
      },
      afternoon: {
        title: 'Beatles Ashram Exploration',
        description: 'Visit the abandoned ashram where the Beatles meditated',
        location: 'Maharishi Mahesh Yogi Ashram, Rishikesh',
        cost: 3 // Entry fee
      },
      evening: {
        title: 'Ganga Aarti at Triveni Ghat',
        description: 'Witness the beautiful evening prayer ceremony by the river',
        location: 'Triveni Ghat, Rishikesh',
        cost: 0 // Free to attend
      }
    },
    'Amritsar, India': {
      morning: {
        title: 'Golden Temple Visit',
        description: 'Experience the spiritual atmosphere of this sacred Sikh shrine',
        location: 'Golden Temple, Amritsar',
        cost: 0 // Free entry
      },
      lunch: {
        title: 'Langar Community Meal',
        description: 'Participate in the free community kitchen at the Golden Temple',
        location: 'Golden Temple Complex, Amritsar',
        cost: 0 // Free meal
      },
      afternoon: {
        title: 'Jallianwala Bagh Memorial',
        description: 'Visit the historic site of the 1919 massacre',
        location: 'Jallianwala Bagh, Amritsar',
        cost: 0 // Free entry
      },
      evening: {
        title: 'Wagah Border Ceremony',
        description: 'Witness the famous flag-lowering ceremony at the India-Pakistan border',
        location: 'Wagah Border, Amritsar',
        cost: 0 // Free to attend
      }
    },
    'Kolkata, India': {
      morning: {
        title: 'Victoria Memorial Visit',
        description: 'Explore this magnificent marble building and museum',
        location: 'Victoria Memorial, Kolkata',
        cost: 5 // Entry fee
      },
      lunch: {
        title: 'Bengali Cuisine Experience',
        description: 'Taste authentic Bengali dishes at a traditional restaurant',
        location: 'Park Street, Kolkata',
        cost: 6 // Meal price
      },
      afternoon: {
        title: 'Howrah Bridge & Flower Market',
        description: 'Visit the iconic bridge and vibrant flower market',
        location: 'Mullick Ghat, Kolkata',
        cost: 0 // Free to visit
      },
      evening: {
        title: 'Cultural Performance at Rabindra Sadan',
        description: 'Enjoy Bengali music, dance, or theater performances',
        location: 'Rabindra Sadan, Kolkata',
        cost: 4 // Ticket price
      }
    },
    'Kochi, India': {
      morning: {
        title: 'Fort Kochi Walking Tour',
        description: 'Explore the historic district with colonial architecture',
        location: 'Fort Kochi, Kochi',
        cost: 0 // Free self-guided tour
      },
      lunch: {
        title: 'Kerala Seafood Lunch',
        description: 'Enjoy fresh seafood prepared in traditional Kerala style',
        location: 'Fort Kochi, Kochi',
        cost: 7 // Meal price
      },
      afternoon: {
        title: 'Chinese Fishing Nets Demonstration',
        description: 'Watch and learn about the iconic fishing technique',
        location: 'Vasco da Gama Square, Fort Kochi',
        cost: 2 // Small tip for demonstration
      },
      evening: {
        title: 'Kathakali Performance',
        description: 'Experience traditional Kerala classical dance-drama',
        location: 'Kerala Kathakali Centre, Fort Kochi',
        cost: 5 // Show ticket
      }
    }
  };
  
  return destinationMap[destination] || {};
};

const getActivityByInterest = (interest: string): string => {
  const activityMap: Record<string, string[]> = {
    'History & Culture': ['Museum Visit', 'Historical Site Tour', 'Cultural Center', 'Heritage Walk', 'Archaeological Site'],
    'Food & Cuisine': ['Food Market Tour', 'Cooking Class', 'Wine Tasting', 'Food Tour', 'Local Delicacies Tasting'],
    'Adventure & Outdoors': ['Hiking Trail', 'Bike Tour', 'Water Sports', 'Zip-lining', 'Rock Climbing', 'Kayaking'],
    'Art & Museums': ['Art Gallery', 'Street Art Tour', 'Artist Workshop', 'Museum Exhibition', 'Sculpture Garden'],
    'Shopping': ['Local Markets', 'Shopping District', 'Artisan Shops', 'Boutique Stores', 'Souvenir Hunting'],
    'Nightlife': ['Rooftop Bar', 'Live Music Venue', 'Night Market', 'Cultural Performance', 'Local Brewery'],
    'Relaxation & Wellness': ['Spa Treatment', 'Yoga Session', 'Beach Time', 'Hot Springs', 'Meditation Class'],
    'Photography': ['Photo Walk', 'Scenic Viewpoint', 'Golden Hour Spots', 'Wildlife Photography', 'Architecture Tour'],
    'Family-friendly': ['Theme Park', 'Interactive Museum', 'Wildlife Sanctuary', 'Aquarium', 'Botanical Garden'],
    'Local experiences': ['Meet Local Artisans', 'Community Tour', 'Traditional Craft Workshop', 'Home Cooking Experience'],
    'Heritage Sites': ['UNESCO World Heritage Site', 'Ancient Ruins', 'Historic District', 'Royal Palace', 'Traditional Village'],
    'Wildlife & Nature': ['National Park', 'Bird Watching', 'Nature Reserve', 'Wildlife Safari', 'Botanical Garden'],
    'Beach & Water Sports': ['Snorkeling', 'Beach Relaxation', 'Surfing Lesson', 'Island Hopping', 'Sailing'],
    'Religious Places': ['Temple Visit', 'Cathedral Tour', 'Mosque Exploration', 'Spiritual Ceremony', 'Pilgrimage Site'],
    'Architecture': ['Architectural Tour', 'Modern Buildings', 'Historic Structures', 'Design District', 'Urban Planning Walk'],
    'Traditional Markets': ['Farmers Market', 'Night Market', 'Floating Market', 'Antique Market', 'Spice Market'],
    'Music & Dance': ['Traditional Performance', 'Music Festival', 'Dance Show', 'Concert', 'Music Workshop'],
    'Festivals & Events': ['Local Festival', 'Cultural Celebration', 'Seasonal Event', 'Traditional Ceremony'],
    'Spiritual Retreats': ['Meditation Center', 'Yoga Retreat', 'Spiritual Discussion', 'Temple Stay', 'Ashram Visit'],
    'Pilgrimage Sites': ['Sacred Temple', 'Holy Shrine', 'Religious Monument', 'Spiritual Landmark', 'Ancient Worship Site']
  };

  // If no interests specified, provide general activities
  if (!interest || !activityMap[interest]) {
    const generalActivities = [
      'City Walking Tour',
      'Local Museum Visit',
      'Scenic Viewpoint',
      'Historic Landmark',
      'Local Market',
      'Cultural Performance',
      'Nature Park',
      'Waterfront Stroll'
    ];
    return generalActivities[Math.floor(Math.random() * generalActivities.length)];
  }

  const activities = activityMap[interest];
  return activities[Math.floor(Math.random() * activities.length)];
};

const generateWeatherInfo = (): WeatherInfo => ({
  temperature: Math.floor(Math.random() * 15) + 20,
  condition: ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'][Math.floor(Math.random() * 4)],
  humidity: Math.floor(Math.random() * 30) + 40,
  precipitation: Math.floor(Math.random() * 20),
  icon: '☀️'
});

// Improved mood-based destination recommender with more specific suggestions
export const getDestinationsByMood = (mood: string): string[] => {
  const moodMap: Record<string, string[]> = {
    'stressed': [
      'Rishikesh, India', 
      'Goa, India', 
      'Darjeeling, India',
      'Munnar, India',
      'Coorg, India',
      'Andaman Islands, India',
      'Bali, Indonesia',
      'Kyoto, Japan'
    ],
    'adventurous': [
      'Manali, India', 
      'Rishikesh, India', 
      'Leh-Ladakh, India', 
      'Auli, India',
      'Spiti Valley, India',
      'Andaman Islands, India',
      'Queenstown, New Zealand',
      'Interlaken, Switzerland'
    ],
    'romantic': [
      'Udaipur, India', 
      'Goa, India', 
      'Darjeeling, India', 
      'Munnar, India',
      'Andaman Islands, India',
      'Maldives',
      'Santorini, Greece',
      'Paris, France'
    ],
    'cultural': [
      'Varanasi, India', 
      'Jaipur, India', 
      'Amritsar, India', 
      'Hampi, India',
      'Kolkata, India',
      'Mysore, India',
      'Kyoto, Japan',
      'Rome, Italy'
    ],
    'energetic': [
      'Mumbai, India', 
      'Delhi, India', 
      'Goa, India', 
      'Bangkok, Thailand',
      'Tokyo, Japan',
      'Barcelona, Spain',
      'New York, USA',
      'Berlin, Germany'
    ],
    'peaceful': [
      'Rishikesh, India', 
      'Dharamshala, India', 
      'Munnar, India', 
      'Coorg, India',
      'Gokarna, India',
      'Bhutan',
      'Kyoto, Japan',
      'Lake District, UK'
    ],
    'creative': [
      'Jaipur, India', 
      'Kolkata, India', 
      'Pondicherry, India', 
      'Varanasi, India',
      'Kochi, India',
      'Jodhpur, India',
      'Marrakech, Morocco',
      'Barcelona, Spain'
    ]
  };

  return moodMap[mood.toLowerCase()] || moodMap['adventurous'];
};

// Optimized visa and document requirements - Instant response
export const getVisaRequirements = async (
  nationality: string,
  destination: string
): Promise<VisaRequirement> => {
  // More realistic visa requirements based on nationality and destination
  const visaMap: Record<string, Record<string, Partial<VisaRequirement>>> = {
    'US': {
      'Paris, France': {
        required: false,
        type: 'Visa-free (Schengen)',
        processingTime: 'N/A',
        cost: 0,
        documents: [
          'Valid passport (6+ months validity)',
          'Return flight tickets',
          'Proof of accommodation',
          'Travel insurance (recommended)'
        ]
      },
      'Tokyo, Japan': {
        required: false,
        type: 'Visa-free',
        processingTime: 'N/A',
        cost: 0,
        documents: [
          'Valid passport (6+ months validity)',
          'Return flight tickets',
          'Proof of accommodation'
        ]
      },
      'Mumbai, India': {
        required: true,
        type: 'e-Visa',
        processingTime: '3-5 business days',
        cost: 80,
        documents: [
          'Valid passport (6+ months validity)',
          'Digital passport photo',
          'Return flight tickets',
          'Proof of accommodation',
          'Sufficient funds proof'
        ]
      }
    },
    'IN': {
      'Paris, France': {
        required: true,
        type: 'Schengen Visa',
        processingTime: '10-15 business days',
        cost: 80,
        documents: [
          'Valid passport (6+ months validity)',
          'Visa application form',
          'Passport-sized photographs',
          'Travel insurance',
          'Flight itinerary',
          'Hotel reservations',
          'Bank statements (last 3 months)',
          'Income tax returns'
        ]
      },
      'Tokyo, Japan': {
        required: true,
        type: 'Tourist Visa',
        processingTime: '5-7 business days',
        cost: 40,
        documents: [
          'Valid passport (6+ months validity)',
          'Visa application form',
          'Passport-sized photographs',
          'Flight itinerary',
          'Hotel reservations',
          'Bank statements (last 3 months)'
        ]
      },
      'New York, USA': {
        required: true,
        type: 'B2 Tourist Visa',
        processingTime: '2-3 weeks',
        cost: 160,
        documents: [
          'Valid passport (6+ months validity)',
          'DS-160 confirmation page',
          'Visa application fee receipt',
          'Passport-sized photograph',
          'Interview appointment letter',
          'Financial documents',
          'Travel itinerary',
          'Ties to home country proof'
        ]
      }
    }
  };

  // Default visa requirement if specific combination not found
  const defaultRequirement: VisaRequirement = {
    required: Math.random() > 0.5,
    type: 'Tourist Visa',
    processingTime: '7-10 business days',
    cost: Math.floor(Math.random() * 100) + 40,
    documents: [
      'Valid passport (6+ months validity)',
      'Completed visa application form',
      'Recent passport-sized photographs',
      'Proof of accommodation',
      'Return flight tickets',
      'Bank statements (last 3 months)'
    ],
    embassyInfo: {
      address: '123 Embassy Street, Capital City',
      phone: '+1-234-567-8900',
      website: 'https://embassy.example.com'
    }
  };

  // Get specific visa requirements if available
  const specificRequirements = visaMap[nationality]?.[destination];
  
  return {
    ...defaultRequirement,
    ...specificRequirements,
    embassyInfo: specificRequirements?.embassyInfo || defaultRequirement.embassyInfo
  };
};

// Optimized safety alerts - Instant response
export const getSafetyAlerts = async (destination: string): Promise<SafetyAlert[]> => {
  // Destination-specific safety alerts
  const alertsMap: Record<string, SafetyAlert[]> = {
    'Paris, France': [
      {
        level: 'low',
        type: 'transport',
        title: 'Metro Strike on Weekends',
        description: 'Limited metro service on weekends due to ongoing transportation strikes',
        recommendations: ['Use alternative transport options', 'Allow extra travel time', 'Consider using ride-sharing apps'],
        lastUpdated: new Date()
      },
      {
        level: 'medium',
        type: 'crime',
        title: 'Pickpocketing in Tourist Areas',
        description: 'Increased pickpocketing reported around major attractions like the Eiffel Tower and Louvre',
        recommendations: ['Keep valuables secure', 'Be aware of your surroundings', 'Use anti-theft bags'],
        lastUpdated: new Date()
      }
    ],
    'Tokyo, Japan': [
      {
        level: 'low',
        type: 'weather',
        title: 'Rainy Season',
        description: 'Current rainy season may affect outdoor activities',
        recommendations: ['Carry an umbrella', 'Check weather forecasts daily', 'Have indoor alternatives planned'],
        lastUpdated: new Date()
      }
    ],
    'Mumbai, India': [
      {
        level: 'medium',
        type: 'weather',
        title: 'Monsoon Season',
        description: 'Heavy rainfall may cause local flooding and transportation disruptions',
        recommendations: ['Check weather updates regularly', 'Avoid flood-prone areas during heavy rain', 'Keep emergency contacts handy'],
        lastUpdated: new Date()
      },
      {
        level: 'low',
        type: 'health',
        title: 'Air Quality Advisory',
        description: 'Moderate to poor air quality in urban areas',
        recommendations: ['Limit outdoor activities on high pollution days', 'Stay hydrated', 'Consider wearing a mask in high-traffic areas'],
        lastUpdated: new Date()
      }
    ],
    'Bangkok, Thailand': [
      {
        level: 'low',
        type: 'political',
        title: 'Occasional Demonstrations',
        description: 'Peaceful demonstrations may occur in central areas',
        recommendations: ['Avoid large gatherings', 'Monitor local news', 'Follow authorities\' instructions'],
        lastUpdated: new Date()
      },
      {
        level: 'medium',
        type: 'transport',
        title: 'Traffic Congestion',
        description: 'Severe traffic congestion during rush hours',
        recommendations: ['Use BTS/MRT when possible', 'Plan extra time for road travel', 'Consider boat taxis on the river'],
        lastUpdated: new Date()
      }
    ],
    'Jaipur, India': [
      {
        level: 'low',
        type: 'health',
        title: 'Heat Advisory',
        description: 'High temperatures during summer months (April-June)',
        recommendations: ['Stay hydrated', 'Avoid outdoor activities during peak heat', 'Use sun protection'],
        lastUpdated: new Date()
      },
      {
        level: 'low',
        type: 'crime',
        title: 'Tourist Scams',
        description: 'Reports of overcharging and misleading information for tourists',
        recommendations: ['Research prices beforehand', 'Use official guides', 'Negotiate prices before services'],
        lastUpdated: new Date()
      }
    ],
    'Goa, India': [
      {
        level: 'medium',
        type: 'weather',
        title: 'Monsoon Season',
        description: 'Heavy rainfall from June to September may affect beach activities',
        recommendations: ['Check weather forecasts', 'Avoid swimming during monsoon', 'Plan indoor activities'],
        lastUpdated: new Date()
      },
      {
        level: 'low',
        type: 'transport',
        title: 'Limited Public Transport',
        description: 'Public transportation options are limited in some areas',
        recommendations: ['Rent a scooter or car', 'Use ride-sharing apps', 'Arrange transportation in advance'],
        lastUpdated: new Date()
      }
    ],
    'Varanasi, India': [
      {
        level: 'low',
        type: 'health',
        title: 'Water Quality',
        description: 'Avoid contact with river water which may contain pollutants',
        recommendations: ['Do not swim in the Ganges', 'Avoid drinking tap water', 'Use bottled water for drinking and brushing teeth'],
        lastUpdated: new Date()
      },
      {
        level: 'low',
        type: 'transport',
        title: 'Narrow Streets',
        description: 'Old city has very narrow and crowded streets',
        recommendations: ['Use rickshaws for short distances', 'Wear comfortable walking shoes', 'Consider hiring a local guide'],
        lastUpdated: new Date()
      }
    ],
    'Darjeeling, India': [
      {
        level: 'low',
        type: 'transport',
        title: 'Mountain Roads',
        description: 'Winding mountain roads may cause motion sickness',
        recommendations: ['Take motion sickness medication if needed', 'Travel during daylight hours', 'Use experienced drivers'],
        lastUpdated: new Date()
      },
      {
        level: 'low',
        type: 'weather',
        title: 'Fog and Visibility',
        description: 'Morning fog may affect visibility and scenic views',
        recommendations: ['Check weather before visiting viewpoints', 'Plan flexible itinerary', 'Allow extra time for travel'],
        lastUpdated: new Date()
      }
    ]
  };

  // Return destination-specific alerts or generic ones
  return alertsMap[destination] || [
    {
      level: 'low',
      type: 'weather',
      title: 'General Weather Advisory',
      description: 'Check local weather forecasts for your trip dates',
      recommendations: ['Pack appropriate clothing', 'Stay hydrated', 'Have a backup plan for outdoor activities'],
      lastUpdated: new Date()
    },
    {
      level: 'low',
      type: 'health',
      title: 'General Health Precautions',
      description: 'Standard travel health precautions recommended',
      recommendations: ['Carry basic medications', 'Stay hydrated', 'Use sunscreen', 'Wash hands frequently'],
      lastUpdated: new Date()
    }
  ];
};

// Carbon footprint calculation
export const calculateCarbonFootprint = (
  itinerary: ItineraryDay[],
  transportation: string,
  accommodation: string
): CarbonFootprint => {
  const baseEmissions = {
    flights: transportation === 'flight' ? 2.5 : 0,
    accommodation: accommodation === 'luxury' ? 0.8 : accommodation === 'moderate' ? 0.5 : 0.3,
    localTransport: 0.2,
    activities: 0.1
  };

  const days = itinerary.length;
  const totalEmissions = 
    baseEmissions.flights + 
    (baseEmissions.accommodation * days) + 
    (baseEmissions.localTransport * days) + 
    (baseEmissions.activities * days);

  return {
    totalEmissions,
    breakdown: {
      flights: baseEmissions.flights,
      accommodation: baseEmissions.accommodation * days,
      localTransport: baseEmissions.localTransport * days,
      activities: baseEmissions.activities * days
    },
    alternatives: [
      {
        description: 'Take train instead of flight',
        savings: 1.8,
        cost: -50
      },
      {
        description: 'Choose eco-friendly accommodation',
        savings: 0.3 * days,
        cost: 20
      },
      {
        description: 'Use public transport',
        savings: 0.1 * days,
        cost: -30
      }
    ]
  };
};

// Optimized multi-language support - Instant response
export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
  // Expanded translations for common phrases
  const translations: Record<string, Record<string, string>> = {
    'es': {
      'Hello': 'Hola',
      'Thank you': 'Gracias',
      'Please': 'Por favor',
      'Excuse me': 'Disculpe',
      'Where is the bathroom?': '¿Dónde está el baño?',
      'How much does this cost?': '¿Cuánto cuesta esto?',
      'I need help': 'Necesito ayuda',
      'Do you speak English?': '¿Habla inglés?',
      'I don\'t understand': 'No entiendo',
      'Can you help me?': '¿Puede ayudarme?',
      'Where is the hotel?': '¿Dónde está el hotel?',
      'I would like to order': 'Me gustaría ordenar',
      'The bill, please': 'La cuenta, por favor',
      'Emergency': 'Emergencia',
      'Call the police': 'Llame a la policía'
    },
    'fr': {
      'Hello': 'Bonjour',
      'Thank you': 'Merci',
      'Please': 'S\'il vous plaît',
      'Excuse me': 'Excusez-moi',
      'Where is the bathroom?': 'Où sont les toilettes?',
      'How much does this cost?': 'Combien ça coûte?',
      'I need help': 'J\'ai besoin d\'aide',
      'Do you speak English?': 'Parlez-vous anglais?',
      'I don\'t understand': 'Je ne comprends pas',
      'Can you help me?': 'Pouvez-vous m\'aider?',
      'Where is the hotel?': 'Où est l\'hôtel?',
      'I would like to order': 'Je voudrais commander',
      'The bill, please': 'L\'addition, s\'il vous plaît',
      'Emergency': 'Urgence',
      'Call the police': 'Appelez la police'
    },
    'de': {
      'Hello': 'Hallo',
      'Thank you': 'Danke',
      'Please': 'Bitte',
      'Excuse me': 'Entschuldigung',
      'Where is the bathroom?': 'Wo ist die Toilette?',
      'How much does this cost?': 'Wie viel kostet das?',
      'I need help': 'Ich brauche Hilfe',
      'Do you speak English?': 'Sprechen Sie Englisch?',
      'I don\'t understand': 'Ich verstehe nicht',
      'Can you help me?': 'Können Sie mir helfen?',
      'Where is the hotel?': 'Wo ist das Hotel?',
      'I would like to order': 'Ich möchte bestellen',
      'The bill, please': 'Die Rechnung, bitte',
      'Emergency': 'Notfall',
      'Call the police': 'Rufen Sie die Polizei'
    },
    'it': {
      'Hello': 'Ciao',
      'Thank you': 'Grazie',
      'Please': 'Per favore',
      'Excuse me': 'Mi scusi',
      'Where is the bathroom?': 'Dov\'è il bagno?',
      'How much does this cost?': 'Quanto costa questo?',
      'I need help': 'Ho bisogno di aiuto',
      'Do you speak English?': 'Parla inglese?',
      'I don\'t understand': 'Non capisco',
      'Can you help me?': 'Può aiutarmi?',
      'Where is the hotel?': 'Dov\'è l\'albergo?',
      'I would like to order': 'Vorrei ordinare',
      'The bill, please': 'Il conto, per favore',
      'Emergency': 'Emergenza',
      'Call the police': 'Chiami la polizia'
    },
    'ja': {
      'Hello': 'こんにちは (Konnichiwa)',
      'Thank you': 'ありがとう (Arigatou)',
      'Please': 'お願いします (Onegaishimasu)',
      'Excuse me': 'すみません (Sumimasen)',
      'Where is the bathroom?': 'トイレはどこですか (Toire wa doko desu ka)',
      'How much does this cost?': 'これはいくらですか (Kore wa ikura desu ka)',
      'I need help': '助けてください (Tasukete kudasai)',
      'Do you speak English?': '英語を話せますか (Eigo o hanasemasu ka)',
      'I don\'t understand': '分かりません (Wakarimasen)',
      'Can you help me?': '手伝ってもらえますか (Tetsudatte moraemasu ka)',
      'Where is the hotel?': 'ホテルはどこですか (Hoteru wa doko desu ka)',
      'I would like to order': '注文したいです (Chuumon shitai desu)',
      'The bill, please': 'お会計をお願いします (Okaikei o onegaishimasu)',
      'Emergency': '緊急 (Kinkyuu)',
      'Call the police': '警察を呼んでください (Keisatsu o yonde kudasai)'
    },
    'zh': {
      'Hello': '你好 (Nǐ hǎo)',
      'Thank you': '谢谢 (Xièxiè)',
      'Please': '请 (Qǐng)',
      'Excuse me': '对不起 (Duìbùqǐ)',
      'Where is the bathroom?': '洗手间在哪里? (Xǐshǒujiān zài nǎlǐ?)',
      'How much does this cost?': '这个多少钱? (Zhège duōshǎo qián?)',
      'I need help': '我需要帮助 (Wǒ xūyào bāngzhù)',
      'Do you speak English?': '你会说英语吗? (Nǐ huì shuō yīngyǔ ma?)',
      'I don\'t understand': '我不明白 (Wǒ bù míngbái)',
      'Can you help me?': '你能帮我吗? (Nǐ néng bāng wǒ ma?)',
      'Where is the hotel?': '酒店在哪里? (Jiǔdiàn zài nǎlǐ?)',
      'I would like to order': '我想点菜 (Wǒ xiǎng diǎn cài)',
      'The bill, please': '请结账 (Qǐng jiézhàng)',
      'Emergency': '紧急情况 (Jǐnjí qíngkuàng)',
      'Call the police': '请叫警察 (Qǐng jiào jǐngchá)'
    },
    'hi': {
      'Hello': 'नमस्ते (Namaste)',
      'Thank you': 'धन्यवाद (Dhanyavaad)',
      'Please': 'कृपया (Kripaya)',
      'Excuse me': 'क्षमा करें (Kshama Karen)',
      'Where is the bathroom?': 'बाथरूम कहां है? (Bathroom kahan hai?)',
      'How much does this cost?': 'यह कितने का है? (Yeh kitne ka hai?)',
      'I need help': 'मुझे मदद चाहिए (Mujhe madad chahiye)',
      'Do you speak English?': 'क्या आप अंग्रेजी बोलते हैं? (Kya aap angrezi bolte hain?)',
      'I don\'t understand': 'मैं समझ नहीं पा रहा हूं (Main samajh nahi pa raha hoon)',
      'Can you help me?': 'क्या आप मेरी मदद कर सकते हैं? (Kya aap meri madad kar sakte hain?)',
      'Where is the hotel?': 'होटल कहां है? (Hotel kahan hai?)',
      'I would like to order': 'मैं ऑर्डर करना चाहूंगा (Main order karna chahunga)',
      'The bill, please': 'बिल, कृपया (Bill, kripaya)',
      'Emergency': 'आपातकाल (Aapatkal)',
      'Call the police': 'पुलिस को बुलाओ (Police ko bulao)'
    }
  };

  // If we have a direct translation, return it
  if (translations[targetLanguage]?.[text]) {
    return translations[targetLanguage][text];
  }
  
  // For text not in our dictionary, return original with note
  return `${text} (Translation not available)`;
};

// Group planning and collaboration
export interface GroupMember {
  id: string;
  name: string;
  email: string;
  preferences: TravelPreferences;
  votes: Record<string, number>;
}

export interface GroupPlan {
  id: string;
  name: string;
  members: GroupMember[];
  destination: string;
  startDate: Date;
  endDate: Date;
  budget: number;
  status: 'planning' | 'voting' | 'confirmed';
  compromises: string[];
}

export const generateGroupCompromise = (members: GroupMember[]): string[] => {
  const allInterests = members.flatMap(m => m.preferences.interests);
  const interestCounts = allInterests.reduce((acc, interest) => {
    acc[interest] = (acc[interest] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const popularInterests = Object.entries(interestCounts)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3)
    .map(([interest]) => interest);

  return [
    `Focus on ${popularInterests.join(', ')} activities`,
    'Mix of budget-friendly and premium experiences',
    'Flexible schedule with optional activities',
    'Group discounts where available'
  ];
};

// User profile and learning system
export interface UserProfile {
  id: string;
  preferences: TravelPreferences;
  pastTrips: {
    destination: string;
    rating: number;
    feedback: string;
    activities: string[];
  }[];
  learningVector: number[];
}

export const updateUserProfile = (
  profile: UserProfile,
  tripFeedback: {
    destination: string;
    rating: number;
    feedback: string;
    activities: string[];
  }
): UserProfile => {
  const updatedProfile = { ...profile };
  updatedProfile.pastTrips.push(tripFeedback);
  
  // Simple learning algorithm - adjust preferences based on feedback
  if (tripFeedback.rating >= 4) {
    tripFeedback.activities.forEach(activity => {
      if (!updatedProfile.preferences.interests.includes(activity)) {
        updatedProfile.preferences.interests.push(activity);
      }
    });
  }

  return updatedProfile;
};