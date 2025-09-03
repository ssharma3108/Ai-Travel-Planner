import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Clock, MapPin, Coffee, Sun, Moon, DollarSign, Calendar, Utensils, Compass, Star, Hotel, Info, Sparkles, Users, Globe, Leaf, Shield, ArrowLeft } from 'lucide-react';
import { formatDate, generateDateRange, POPULAR_PLACES, PopularPlace, CURRENCIES, formatCurrency } from '../lib/utils';
import { BookingModal } from '../components/booking/BookingModal';
import { PersonalizedItinerary } from '../components/ai/PersonalizedItinerary';
import { VisualTimeline } from '../components/ai/VisualTimeline';
import { VisaAssistant } from '../components/ai/VisaAssistant';
import { MoodBasedRecommender } from '../components/ai/MoodBasedRecommender';
import { SafetyAlerts } from '../components/ai/SafetyAlerts';
import { CarbonFootprintCalculator } from '../components/ai/CarbonFootprintCalculator';
import { GroupPlanner } from '../components/ai/GroupPlanner';
import { MultilingualSupport } from '../components/ai/MultilingualSupport';
import { TravelPreferences, ItineraryDay } from '../lib/aiServices';
import { useAuth } from '../hooks/useAuth';
import { AuthModal } from '../components/auth/AuthModal';

interface FormData {
  destination: string;
  startDate: string;
  endDate: string;
  budget: string;
  currency: string;
  country: string; // Add country field
  interests: string[];
}

interface HotelRecommendation {
  name: string;
  type: string;
  price: number;
  rating: number;
  image: string;
  description: string;
  amenities: string[];
}

const HOTEL_RECOMMENDATIONS: Record<string, HotelRecommendation[]> = {
  'Mumbai, India': [
    {
      name: 'The Taj Mahal Palace',
      type: 'luxury',
      price: 400,
      rating: 4.8,
      image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
      description: 'Luxury hotel overlooking the Arabian Sea',
      amenities: ['Spa', 'Pool', 'Multiple restaurants', 'Sea view']
    },
    {
      name: 'Hotel Midtown',
      type: 'moderate',
      price: 150,
      rating: 4.2,
      image: 'https://images.pexels.com/photos/271619/pexels-photo-271619.jpeg',
      description: 'Comfortable stay in the heart of the city',
      amenities: ['Restaurant', 'WiFi', 'Room service']
    }
  ],
  'Paris, France': [
    {
      name: 'Le Grand Hotel',
      type: 'luxury',
      price: 500,
      rating: 4.9,
      image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
      description: 'Elegant 5-star hotel near the Champs-Élysées',
      amenities: ['Spa', 'Michelin-star restaurant', 'Concierge', 'City view']
    },
    {
      name: 'Hotel Parisien',
      type: 'moderate',
      price: 200,
      rating: 4.3,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
      description: 'Charming boutique hotel in Le Marais',
      amenities: ['Breakfast included', 'WiFi', 'Garden']
    }
  ]
};

