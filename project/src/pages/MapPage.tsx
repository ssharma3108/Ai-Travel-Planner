import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Navigation, Search, Layers, Download, Heart, Compass, Route, Clock, Star, ArrowRight } from 'lucide-react';
import { InteractiveMap } from '../components/map/InteractiveMap';

export default function MapPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedDestination, setSelectedDestination] = useState(
    location.state?.destination || 'Paris, France'
  );
  const [showPlannerRedirect, setShowPlannerRedirect] = useState(false);

  // Check if we should show planner after map
  useEffect(() => {
    if (location.state?.showPlannerAfter) {
      setShowPlannerRedirect(true);
      // Auto-redirect to planner after showing the map
      const timer = setTimeout(() => {
        if (location.state?.formData) {
          navigate('/plan', { state: { formData: location.state.formData } });
        }
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [location.state, navigate]);

  // Destination coordinates mapping
  const destinationCoords: Record<string, [number, number]> = {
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
    'Cape Town, South Africa': [-33.9249, 18.4241]
  };

  const currentCoords = destinationCoords[selectedDestination] || [48.8566, 2.3522];

  const handleLocationSelect = (location: any) => {
    console.log('Selected location:', location);
    // Handle location selection (e.g., add to itinerary, show details, etc.)
  };

  const handleProceedToPlanner = () => {
    if (location.state?.formData) {
      navigate('/plan', { state: { formData: location.state.formData } });
    } else {
      navigate('/plan');
    }
  };

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {showPlannerRedirect ? `Exploring ${selectedDestination}` : 'Interactive Travel Map'}
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              {showPlannerRedirect 
                ? `Here's your destination on the map! We'll create your personalized itinerary next.`
                : 'Explore your destination with our comprehensive interactive map featuring real-time location tracking, points of interest, and turn-by-turn directions.'
              }
            </p>
            
            {/* Destination Selector */}
            {!showPlannerRedirect && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <label className="block text-blue-100 text-sm font-medium mb-2">
                  Select Destination
                </label>
                <select
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                  className="bg-white text-gray-900 rounded-lg px-4 py-2 w-full md:w-auto min-w-[250px] focus:ring-2 focus:ring-blue-300 focus:outline-none"
                >
                  {Object.keys(destinationCoords).map(dest => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Planner Redirect Notice */}
            {showPlannerRedirect && (
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-blue-100 mb-2">
                    🗺️ Showing you {selectedDestination} on the interactive map
                  </p>
                  <p className="text-blue-200 text-sm">
                    Automatically redirecting to your personalized itinerary in a few seconds...
                  </p>
                </div>
                <button
                  onClick={handleProceedToPlanner}
                  className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors flex items-center"
                >
                  Continue to Planner
                  <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Features Overview - Only show if not redirecting */}
        {!showPlannerRedirect && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">Real-time Location</h3>
              <p className="text-sm text-gray-600">Track your current location and get live updates</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Points of Interest</h3>
              <p className="text-sm text-gray-600">Discover restaurants, hotels, attractions, and services</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Smart Search</h3>
              <p className="text-sm text-gray-600">Find specific locations and get detailed information</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold mb-2">Offline Maps</h3>
              <p className="text-sm text-gray-600">Download maps for offline access during your trip</p>
            </div>
          </div>
        )}

        {/* Interactive Map */}
        <div className="mb-8">
          <InteractiveMap
            destination={selectedDestination}
            initialCenter={currentCoords}
            initialZoom={13}
            height="600px"
            showControls={true}
            showSearch={true}
            showPOI={true}
            onLocationSelect={handleLocationSelect}
          />
        </div>

        {/* Map Features - Only show if not redirecting */}
        {!showPlannerRedirect && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Compass className="mr-2 text-blue-600" />
                Map Features
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <Layers size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Multiple Map Views</h4>
                    <p className="text-sm text-gray-600">Switch between street, satellite, and terrain views</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <Navigation size={16} className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Turn-by-turn Directions</h4>
                    <p className="text-sm text-gray-600">Get detailed directions to any location</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <Heart size={16} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Save Favorite Places</h4>
                    <p className="text-sm text-gray-600">Bookmark locations for quick access later</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3 mt-1">
                    <Download size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Offline Access</h4>
                    <p className="text-sm text-gray-600">Download maps for use without internet connection</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Route className="mr-2 text-green-600" />
                How to Use
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-1">
                    1
                  </span>
                  <div>
                    <h4 className="font-medium">Enable Location</h4>
                    <p className="text-sm text-gray-600">Allow location access to see your current position on the map</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-1">
                    2
                  </span>
                  <div>
                    <h4 className="font-medium">Search & Explore</h4>
                    <p className="text-sm text-gray-600">Use the search bar to find specific places or browse POI categories</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-1">
                    3
                  </span>
                  <div>
                    <h4 className="font-medium">Save & Navigate</h4>
                    <p className="text-sm text-gray-600">Save interesting locations and get directions when you need them</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-3 mt-1">
                    4
                  </span>
                  <div>
                    <h4 className="font-medium">Download for Offline</h4>
                    <p className="text-sm text-gray-600">Download the map area before traveling to access it offline</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tips - Only show if not redirecting */}
        {!showPlannerRedirect && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Star className="mr-2 text-yellow-500" />
              Pro Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Use satellite view to get a better understanding of the terrain and surroundings</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Save multiple locations to create your own custom tour route</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Download offline maps before traveling to areas with poor internet connectivity</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Use the POI filters to focus on specific types of places you're interested in</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Click on markers to see detailed information and save your favorite spots</span>
              </div>
              <div className="flex items-start">
                <span className="text-blue-600 mr-2">💡</span>
                <span>Use the location button to find nearby attractions and services</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}