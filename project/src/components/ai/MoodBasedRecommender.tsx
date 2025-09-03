import { useState } from 'react';
import { Heart, Zap, Compass, Palette, Battery, Leaf, Sparkles, MapPin, Star, Clock, DollarSign } from 'lucide-react';
import { getDestinationsByMood } from '../../lib/aiServices';

const MOODS = [
  {
    id: 'stressed',
    label: 'Stressed & Need Peace',
    icon: Leaf,
    color: 'bg-green-500',
    description: 'Looking for tranquil places to unwind and relax'
  },
  {
    id: 'adventurous',
    label: 'Adventurous & Energetic',
    icon: Zap,
    color: 'bg-orange-500',
    description: 'Ready for thrilling experiences and outdoor activities'
  },
  {
    id: 'romantic',
    label: 'Romantic & Dreamy',
    icon: Heart,
    color: 'bg-pink-500',
    description: 'Seeking romantic destinations for couples'
  },
  {
    id: 'cultural',
    label: 'Curious & Cultural',
    icon: Compass,
    color: 'bg-purple-500',
    description: 'Interested in history, art, and local traditions'
  },
  {
    id: 'creative',
    label: 'Creative & Inspired',
    icon: Palette,
    color: 'bg-blue-500',
    description: 'Looking for artistic inspiration and creative experiences'
  },
  {
    id: 'energetic',
    label: 'Social & Vibrant',
    icon: Sparkles,
    color: 'bg-yellow-500',
    description: 'Want bustling cities and vibrant nightlife'
  },
  {
    id: 'peaceful',
    label: 'Mindful & Peaceful',
    icon: Battery,
    color: 'bg-teal-500',
    description: 'Seeking spiritual experiences and inner peace'
  }
];