export default function PlannerPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'analytics' | 'visa' | 'mood' | 'safety' | 'carbon' | 'group' | 'translate'>('itinerary');
  const [formData, setFormData] = useState<FormData>({
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    currency: 'USD',
    country: 'US',
    interests: []
  });
  const [popularPlaces, setPopularPlaces] = useState<PopularPlace[]>([]);
  const [hotels, setHotels] = useState<HotelRecommendation[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
  const [tripDuration, setTripDuration] = useState<number>(0);
  const [travelPreferences, setTravelPreferences] = useState<TravelPreferences>({
    interests: [],
    budget: 1000,
    duration: 7,
    activities: [],
    fitnessLevel: 'moderate',
    travelStyle: 'moderate',
    groupSize: 1,
    accessibility: []
  });
  
  useEffect(() => {
    // Check authentication first
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    if (location.state?.formData) {
      const data = location.state.formData;
      setFormData(data);
      
      // Convert form data to travel preferences
      const preferences: TravelPreferences = {
        interests: data.interests || [],
        budget: getBudgetAmount(data.budget),
        duration: calculateDuration(data.startDate, data.endDate),
        activities: data.interests || [],
        fitnessLevel: 'moderate',
        travelStyle: 'moderate',
        groupSize: 1,
        accessibility: []
      };
      setTravelPreferences(preferences);
      
      if (data.destination) {
        setPopularPlaces(POPULAR_PLACES[data.destination] || []);
        setHotels(HOTEL_RECOMMENDATIONS[data.destination] || []);
      }
      
      if (data.startDate && data.endDate) {
        const start = new Date(data.startDate);
        const end = new Date(data.endDate);
        const duration = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        setTripDuration(duration);
      }
    }
    
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, [location.state, isAuthenticated]);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // Reload the page to reinitialize with auth
    window.location.reload();
  };

  const getBudgetAmount = (budget: string): number => {
    switch (budget) {
      case 'budget': return 150;
      case 'moderate': return 300;
      case 'luxury': return 600;
      default: return 300;
    }
  };

  const calculateDuration = (startDate: string, endDate: string): number => {
    if (!startDate || !endDate) return 7;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleBookNow = () => {
    setShowBookingModal(true);
  };

  const handleItineraryChange = (newItinerary: ItineraryDay[]) => {
    setItinerary(newItinerary);
  };

  const handleDestinationSelect = (destination: string) => {
    setFormData(prev => ({ ...prev, destination }));
    // Update popular places and hotels for new destination
    setPopularPlaces(POPULAR_PLACES[destination] || []);
    setHotels(HOTEL_RECOMMENDATIONS[destination] || []);
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  // Show auth modal if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        <div className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center max-w-md">
            <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
            <p className="text-gray-600 mb-6">
              Please sign in or create an account to access the trip planner.
            </p>
            <button
              onClick={() => setShowAuthModal(true)}
              className="btn btn-primary"
            >
              Sign In / Create Account
            </button>
          </div>
        </div>
        
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => navigate('/')}
          initialMode="register"
        />
      </>
    );
  }

  const tripDetails = {
    destination: formData.destination,
    startDate: formData.startDate,
    endDate: formData.endDate,
    totalPrice: itinerary.reduce((sum, day) => sum + day.totalCost, 0) || 1500,
    duration: tripDuration
  };

  const tabs = [
    { id: 'itinerary', label: 'Smart Itinerary', icon: Calendar },
    { id: 'analytics', label: 'Trip Analytics', icon: Sparkles },
    { id: 'visa', label: 'Visa Assistant', icon: Info },
    { id: 'mood', label: 'Mood Recommender', icon: Sun },
    { id: 'safety', label: 'Safety Alerts', icon: Shield },
    { id: 'carbon', label: 'Carbon Footprint', icon: Leaf },
    { id: 'group', label: 'Group Planner', icon: Users },
    { id: 'translate', label: 'Translator', icon: Globe }
  ];

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold mb-2">AI is crafting your perfect trip...</h2>
          <p className="text-gray-600">Analyzing preferences, optimizing routes, and personalizing experiences</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center">
            <div>
              {/* Back Button */}
              <button
                onClick={handleBackToHome}
                className="flex items-center text-primary-100 hover:text-white mb-4 transition-colors"
              >
                <ArrowLeft size={20} className="mr-2" />
                Back to Home
              </button>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Your AI-Powered Travel Plan</h1>
              <div className="flex flex-wrap items-center gap-6 text-primary-100">
                <div className="flex items-center">
                  <MapPin size={20} className="mr-2" />
                  {formData.destination}
                </div>
                <div className="flex items-center">
                  <Calendar size={20} className="mr-2" />
                  {formData.startDate && formData.endDate && 
                    `${formatDate(formData.startDate)} - ${formatDate(formData.endDate)}`
                  }
                </div>
                <div className="flex items-center">
                  <Clock size={20} className="mr-2" />
                  {tripDuration} days
                </div>
                <div className="flex items-center">
                  <DollarSign size={20} className="mr-2" />
                  Currency: {formData.currency || 'USD'}
                </div>
              </div>
            </div>
            <button 
              onClick={handleBookNow}
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book This Trip
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8 overflow-x-auto">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-b-2 border-primary-600 text-primary-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon size={18} className="mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'itinerary' && (
          <div className="space-y-8">
            <PersonalizedItinerary
              destination={formData.destination}
              preferences={travelPreferences}
              startDate={new Date(formData.startDate)}
              endDate={new Date(formData.endDate)}
              selectedCurrency={formData.currency || 'USD'} // Pass the selected currency
              onItineraryChange={handleItineraryChange}
            />

            {/* Hotels Section */}
            {hotels.length > 0 && (
              <section className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-2xl font-bold mb-6">Recommended Hotels</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {hotels.map((hotel, index) => (
                    <div key={index} className="card overflow-hidden group">
                      <div className="relative h-48">
                        <img 
                          src={hotel.image} 
                          alt={hotel.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4">
                          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                            hotel.type === 'luxury' 
                              ? 'bg-accent-500 text-white' 
                              : 'bg-primary-500 text-white'
                          }`}>
                            {hotel.type.charAt(0).toUpperCase() + hotel.type.slice(1)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-lg font-semibold">{hotel.name}</h4>
                          <div className="flex items-center">
                            <Star size={16} className="text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm font-medium">{hotel.rating}</span>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-3">{hotel.description}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {hotel.amenities.map((amenity, idx) => (
                            <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                              {amenity}
                            </span>
                          ))}
                        </div>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-sm text-gray-500">per night</p>
                            <p className="text-xl font-semibold">{formatCurrency(hotel.price, formData.currency)}</p>
                          </div>
                          <button className="btn btn-primary text-sm">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Popular Places Section */}
            {popularPlaces.length > 0 && (
              <section className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-2xl font-bold mb-6">Must-Visit Places</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {popularPlaces.map((place, index) => (
                    <div key={index} className="card overflow-hidden group">
                      <div className="relative h-48">
                        <img 
                          src={place.image} 
                          alt={place.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-4 right-4">
                          <span className="bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-bold px-3 py-1 rounded-full">
                            {place.type}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="text-lg font-semibold">{place.name}</h4>
                          <div className="flex items-center">
                            <Star size={16} className="text-yellow-400 fill-current" />
                            <span className="ml-1 text-sm font-medium">{place.rating}</span>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm">{place.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {activeTab === 'analytics' && itinerary.length > 0 && (
          <VisualTimeline 
            itinerary={itinerary} 
            selectedCurrency={formData.currency || 'USD'} 
          />
        )}

        {activeTab === 'visa' && (
          <VisaAssistant destination={formData.destination} />
        )}

        {activeTab === 'mood' && (
          <MoodBasedRecommender 
            onDestinationSelect={handleDestinationSelect}
            currentDestination={formData.destination}
          />
        )}

        {activeTab === 'safety' && (
          <SafetyAlerts destination={formData.destination} />
        )}

        {activeTab === 'carbon' && itinerary.length > 0 && (
          <CarbonFootprintCalculator
            itinerary={itinerary}
            transportation="flight"
            accommodation="moderate"
          />
        )}

        {activeTab === 'group' && (
          <GroupPlanner />
        )}

        {activeTab === 'translate' && (
          <MultilingualSupport destination={formData.destination} />
        )}
      </div>

      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        tripDetails={tripDetails}
        selectedCurrency={formData.currency || 'USD'}
      />
    </div>
  );
}