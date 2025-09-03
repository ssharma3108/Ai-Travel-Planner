import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Compass, ChevronRight, Map, Plane, Hotel, Briefcase, Globe, UserPlus, LogIn } from 'lucide-react';
import { DESTINATIONS, INTERESTS, COUNTRIES, CURRENCIES, POPULAR_DESTINATIONS } from '../lib/utils';
import { AuthModal } from '../components/auth/AuthModal';
import { useAuth } from '../hooks/useAuth';

const BUDGET_RECOMMENDATIONS = {
  budget: { 
    min: 50, 
    max: 150, 
    recommendedDays: { min: 3, max: 5 },
    additionalPlaces: [
      'Local markets and street food',
      'Public parks and gardens',
      'Walking tours',
      'Cultural festivals'
    ]
  },
  moderate: { 
    min: 150, 
    max: 300, 
    recommendedDays: { min: 5, max: 10 },
    additionalPlaces: [
      'Museum tours',
      'Food tasting experiences',
      'Day trips to nearby attractions',
      'Evening entertainment'
    ]
  },
  luxury: { 
    min: 300, 
    max: 600, 
    recommendedDays: { min: 7, max: 14 },
    additionalPlaces: [
      'Private guided tours',
      'Exclusive restaurants',
      'Spa treatments',
      'VIP experiences'
    ]
  }
};

// Destination coordinates mapping for map navigation
const DESTINATION_COORDINATES: Record<string, [number, number]> = {
  'Paris, France': [48.8566, 2.3522],
  'Tokyo, Japan': [35.6762, 139.6503],
  'New York, USA': [40.7128, -74.0060],
  'London, UK': [51.5074, -0.1278],
  'Sydney, Australia': [-33.8688, 151.2093],
  'Barcelona, Spain': [41.3851, 2.1734],
  'Dubai, UAE': [25.2048, 55.2708],
  'Singapore': [1.3521, 103.8198],
  'Mumbai, India': [19.0760, 72.8777],
  'Delhi, India': [28.6139, 77.2090],
  'Varanasi, India': [25.3176, 82.9739],
  'Amritsar, India': [31.6340, 74.8723],
  'Rome, Italy': [41.9028, 12.4964],
  'Amsterdam, Netherlands': [52.3676, 4.9041],
  'Bangkok, Thailand': [13.7563, 100.5018],
  'Seoul, South Korea': [37.5665, 126.9780],
  'Cairo, Egypt': [30.0444, 31.2357],
  'Istanbul, Turkey': [41.0082, 28.9784],
  'Bali, Indonesia': [-8.3405, 115.0920],
  'Cape Town, South Africa': [-33.9249, 18.4241],
  'Jaipur, India': [26.9124, 75.7873],
  'Agra, India': [27.1767, 78.0081],
  'Goa, India': [15.2993, 74.1240],
  'Udaipur, India': [24.5854, 73.7125],
  'Darjeeling, India': [27.0410, 88.2663],
  'Rishikesh, India': [30.0869, 78.2676],
  'Kolkata, India': [22.5726, 88.3639],
  'Chennai, India': [13.0827, 80.2707],
  'Kochi, India': [9.9312, 76.2673],
  'Shimla, India': [31.1048, 77.1734],
  'Manali, India': [32.2396, 77.1887],
  'Leh-Ladakh, India': [34.1526, 77.5771],
  'Munnar, India': [10.0889, 77.0595],
  'Coorg, India': [12.4244, 75.7382]
};