// Location-specific mood recommendations
const LOCATION_MOOD_RECOMMENDATIONS: Record<string, Record<string, any[]>> = {
  'Mumbai, India': {
    'stressed': [
      {
        name: 'Marine Drive Sunset Walk',
        description: 'Peaceful evening stroll along the Queen\'s Necklace with ocean breeze',
        image: 'https://images.pexels.com/photos/5244261/pexels-photo-5244261.jpeg',
        rating: 4.6,
        duration: '2-3 hours',
        cost: 'Free',
        type: 'Relaxation'
      },
      {
        name: 'Hanging Gardens',
        description: 'Serene terraced gardens with city views, perfect for meditation',
        image: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg',
        rating: 4.3,
        duration: '1-2 hours',
        cost: '₹10',
        type: 'Nature'
      },
      {
        name: 'Juhu Beach Morning Walk',
        description: 'Early morning beach walks away from crowds, very peaceful',
        image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
        rating: 4.4,
        duration: '1-2 hours',
        cost: 'Free',
        type: 'Beach'
      }
    ],
    'adventurous': [
      {
        name: 'Elephanta Caves Trek',
        description: 'Ferry ride + cave exploration with ancient rock-cut sculptures',
        image: 'https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg',
        rating: 4.5,
        duration: '6-8 hours',
        cost: '₹500-800',
        type: 'Adventure'
      },
      {
        name: 'Slum Tour (Dharavi)',
        description: 'Eye-opening guided tour through Asia\'s largest slum',
        image: 'https://images.pexels.com/photos/1098460/pexels-photo-1098460.jpeg',
        rating: 4.7,
        duration: '3-4 hours',
        cost: '₹1200-1500',
        type: 'Cultural Adventure'
      },
      {
        name: 'Street Food Crawl',
        description: 'Adventurous food journey through Mumbai\'s famous street food',
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
        rating: 4.8,
        duration: '4-5 hours',
        cost: '₹800-1200',
        type: 'Food Adventure'
      }
    ],
    'cultural': [
      {
        name: 'Gateway of India & Taj Hotel',
        description: 'Iconic monument with rich colonial history and architecture',
        image: 'https://images.pexels.com/photos/5087165/pexels-photo-5087165.jpeg',
        rating: 4.5,
        duration: '2-3 hours',
        cost: 'Free',
        type: 'Historical'
      },
      {
        name: 'Chhatrapati Shivaji Museum',
        description: 'Premier museum showcasing Indian art, archaeology, and natural history',
        image: 'https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg',
        rating: 4.4,
        duration: '3-4 hours',
        cost: '₹70',
        type: 'Museum'
      },
      {
        name: 'Crawford Market & Colaba',
        description: 'Historic markets showcasing Mumbai\'s trading heritage',
        image: 'https://images.pexels.com/photos/1108701/pexels-photo-1108701.jpeg',
        rating: 4.2,
        duration: '3-4 hours',
        cost: '₹200-500',
        type: 'Cultural Market'
      }
    ]
  },
  'Paris, France': {
    'romantic': [
      {
        name: 'Seine River Sunset Cruise',
        description: 'Romantic boat ride with champagne and city lights',
        image: 'https://images.pexels.com/photos/1530259/pexels-photo-1530259.jpeg',
        rating: 4.8,
        duration: '2 hours',
        cost: '€35-50',
        type: 'Romance'
      },
      {
        name: 'Montmartre & Sacré-Cœur',
        description: 'Charming hilltop district with artists and stunning views',
        image: 'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg',
        rating: 4.7,
        duration: '3-4 hours',
        cost: 'Free',
        type: 'Romantic Walk'
      },
      {
        name: 'Luxembourg Gardens Picnic',
        description: 'Perfect spot for romantic picnics among beautiful gardens',
        image: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg',
        rating: 4.6,
        duration: '2-3 hours',
        cost: '€15-25',
        type: 'Garden'
      }
    ],
    'cultural': [
      {
        name: 'Louvre Museum',
        description: 'World\'s largest art museum with Mona Lisa and Venus de Milo',
        image: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg',
        rating: 4.9,
        duration: '4-6 hours',
        cost: '€17',
        type: 'Museum'
      },
      {
        name: 'Notre-Dame & Sainte-Chapelle',
        description: 'Gothic masterpieces showcasing medieval French architecture',
        image: 'https://images.pexels.com/photos/1850619/pexels-photo-1850619.jpeg',
        rating: 4.8,
        duration: '3-4 hours',
        cost: '€11.50',
        type: 'Architecture'
      },
      {
        name: 'Latin Quarter Walking Tour',
        description: 'Historic district with medieval streets and intellectual heritage',
        image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg',
        rating: 4.5,
        duration: '3 hours',
        cost: '€25',
        type: 'Historical'
      }
    ],
    'adventurous': [
      {
        name: 'Catacombs of Paris',
        description: 'Underground ossuary holding remains of 6 million people',
        image: 'https://images.pexels.com/photos/2363/france-landmark-lights-night.jpg',
        rating: 4.4,
        duration: '2 hours',
        cost: '€29',
        type: 'Underground Adventure'
      },
      {
        name: 'Eiffel Tower Stairs Climb',
        description: 'Climb 276 meters up the iconic tower for amazing views',
        image: 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg',
        rating: 4.6,
        duration: '2-3 hours',
        cost: '€25',
        type: 'Physical Challenge'
      }
    ]
  },
  'Tokyo, Japan': {
    'cultural': [
      {
        name: 'Senso-ji Temple',
        description: 'Ancient Buddhist temple in traditional Asakusa district',
        image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg',
        rating: 4.6,
        duration: '2-3 hours',
        cost: 'Free',
        type: 'Temple'
      },
      {
        name: 'Traditional Tea Ceremony',
        description: 'Authentic Japanese tea ceremony experience',
        image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg',
        rating: 4.8,
        duration: '1.5 hours',
        cost: '¥3000-5000',
        type: 'Cultural Experience'
      },
      {
        name: 'Meiji Shrine',
        description: 'Peaceful Shinto shrine dedicated to Emperor Meiji',
        image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
        rating: 4.7,
        duration: '2 hours',
        cost: 'Free',
        type: 'Spiritual'
      }
    ],
    'energetic': [
      {
        name: 'Shibuya Crossing Experience',
        description: 'World\'s busiest pedestrian crossing with neon lights',
        image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
        rating: 4.5,
        duration: '1-2 hours',
        cost: 'Free',
        type: 'Urban Energy'
      },
      {
        name: 'Harajuku Fashion District',
        description: 'Vibrant youth culture and unique fashion scene',
        image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
        rating: 4.4,
        duration: '3-4 hours',
        cost: '¥2000-5000',
        type: 'Fashion & Culture'
      },
      {
        name: 'Robot Restaurant Show',
        description: 'Crazy robot show with lights, music, and entertainment',
        image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
        rating: 4.3,
        duration: '1.5 hours',
        cost: '¥8000',
        type: 'Entertainment'
      }
    ],
    'peaceful': [
      {
        name: 'Imperial Palace East Gardens',
        description: 'Serene traditional gardens in the heart of Tokyo',
        image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg',
        rating: 4.5,
        duration: '2-3 hours',
        cost: 'Free',
        type: 'Garden'
      },
      {
        name: 'Zen Meditation Session',
        description: 'Traditional Zen meditation in a peaceful temple',
        image: 'https://images.pexels.com/photos/5169056/pexels-photo-5169056.jpeg',
        rating: 4.7,
        duration: '1 hour',
        cost: '¥2000',
        type: 'Meditation'
      }
    ]
  }
};

