import { useState, useEffect, useMemo, useCallback } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Clock, MapPin, DollarSign, Edit3, Save, X, Cloud, Sun, CloudRain, Thermometer, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ItineraryDay, Activity, TravelPreferences } from '../../lib/aiServices';
import { formatCurrency, CURRENCIES } from '../../lib/utils';

interface PersonalizedItineraryProps {
  destination: string;
  preferences: TravelPreferences;
  startDate: Date;
  endDate: Date;
  selectedCurrency?: string; // Add currency prop
  onItineraryChange?: (itinerary: ItineraryDay[]) => void;
}

// Stable weather data generator - prevents rapid updates
const generateStableWeather = (dayIndex: number, destination: string) => {
  // Use destination and day index as seed for consistent weather
  const seed = destination.length + dayIndex;
  const weatherOptions = ['Sunny', 'Partly Cloudy', 'Cloudy'];
  const baseTemp = 22; // Base temperature
  
  return {
    temperature: baseTemp + (seed % 10), // Stable temperature based on seed
    condition: weatherOptions[seed % weatherOptions.length],
    humidity: 45 + (seed % 30),
    precipitation: seed % 15,
    icon: '☀️'
  };
};

// Destination-specific activities with realistic pricing
const getDestinationSpecificActivities = (destination: string): Record<string, any> => {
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
        cost: 20 // Reasonable lunch price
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
    }
  };
  
  return destinationMap[destination] || {};
};

// Fast mock data generator with currency conversion
const generateFastItinerary = (
  destination: string,
  preferences: TravelPreferences,
  startDate: Date,
  endDate: Date,
  currency: string = 'USD'
): ItineraryDay[] => {
  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const itinerary: ItineraryDay[] = [];

  // Get currency conversion rate
  const currencyRate = CURRENCIES[currency as keyof typeof CURRENCIES]?.rate || 1;

  for (let i = 0; i < days; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);

    const activities = generateDayActivities(destination, preferences, i + 1, currencyRate);
    
    itinerary.push({
      day: i + 1,
      date: currentDate.toISOString().split('T')[0],
      activities,
      totalCost: activities.reduce((sum, activity) => sum + activity.cost, 0),
      travelTime: activities.reduce((sum, activity) => sum + (activity.type === 'transport' ? activity.duration : 0), 0),
      weather: generateStableWeather(i, destination)
    });
  }

  return itinerary;
};