export default function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    country: 'IN', // Default to India
    currency: 'INR', // Default to INR
    interests: [] as string[],
  });

  const [daysDifference, setDaysDifference] = useState<number | null>(null);
  const [featuredDestinations, setFeaturedDestinations] = useState<any[]>([]);

  useEffect(() => {
    // Set featured Indian destinations
    setFeaturedDestinations([
      {
        name: 'Varanasi, India',
        image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
        description: 'Experience the spiritual heart of India with ancient temples and sacred rituals on the banks of the Ganges.'
      },
      {
        name: 'Jaipur, India',
        image: 'https://images.pexels.com/photos/3581368/pexels-photo-3581368.jpeg',
        description: 'Explore the Pink City with its magnificent palaces, forts, and vibrant bazaars.'
      },
      {
        name: 'Goa, India',
        image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg',
        description: 'Relax on beautiful beaches and discover the unique blend of Indian and Portuguese cultures.'
      }
    ]);
  }, []);

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const difference = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      setDaysDifference(difference);
    } else {
      setDaysDifference(null);
    }
  }, [formData.startDate, formData.endDate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'country') {
      const selectedCountry = COUNTRIES.find(c => c.code === value);
      setFormData(prev => ({ 
        ...prev, 
        [name]: value,
        currency: selectedCountry?.currency || 'USD'
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleInterestChange = (interest: string) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      // Show auth modal if not authenticated
      setAuthMode('register');
      setShowAuthModal(true);
      return;
    }
    
    // If authenticated, proceed to planner with map navigation
    handlePlanGeneration();
  };

  const handlePlanGeneration = () => {
    // Navigate to map page with the selected destination
    if (formData.destination && DESTINATION_COORDINATES[formData.destination]) {
      // First navigate to map to show the destination
      navigate('/map', { 
        state: { 
          destination: formData.destination,
          coordinates: DESTINATION_COORDINATES[formData.destination],
          showPlannerAfter: true,
          formData: formData
        } 
      });
      
      // After a brief moment, navigate to planner
      setTimeout(() => {
        navigate('/plan', { state: { formData } });
      }, 2000);
    } else {
      // If no destination coordinates, go directly to planner
      navigate('/plan', { state: { formData } });
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    // After successful auth, proceed with plan generation
    handlePlanGeneration();
  };

  const selectedCountry = COUNTRIES.find(c => c.code === formData.country);
  const selectedCurrency = selectedCountry?.currency || 'INR';

  const getBudgetRangeText = (budget: string) => {
    const range = BUDGET_RECOMMENDATIONS[budget as keyof typeof BUDGET_RECOMMENDATIONS];
    const currency = CURRENCIES[selectedCurrency as keyof typeof CURRENCIES];
    return `${currency.symbol}${Math.round(range.min * currency.rate)}-${currency.symbol}${Math.round(range.max * currency.rate)} per day`;
  };

  const selectedBudgetInfo = formData.budget ? BUDGET_RECOMMENDATIONS[formData.budget as keyof typeof BUDGET_RECOMMENDATIONS] : null;

  const isWithinRecommendedDays = selectedBudgetInfo && daysDifference !== null
    ? daysDifference >= selectedBudgetInfo.recommendedDays.min && daysDifference <= selectedBudgetInfo.recommendedDays.max
    : true;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 lg:pt-40 lg:pb-36">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src="https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Travel background" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/60" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-2xl">
            <h1 className="text-white mb-6 animate-fadeIn">
              Your AI Travel Planner for Perfect Trips
            </h1>
            <p className="text-xl text-gray-100 mb-8 animate-slideUp">
              Personalized itineraries, smart recommendations, and hassle-free planning—all powered by AI.
            </p>
            <div className="flex gap-4">
              <a href="#plan-form" className="btn btn-primary">
                Start Planning
              </a>
              <a href="#features" className="btn btn-outline text-white border-white hover:bg-white/20 hover:text-white">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Planning Form Section */}
      <section id="plan-form" className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="mb-4 text-primary-700">Plan Your Dream Trip</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Tell us your travel preferences, and our AI will create the perfect itinerary tailored just for you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="card p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="country" className="form-label">Select Your Country</label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <Globe size={18} />
                    </div>
                    <select 
                      id="country" 
                      name="country" 
                      value={formData.country} 
                      onChange={handleInputChange}
                      required
                      className="input pl-10"
                    >
                      {COUNTRIES.map(country => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="destination" className="form-label">Destination</label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <MapPin size={18} />
                    </div>
                    <select 
                      id="destination" 
                      name="destination" 
                      value={formData.destination} 
                      onChange={handleInputChange}
                      required
                      className="input pl-10"
                    >
                      <option value="">Select destination</option>
                      {DESTINATIONS.map(destination => (
                        <option key={destination} value={destination}>
                          {destination}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="form-label">Budget Range</label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <DollarSign size={18} />
                    </div>
                    <select 
                      id="budget" 
                      name="budget" 
                      value={formData.budget} 
                      onChange={handleInputChange}
                      required
                      className="input pl-10"
                    >
                      <option value="">Select budget</option>
                      <option value="budget">{getBudgetRangeText('budget')}</option>
                      <option value="moderate">{getBudgetRangeText('moderate')}</option>
                      <option value="luxury">{getBudgetRangeText('luxury')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="startDate" className="form-label">Start Date</label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <Calendar size={18} />
                    </div>
                    <input 
                      type="date" 
                      id="startDate" 
                      name="startDate" 
                      value={formData.startDate} 
                      onChange={handleInputChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="input pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="endDate" className="form-label">End Date</label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-gray-400">
                      <Calendar size={18} />
                    </div>
                    <input 
                      type="date" 
                      id="endDate" 
                      name="endDate" 
                      value={formData.endDate} 
                      onChange={handleInputChange}
                      required
                      min={formData.startDate || new Date().toISOString().split('T')[0]}
                      className="input pl-10"
                    />
                  </div>
                </div>
              </div>

              {selectedBudgetInfo && (
                <div className={`mt-4 p-4 rounded-lg ${
                  isWithinRecommendedDays 
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
                }`}>
                  <h4 className="font-medium mb-1">Budget Recommendations</h4>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span>Recommended stay: {selectedBudgetInfo.recommendedDays.min}-{selectedBudgetInfo.recommendedDays.max} days</span>
                    <span>Daily budget: {getBudgetRangeText(formData.budget)}</span>
                    {daysDifference !== null && !isWithinRecommendedDays && (
                      <p className="w-full text-yellow-600">
                        Note: Your selected duration ({daysDifference} days) is {
                          daysDifference < selectedBudgetInfo.recommendedDays.min ? 'shorter' : 'longer'
                        } than recommended for this budget range.
                      </p>
                    )}
                  </div>
                  <div className="mt-2">
                    <h5 className="font-medium mb-1">Suggested Activities:</h5>
                    <ul className="list-disc list-inside text-sm">
                      {selectedBudgetInfo.additionalPlaces.map((place, index) => (
                        <li key={index}>{place}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <label className="form-label">Interests</label>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(interest => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInterestChange(interest)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        formData.interests.includes(interest)
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auth Notice for Non-Authenticated Users */}
              {!isAuthenticated && (
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center">
                    <UserPlus className="h-5 w-5 text-blue-600 mr-2" />
                    <div>
                      <h4 className="text-sm font-medium text-blue-900">Create Account to Continue</h4>
                      <p className="text-xs text-blue-700 mt-1">
                        Sign up to save your preferences and access your personalized travel plans.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Enhanced Submit Button */}
              <button type="submit" className="btn btn-primary w-full mt-6 py-3 relative overflow-hidden group">
                <div className="flex items-center justify-center">
                  {isAuthenticated ? (
                    <>
                      <Map size={18} className="mr-2" />
                      Generate My Trip Plan & Show Map
                    </>
                  ) : (
                    <>
                      <UserPlus size={18} className="mr-2" />
                      Create Account & Plan Trip
                    </>
                  )}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </button>

              {/* Map Preview Notice */}
              {isAuthenticated && formData.destination && (
                <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center text-sm">
                    <Map className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="text-blue-800">
                      <strong>Preview:</strong> We'll first show you {formData.destination} on the interactive map, then create your personalized itinerary!
                    </span>
                  </div>
                </div>
              )}

              {/* Quick Auth Links */}
              {!isAuthenticated && (
                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('login');
                        setShowAuthModal(true);
                      }}
                      className="text-primary-600 hover:text-primary-500 font-medium underline"
                    >
                      Sign in here
                    </button>
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary-700">How TravelAI Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform makes travel planning simple, personalized, and enjoyable.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="card p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Map className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Itineraries</h3>
              <p className="text-gray-600">
                AI-generated travel plans based on your preferences, optimized for your time and interests.
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-secondary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Budget Optimization</h3>
              <p className="text-gray-600">
                Maximize your travel experience while staying within your budget with smart recommendations.
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plane className="h-6 w-6 text-accent-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Transport & Stay</h3>
              <p className="text-gray-600">
                Find and compare the best options for transportation and accommodation in one place.
              </p>
            </div>

            <div className="card p-6 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Tour Packages</h3>
              <p className="text-gray-600">
                Discover curated tour packages with detailed costs and activities breakdown.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary-700">Popular Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore these trending destinations that travelers love right now.
            </p>
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinations.map(destination => (
              <div key={destination.name} className="card overflow-hidden group">
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={destination.image} 
                    alt={destination.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                  <p className="text-gray-600 mb-4">{destination.description}</p>
                  <a 
                    href="#plan-form" 
                    className="inline-flex items-center font-medium text-primary-600 hover:text-primary-700"
                  >
                    Plan your trip <ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button className="btn btn-outline">
              View All Destinations
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-primary-700">What Travelers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from travelers who planned their dream trips with TravelAI.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Priya Sharma',
                location: 'Mumbai, India',
                avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                quote: 'TravelAI made planning my family trip to Varanasi so simple! The personalized itinerary included all the spiritual sites we wanted to visit, with perfect timing for the Ganga Aarti ceremony.',
                destination: 'Varanasi, India'
              },
              {
                name: 'Raj Patel',
                location: 'Delhi, India',
                avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                quote: 'The budget recommendations were spot-on for my backpacking trip across South India. I appreciated how the app suggested affordable yet authentic local experiences.',
                destination: 'South India'
              },
              {
                name: 'Ananya Gupta',
                location: 'Bangalore, India',
                avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
                quote: 'As a solo female traveler, safety was my priority. TravelAI provided excellent safety tips for each destination and real-time alerts during my journey through Rajasthan.',
                destination: 'Rajasthan, India'
              }
            ].map(testimonial => (
              <div key={testimonial.name} className="card p-6">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="ml-3">
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic mb-3">"{testimonial.quote}"</p>
                <p className="text-sm text-primary-600">Trip to: {testimonial.destination}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="mb-4 text-white">Ready to Start Your Adventure?</h2>
          <p className="max-w-2xl mx-auto mb-8 text-primary-100">
            Create your personalized travel itinerary in minutes with our AI-powered travel planner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#plan-form" className="btn bg-white text-primary-600 hover:bg-gray-100">
              Plan Your Trip Now
            </a>
            {!isAuthenticated && (
              <button
                onClick={() => {
                  setAuthMode('register');
                  setShowAuthModal(true);
                }}
                className="btn btn-outline border-white text-white hover:bg-white/10"
              >
                <UserPlus size={18} className="mr-2" />
                Create Free Account
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </div>
  );
}