interface MoodBasedRecommenderProps {
  onDestinationSelect?: (destination: string) => void;
  currentDestination?: string; // Add current destination prop
}

export function MoodBasedRecommender({ onDestinationSelect, currentDestination }: MoodBasedRecommenderProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showingLocationSpecific, setShowingLocationSpecific] = useState(false);

  const handleMoodSelect = async (moodId: string) => {
    setSelectedMood(moodId);
    setLoading(true);
    
    try {
      // Check if we have location-specific recommendations
      if (currentDestination && LOCATION_MOOD_RECOMMENDATIONS[currentDestination]?.[moodId]) {
        const locationRecommendations = LOCATION_MOOD_RECOMMENDATIONS[currentDestination][moodId];
        setRecommendations(locationRecommendations);
        setShowingLocationSpecific(true);
      } else {
        // Fall back to general destination recommendations
        const destinations = getDestinationsByMood(moodId);
        const destinationRecommendations = destinations.map(dest => ({
          name: dest,
          description: getDestinationDescription(dest, moodId),
          image: getDestinationImage(dest),
          rating: 4.5 + Math.random() * 0.4,
          type: 'Destination',
          isDestination: true
        }));
        setRecommendations(destinationRecommendations);
        setShowingLocationSpecific(false);
      }
    } catch (error) {
      console.error('Failed to get recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRecommendationClick = (recommendation: any) => {
    if (recommendation.isDestination) {
      onDestinationSelect?.(recommendation.name);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">How are you feeling today?</h3>
        <p className="text-gray-600">
          {currentDestination 
            ? `Tell us your mood and we'll recommend perfect places in ${currentDestination}`
            : 'Tell us your mood and we\'ll recommend perfect destinations for you'
          }
        </p>
        {currentDestination && (
          <div className="mt-2 flex items-center justify-center text-primary-600">
            <MapPin size={16} className="mr-1" />
            <span className="font-medium">Current destination: {currentDestination}</span>
          </div>
        )}
      </div>

      {/* Mood Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {MOODS.map((mood) => {
          const Icon = mood.icon;
          return (
            <button
              key={mood.id}
              onClick={() => handleMoodSelect(mood.id)}
              className={`p-4 rounded-lg border-2 transition-all text-left hover:shadow-md ${
                selectedMood === mood.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center mb-3">
                <div className={`p-2 rounded-full ${mood.color} text-white mr-3`}>
                  <Icon size={20} />
                </div>
                <h4 className="font-semibold">{mood.label}</h4>
              </div>
              <p className="text-sm text-gray-600">{mood.description}</p>
            </button>
          );
        })}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {showingLocationSpecific 
              ? `Finding perfect spots in ${currentDestination} for your mood...`
              : 'Finding perfect destinations for your mood...'
            }
          </p>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && !loading && (
        <div className="space-y-6">
          <div className="text-center">
            <h4 className="text-xl font-semibold mb-2">
              {showingLocationSpecific 
                ? `Perfect Places in ${currentDestination} for You`
                : 'Perfect Destinations for You'
              }
            </h4>
            <p className="text-gray-600">
              {showingLocationSpecific
                ? `Based on your ${selectedMood} mood, here are the best local experiences`
                : 'Based on your current mood, here are our top recommendations'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((recommendation, index) => (
              <div
                key={`${recommendation.name}-${index}`}
                className="group cursor-pointer bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 hover:border-primary-300"
                onClick={() => handleRecommendationClick(recommendation)}
              >
                <div className="relative h-48">
                  <img 
                    src={recommendation.image} 
                    alt={recommendation.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-bold px-2 py-1 rounded-full">
                      {recommendation.type}
                    </span>
                  </div>
                  {recommendation.rating && (
                    <div className="absolute top-3 left-3 flex items-center bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
                      <Star size={12} className="text-yellow-500 fill-current mr-1" />
                      <span className="text-xs font-medium">{recommendation.rating.toFixed(1)}</span>
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h5 className="text-lg font-semibold group-hover:text-primary-600 transition-colors mb-2">
                    {recommendation.name}
                  </h5>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {recommendation.description}
                  </p>
                  
                  {!recommendation.isDestination && (
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      {recommendation.duration && (
                        <div className="flex items-center">
                          <Clock size={14} className="mr-1" />
                          <span>{recommendation.duration}</span>
                        </div>
                      )}
                      {recommendation.cost && (
                        <div className="flex items-center">
                          <DollarSign size={14} className="mr-1" />
                          <span>{recommendation.cost}</span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                      #{index + 1} Recommended
                    </span>
                    <button className="text-primary-600 hover:text-primary-700 text-sm font-medium group-hover:underline">
                      {recommendation.isDestination ? 'Explore →' : 'Learn More →'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setSelectedMood(null);
                setRecommendations([]);
                setShowingLocationSpecific(false);
              }}
              className="text-gray-600 hover:text-gray-800 text-sm underline"
            >
              Try a different mood
            </button>
          </div>
        </div>
      )}

      {/* Mood Tips */}
      {selectedMood && !loading && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
          <h4 className="font-semibold mb-3">
            {showingLocationSpecific 
              ? `Local Tips for ${currentDestination}`
              : 'Travel Tips for Your Mood'
            }
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {getMoodTips(selectedMood, showingLocationSpecific, currentDestination).map((tip, index) => (
              <div key={index} className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                <span className="text-gray-700">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function getDestinationImage(destination: string): string {
  const imageMap: Record<string, string> = {
    'Paris, France': 'https://images.pexels.com/photos/699466/pexels-photo-699466.jpeg',
    'Tokyo, Japan': 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg',
    'Bali, Indonesia': 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg',
    'New York, USA': 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg',
    'Rome, Italy': 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
    'Maldives': 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
    'Swiss Alps': 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
    'Santorini, Greece': 'https://images.pexels.com/photos/161815/santorini-oia-greece-water-161815.jpeg'
  };
  
  return imageMap[destination] || 'https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg';
}

function getDestinationDescription(destination: string, mood: string): string {
  const descriptions: Record<string, Record<string, string>> = {
    'stressed': {
      'Bali, Indonesia': 'Peaceful temples, yoga retreats, and serene rice terraces perfect for relaxation',
      'Maldives': 'Crystal clear waters and overwater bungalows for ultimate tranquility',
      'Swiss Alps': 'Mountain serenity and fresh air to clear your mind',
      'Santorini, Greece': 'Stunning sunsets and peaceful island vibes'
    },
    'adventurous': {
      'New Zealand': 'Bungee jumping, skydiving, and breathtaking landscapes',
      'Costa Rica': 'Zip-lining through rainforests and volcano hiking',
      'Nepal': 'Trekking in the Himalayas and mountain adventures',
      'Iceland': 'Glacier hiking, Northern Lights, and unique landscapes'
    },
    'romantic': {
      'Paris, France': 'City of love with charming cafes and romantic walks',
      'Venice, Italy': 'Gondola rides through historic canals',
      'Kyoto, Japan': 'Traditional gardens and intimate temples',
      'Prague, Czech Republic': 'Fairy-tale architecture and romantic bridges'
    }
  };

  return descriptions[mood]?.[destination] || 'A perfect destination that matches your current mood and travel desires';
}

function getMoodTips(mood: string, isLocationSpecific: boolean, destination?: string): string[] {
  if (isLocationSpecific && destination) {
    const locationTips: Record<string, Record<string, string[]>> = {
      'Mumbai, India': {
        'stressed': [
          'Visit Marine Drive during sunset for peaceful ocean views',
          'Try early morning walks at Juhu Beach to avoid crowds',
          'Book spa treatments at luxury hotels for relaxation',
          'Use app-based taxis to avoid traffic stress'
        ],
        'adventurous': [
          'Book Elephanta Caves ferry tickets in advance',
          'Try street food but choose busy stalls for safety',
          'Carry cash as many local places don\'t accept cards',
          'Learn basic Hindi phrases for better local interaction'
        ],
        'cultural': [
          'Hire local guides for deeper historical insights',
          'Visit museums on weekdays to avoid crowds',
          'Dress modestly when visiting religious sites',
          'Try local trains for authentic Mumbai experience'
        ]
      },
      'Paris, France': {
        'romantic': [
          'Book Seine cruise tickets online for better prices',
          'Visit Montmartre early morning for fewer crowds',
          'Pack a picnic for Luxembourg Gardens',
          'Learn basic French phrases for romantic interactions'
        ],
        'cultural': [
          'Book Louvre tickets online to skip lines',
          'Visit museums on first Sunday mornings for free entry',
          'Take guided walking tours for historical context',
          'Try local bistros for authentic Parisian culture'
        ]
      },
      'Tokyo, Japan': {
        'cultural': [
          'Learn basic bowing etiquette before temple visits',
          'Remove shoes when entering traditional spaces',
          'Book tea ceremony experiences in advance',
          'Carry cash as many places don\'t accept cards'
        ],
        'energetic': [
          'Visit Shibuya Crossing during peak hours for full experience',
          'Try karaoke for authentic Japanese nightlife',
          'Use JR Pass for unlimited train travel',
          'Download translation apps for easier communication'
        ]
      }
    };

    return locationTips[destination]?.[mood] || getGeneralMoodTips(mood);
  }

  return getGeneralMoodTips(mood);
}

function getGeneralMoodTips(mood: string): string[] {
  const tips: Record<string, string[]> = {
    'stressed': [
      'Book accommodations with spa services',
      'Plan fewer activities per day',
      'Choose destinations with nature access',
      'Consider meditation or yoga retreats'
    ],
    'adventurous': [
      'Research extreme sports options',
      'Pack appropriate gear for activities',
      'Book adventure tours in advance',
      'Consider travel insurance for activities'
    ],
    'romantic': [
      'Book restaurants with intimate settings',
      'Plan sunset viewing spots',
      'Consider couples activities',
      'Choose accommodations with romantic amenities'
    ],
    'cultural': [
      'Research local customs and etiquette',
      'Book guided cultural tours',
      'Learn basic phrases in local language',
      'Visit during cultural festivals if possible'
    ],
    'creative': [
      'Pack art supplies or camera gear',
      'Research local art scenes and galleries',
      'Consider art workshops or classes',
      'Visit during art festivals or events'
    ],
    'energetic': [
      'Research nightlife and entertainment',
      'Book centrally located accommodations',
      'Plan walking tours of the city',
      'Look for local events and festivals'
    ],
    'peaceful': [
      'Choose quiet accommodations',
      'Plan early morning activities',
      'Research meditation centers',
      'Avoid crowded tourist seasons'
    ]
  };

  return tips[mood] || [
    'Research your destination thoroughly',
    'Pack according to local weather',
    'Book accommodations in advance',
    'Learn about local customs'
  ];
}