const generateDayActivities = (destination: string, preferences: TravelPreferences, day: number, currencyRate: number): Activity[] => {
  const activities: Activity[] = [];
  
  // Adjust costs based on budget preference
  const budgetMultiplier = preferences.budget < 200 ? 0.5 : 
                          preferences.budget < 400 ? 0.8 : 1.2;
  
  // Get destination-specific activities
  const destinationActivities = getDestinationSpecificActivities(destination);
  
  // Morning activity
  const morningActivity = destinationActivities.morning || {
    title: getActivityByInterest(preferences.interests[0] || 'Sightseeing'),
    description: 'Start your day with this amazing experience',
    location: `${destination} City Center`,
    cost: Math.round((Math.floor(Math.random() * 15) + 8) * budgetMultiplier * currencyRate) // More reasonable pricing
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

  // Lunch
  const lunchActivity = destinationActivities.lunch || {
    title: 'Local Cuisine Experience',
    description: 'Taste authentic local flavors',
    location: `Traditional Restaurant, ${destination}`,
    cost: Math.round((Math.floor(Math.random() * 10) + 8) * budgetMultiplier * currencyRate) // More reasonable pricing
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

  // Afternoon activity
  const afternoonActivity = destinationActivities.afternoon || {
    title: getActivityByInterest(preferences.interests[1] || 'Culture'),
    description: 'Explore more of what this destination offers',
    location: `${destination} Historic District`,
    cost: Math.round((Math.floor(Math.random() * 15) + 10) * budgetMultiplier * currencyRate) // More reasonable pricing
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

  // Evening activity
  const eveningActivity = destinationActivities.evening || {
    title: 'Sunset Experience',
    description: 'End your day with beautiful views',
    location: `${destination} Viewpoint`,
    cost: Math.round((Math.floor(Math.random() * 10) + 5) * budgetMultiplier * currencyRate) // More reasonable pricing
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

const getActivityByInterest = (interest: string): string => {
  const activityMap: Record<string, string[]> = {
    'History & Culture': ['Museum Visit', 'Historical Site Tour', 'Cultural Center', 'Heritage Walk', 'Archaeological Site'],
    'Food & Cuisine': ['Food Market Tour', 'Cooking Class', 'Wine Tasting', 'Food Tour', 'Local Delicacies Tasting'],
    'Adventure & Outdoors': ['Hiking Trail', 'Bike Tour', 'Water Sports', 'Zip-lining', 'Rock Climbing', 'Kayaking'],
    'Art & Museums': ['Art Gallery', 'Street Art Tour', 'Artist Workshop', 'Museum Exhibition', 'Sculpture Garden'],
    'Shopping': ['Local Markets', 'Shopping District', 'Artisan Shops', 'Boutique Stores', 'Souvenir Hunting'],
    'Sightseeing': ['City Tour', 'Landmark Visit', 'Scenic Viewpoint', 'Architecture Walk', 'Photography Tour']
  };

  const activities = activityMap[interest] || activityMap['Sightseeing'];
  return activities[Math.floor(Math.random() * activities.length)];
};

export function PersonalizedItinerary({
  destination,
  preferences,
  startDate,
  endDate,
  selectedCurrency = 'USD', // Default to USD if not provided
  onItineraryChange
}: PersonalizedItineraryProps) {
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingActivity, setEditingActivity] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Activity>>({});
  const [hasGenerated, setHasGenerated] = useState(false);

  // Memoize the itinerary generation with stable data and currency
  const generatedItinerary = useMemo(() => {
    if (!hasGenerated) {
      return generateFastItinerary(destination, preferences, startDate, endDate, selectedCurrency);
    }
    return itinerary;
  }, [destination, preferences, startDate, endDate, selectedCurrency, hasGenerated, itinerary]);

  useEffect(() => {
    // Only generate once per trip planning session
    if (!hasGenerated) {
      const timer = setTimeout(() => {
        setItinerary(generatedItinerary);
        onItineraryChange?.(generatedItinerary);
        setLoading(false);
        setHasGenerated(true);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [generatedItinerary, onItineraryChange, hasGenerated]);

  const handleDragEnd = useCallback((result: any) => {
    if (!result.destination) return;

    const { source, destination: dest } = result;
    const sourceDayIndex = parseInt(source.droppableId.split('-')[1]);
    const destDayIndex = parseInt(dest.droppableId.split('-')[1]);

    setItinerary(prevItinerary => {
      const newItinerary = [...prevItinerary];
      const sourceDay = newItinerary[sourceDayIndex];
      const destDay = newItinerary[destDayIndex];

      const [movedActivity] = sourceDay.activities.splice(source.index, 1);
      destDay.activities.splice(dest.index, 0, movedActivity);

      // Recalculate costs
      sourceDay.totalCost = sourceDay.activities.reduce((sum, activity) => sum + activity.cost, 0);
      destDay.totalCost = destDay.activities.reduce((sum, activity) => sum + activity.cost, 0);

      onItineraryChange?.(newItinerary);
      return newItinerary;
    });
  }, [onItineraryChange]);

  const startEditing = useCallback((activity: Activity) => {
    setEditingActivity(activity.id);
    setEditForm(activity);
  }, []);

  const saveEdit = useCallback(() => {
    setItinerary(prevItinerary => {
      const newItinerary = prevItinerary.map(day => ({
        ...day,
        activities: day.activities.map(activity =>
          activity.id === editingActivity ? { ...activity, ...editForm } : activity
        )
      }));

      // Recalculate costs
      newItinerary.forEach(day => {
        day.totalCost = day.activities.reduce((sum, activity) => sum + activity.cost, 0);
      });

      onItineraryChange?.(newItinerary);
      return newItinerary;
    });

    setEditingActivity(null);
    setEditForm({});
  }, [editingActivity, editForm, onItineraryChange]);

  const cancelEdit = useCallback(() => {
    setEditingActivity(null);
    setEditForm({});
  }, []);

  const getWeatherIcon = useCallback((condition: string) => {
    switch (condition.toLowerCase()) {
      case 'sunny': return <Sun className="text-yellow-500" size={20} />;
      case 'cloudy': return <Cloud className="text-gray-500" size={20} />;
      case 'partly cloudy': return <Cloud className="text-gray-400" size={20} />;
      case 'light rain': return <CloudRain className="text-blue-500" size={20} />;
      default: return <Sun className="text-yellow-500" size={20} />;
    }
  }, []);

  const getActivityTypeColor = useCallback((type: string) => {
    const colors = {
      sightseeing: 'bg-blue-100 text-blue-800',
      dining: 'bg-green-100 text-green-800',
      activity: 'bg-purple-100 text-purple-800',
      transport: 'bg-gray-100 text-gray-800',
      accommodation: 'bg-yellow-100 text-yellow-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  }, []);

  // Show loading only on first generation
  if (loading && !hasGenerated) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-3"></div>
          <p className="text-gray-600 text-sm">Creating your itinerary...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Your Personalized Itinerary</h2>
        <p className="text-gray-600">Drag and drop activities to customize your perfect trip</p>
        <p className="text-sm text-gray-500 mt-1">
          All prices shown in {CURRENCIES[selectedCurrency as keyof typeof CURRENCIES]?.symbol || '$'} {selectedCurrency}
        </p>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="space-y-6">
          {itinerary.map((day, dayIndex) => (
            <motion.div
              key={`day-${day.day}-${day.date}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.05 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              {/* Day Header */}
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold">Day {day.day}</h3>
                    <p className="text-primary-100">{new Date(day.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    {/* Weather Display */}
                    <div className="flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-1">
                      {getWeatherIcon(day.weather.condition)}
                      <span className="text-sm">{day.weather.temperature}°C</span>
                    </div>
                    {/* Daily Cost in Selected Currency */}
                    <div className="flex items-center space-x-1">
                      <DollarSign size={16} />
                      <span className="font-medium">{formatCurrency(day.totalCost, selectedCurrency)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather Details */}
              <div className="bg-gray-50 px-4 py-2 border-b">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Thermometer size={14} className="mr-1" />
                      {day.weather.temperature}°C
                    </span>
                    <span className="flex items-center">
                      <Droplets size={14} className="mr-1" />
                      {day.weather.humidity}%
                    </span>
                    <span>{day.weather.condition}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{Math.floor(day.travelTime / 60)}h {day.travelTime % 60}m travel time</span>
                  </div>
                </div>
              </div>

              {/* Activities */}
              <Droppable droppableId={`day-${dayIndex}`}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`p-4 space-y-3 min-h-[200px] ${
                      snapshot.isDraggingOver ? 'bg-blue-50' : ''
                    }`}
                  >
                    {day.activities.map((activity, activityIndex) => (
                      <Draggable
                        key={activity.id}
                        draggableId={activity.id}
                        index={activityIndex}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-white border rounded-lg p-4 transition-all ${
                              snapshot.isDragging ? 'shadow-lg rotate-1' : 'shadow-sm hover:shadow-md'
                            }`}
                          >
                            {editingActivity === activity.id ? (
                              <div className="space-y-3">
                                <input
                                  type="text"
                                  value={editForm.title || ''}
                                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                  className="w-full font-semibold text-lg border-b border-gray-300 focus:border-primary-500 outline-none"
                                />
                                <textarea
                                  value={editForm.description || ''}
                                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                  className="w-full text-gray-600 border border-gray-300 rounded p-2 focus:border-primary-500 outline-none"
                                  rows={2}
                                />
                                <div className="flex justify-end space-x-2">
                                  <button
                                    onClick={saveEdit}
                                    className="flex items-center px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                                  >
                                    <Save size={14} className="mr-1" />
                                    Save
                                  </button>
                                  <button
                                    onClick={cancelEdit}
                                    className="flex items-center px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                                  >
                                    <X size={14} className="mr-1" />
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-3 mb-2">
                                    <span className="text-sm font-medium text-primary-600">{activity.time}</span>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getActivityTypeColor(activity.type)}`}>
                                      {activity.type}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      {activity.duration}min
                                    </span>
                                  </div>
                                  <h4 className="font-semibold text-lg mb-1">{activity.title}</h4>
                                  <p className="text-gray-600 text-sm mb-2">{activity.description}</p>
                                  <div className="flex items-center text-sm text-gray-500 mb-2">
                                    <MapPin size={14} className="mr-1" />
                                    {activity.location}
                                  </div>
                                  {activity.tips.length > 0 && (
                                    <div className="text-xs text-blue-600 bg-blue-50 rounded p-2">
                                      <strong>Tips:</strong> {activity.tips.join(', ')}
                                    </div>
                                  )}
                                </div>
                                <div className="flex items-center space-x-2 ml-4">
                                  <span className="font-semibold text-green-600">
                                    {formatCurrency(activity.cost, selectedCurrency)}
                                  </span>
                                  <button
                                    onClick={() => startEditing(activity)}
                                    className="p-1 text-gray-400 hover:text-primary-600 transition-colors"
                                  >
                                    <Edit3 size={16} />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </motion.div>
          ))}
        </div>
      </DragDropContext>

      {/* Summary */}
      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4">Trip Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600">
              {itinerary.length}
            </div>
            <div className="text-sm text-gray-600">Days</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(itinerary.reduce((sum, day) => sum + day.totalCost, 0), selectedCurrency)}
            </div>
            <div className="text-sm text-gray-600">Total Cost ({selectedCurrency})</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {Math.floor(itinerary.reduce((sum, day) => sum + day.travelTime, 0) / 60)}h
            </div>
            <div className="text-sm text-gray-600">Travel Time</div>
          </div>
        </div>
      </div>
    </div>
  );
}