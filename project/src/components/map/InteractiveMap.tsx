import { useState, useEffect, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import { 
  MapPin, 
  Navigation, 
  Search, 
  Layers, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Crosshair,
  Star,
  Coffee,
  Utensils,
  Hotel,
  ShoppingBag,
  Fuel,
  Hospital,
  Phone,
  Wifi,
  Car,
  Bus,
  Plane,
  Train,
  Camera,
  Info,
  Route,
  Clock,
  AlertCircle,
  CheckCircle,
  X,
  Download,
  Heart
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { cn } from '../../lib/utils';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: 'poi' | 'restaurant' | 'hotel' | 'transport' | 'service' | 'attraction' | 'favorite';
  description?: string;
  rating?: number;
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: string;
  priceLevel?: number;
  photos?: string[];
}

interface SavedLocation extends MapLocation {
  savedAt: Date;
  notes?: string;
}

interface MapViewType {
  id: string;
  name: string;
  url: string;
  attribution: string;
}

interface InteractiveMapProps {
  destination?: string;
  initialCenter?: [number, number];
  initialZoom?: number;
  height?: string;
  showControls?: boolean;
  showSearch?: boolean;
  showPOI?: boolean;
  onLocationSelect?: (location: MapLocation) => void;
}

const MAP_VIEWS: MapViewType[] = [
  {
    id: 'street',
    name: 'Street',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors'
  },
  {
    id: 'satellite',
    name: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri'
  },
  {
    id: 'terrain',
    name: 'Terrain',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '© OpenTopoMap'
  }
];

const POI_TYPES = [
  { id: 'restaurant', name: 'Restaurants', icon: Utensils, color: 'text-red-600' },
  { id: 'hotel', name: 'Hotels', icon: Hotel, color: 'text-blue-600' },
  { id: 'attraction', name: 'Attractions', icon: Camera, color: 'text-purple-600' },
  { id: 'transport', name: 'Transport', icon: Bus, color: 'text-green-600' },
  { id: 'service', name: 'Services', icon: Phone, color: 'text-orange-600' },
  { id: 'shopping', name: 'Shopping', icon: ShoppingBag, color: 'text-pink-600' }
];

// Sample POI data with real coordinates for major cities
const SAMPLE_POIS: Record<string, MapLocation[]> = {
  'Paris, France': [
    {
      id: '1',
      name: 'Eiffel Tower',
      lat: 48.8584,
      lng: 2.2945,
      type: 'attraction',
      description: 'Iconic iron lattice tower and symbol of Paris',
      rating: 4.6,
      address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris',
      openingHours: '9:30 AM - 11:45 PM'
    },
    {
      id: '2',
      name: 'Le Comptoir du Relais',
      lat: 48.8534,
      lng: 2.3364,
      type: 'restaurant',
      description: 'Traditional French bistro',
      rating: 4.3,
      address: '9 Carrefour de l\'Odéon, 75006 Paris',
      priceLevel: 2
    },
    {
      id: '3',
      name: 'Hotel des Grands Boulevards',
      lat: 48.8719,
      lng: 2.3422,
      type: 'hotel',
      description: 'Boutique hotel in the heart of Paris',
      rating: 4.5,
      address: '17 Boulevard Poissonnière, 75002 Paris'
    },
    {
      id: '4',
      name: 'Châtelet-Les Halles',
      lat: 48.8619,
      lng: 2.3467,
      type: 'transport',
      description: 'Major metro and RER station',
      address: 'Place Marguerite de Navarre, 75001 Paris'
    }
  ],
  'Tokyo, Japan': [
    {
      id: '5',
      name: 'Senso-ji Temple',
      lat: 35.7148,
      lng: 139.7967,
      type: 'attraction',
      description: 'Ancient Buddhist temple in Asakusa',
      rating: 4.6,
      address: '2-3-1 Asakusa, Taito City, Tokyo',
      openingHours: '6:00 AM - 5:00 PM'
    },
    {
      id: '6',
      name: 'Shibuya Crossing',
      lat: 35.6598,
      lng: 139.7006,
      type: 'attraction',
      description: 'Famous scramble crossing',
      rating: 4.5,
      address: 'Shibuya City, Tokyo'
    }
  ],
  'Mumbai, India': [
    {
      id: '7',
      name: 'Gateway of India',
      lat: 18.9220,
      lng: 72.8347,
      type: 'attraction',
      description: 'Historic arch monument',
      rating: 4.5,
      address: 'Apollo Bandar, Colaba, Mumbai'
    },
    {
      id: '8',
      name: 'Marine Drive',
      lat: 18.9439,
      lng: 72.8234,
      type: 'attraction',
      description: 'Scenic waterfront promenade',
      rating: 4.7,
      address: 'Marine Drive, Mumbai'
    }
  ]
};

// Custom marker icons
const createCustomIcon = (type: string, color: string) => {
  const iconHtml = `
    <div style="
      background-color: ${color};
      width: 30px;
      height: 30px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    ">
      <div style="transform: rotate(45deg); color: white; font-size: 14px;">
        ${type === 'restaurant' ? '🍽️' : 
          type === 'hotel' ? '🏨' : 
          type === 'attraction' ? '📸' : 
          type === 'transport' ? '🚌' : 
          type === 'service' ? '📞' : 
          type === 'favorite' ? '❤️' : '📍'}
      </div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30]
  });
};

// Map event handlers
function MapEventHandler({ 
  onLocationFound, 
  onLocationError 
}: { 
  onLocationFound: (e: any) => void;
  onLocationError: (e: any) => void;
}) {
  useMapEvents({
    locationfound: onLocationFound,
    locationerror: onLocationError,
  });
  return null;
}

// Map controls component
function MapControls({ 
  map, 
  currentView, 
  onViewChange, 
  onLocateUser, 
  onResetView,
  isLocating 
}: {
  map: L.Map | null;
  currentView: string;
  onViewChange: (view: string) => void;
  onLocateUser: () => void;
  onResetView: () => void;
  isLocating: boolean;
}) {
  const handleZoomIn = () => map?.zoomIn();
  const handleZoomOut = () => map?.zoomOut();

  return (
    <div className="absolute top-4 right-4 z-[1000] space-y-2">
      {/* Map View Selector */}
      <div className="bg-white rounded-lg shadow-lg p-2">
        <div className="flex items-center space-x-1">
          <Layers size={16} className="text-gray-600" />
          <select
            value={currentView}
            onChange={(e) => onViewChange(e.target.value)}
            className="text-sm border-none outline-none bg-transparent"
          >
            {MAP_VIEWS.map(view => (
              <option key={view.id} value={view.id}>
                {view.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="bg-white rounded-lg shadow-lg">
        <button
          onClick={handleZoomIn}
          className="block w-full p-2 hover:bg-gray-100 transition-colors border-b border-gray-200"
          title="Zoom In"
        >
          <ZoomIn size={16} className="mx-auto text-gray-600" />
        </button>
        <button
          onClick={handleZoomOut}
          className="block w-full p-2 hover:bg-gray-100 transition-colors"
          title="Zoom Out"
        >
          <ZoomOut size={16} className="mx-auto text-gray-600" />
        </button>
      </div>

      {/* Location Controls */}
      <div className="bg-white rounded-lg shadow-lg">
        <button
          onClick={onLocateUser}
          disabled={isLocating}
          className="block w-full p-2 hover:bg-gray-100 transition-colors border-b border-gray-200 disabled:opacity-50"
          title="Find My Location"
        >
          {isLocating ? (
            <div className="animate-spin mx-auto">
              <Navigation size={16} className="text-blue-600" />
            </div>
          ) : (
            <Crosshair size={16} className="mx-auto text-gray-600" />
          )}
        </button>
        <button
          onClick={onResetView}
          className="block w-full p-2 hover:bg-gray-100 transition-colors"
          title="Reset View"
        >
          <RotateCcw size={16} className="mx-auto text-gray-600" />
        </button>
      </div>
    </div>
  );
}

export function InteractiveMap({
  destination = 'Paris, France',
  initialCenter = [48.8566, 2.3522], // Paris coordinates
  initialZoom = 13,
  height = '500px',
  showControls = true,
  showSearch = true,
  showPOI = true,
  onLocationSelect
}: InteractiveMapProps) {
  const [map, setMap] = useState<L.Map | null>(null);
  const [currentView, setCurrentView] = useState('street');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MapLocation[]>([]);
  const [selectedPOITypes, setSelectedPOITypes] = useState<string[]>(['restaurant', 'attraction', 'hotel']);
  const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);
  const [showSavedLocations, setShowSavedLocations] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [showDirections, setShowDirections] = useState(false);
  const [routeInfo, setRouteInfo] = useState<any>(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    type: 'success' | 'error' | 'info';
    message: string;
  }>>([]);

  const mapRef = useRef<L.Map | null>(null);

  // Initialize map
  useEffect(() => {
    if (map) {
      mapRef.current = map;
    }
  }, [map]);

  // Load saved locations from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('travelai-saved-locations');
    if (saved) {
      try {
        setSavedLocations(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading saved locations:', error);
      }
    }
  }, []);

  // Save locations to localStorage
  useEffect(() => {
    localStorage.setItem('travelai-saved-locations', JSON.stringify(savedLocations));
  }, [savedLocations]);

  const addNotification = useCallback((type: 'success' | 'error' | 'info', message: string) => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  }, []);

  const handleLocationFound = useCallback((e: any) => {
    setUserLocation([e.latlng.lat, e.latlng.lng]);
    setIsLocating(false);
    addNotification('success', 'Location found successfully!');
  }, [addNotification]);

  const handleLocationError = useCallback((e: any) => {
    setIsLocating(false);
    addNotification('error', 'Unable to find your location. Please check your location settings.');
    console.error('Location error:', e.message);
  }, [addNotification]);

  const locateUser = useCallback(() => {
    if (!map) return;
    
    setIsLocating(true);
    map.locate({ setView: true, maxZoom: 16 });
  }, [map]);

  const resetView = useCallback(() => {
    if (!map) return;
    map.setView(initialCenter, initialZoom);
  }, [map, initialCenter, initialZoom]);

  const handleViewChange = useCallback((viewId: string) => {
    setCurrentView(viewId);
  }, []);

  // Search functionality
  const handleSearch = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      // Get POIs for current destination
      const destinationPOIs = SAMPLE_POIS[destination] || [];
      const results = destinationPOIs.filter(poi => 
        poi.name.toLowerCase().includes(query.toLowerCase()) ||
        poi.description?.toLowerCase().includes(query.toLowerCase()) ||
        poi.address?.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      addNotification('error', 'Search failed. Please try again.');
    }
  }, [destination, addNotification]);

  const selectSearchResult = useCallback((location: MapLocation) => {
    if (!map) return;
    
    map.setView([location.lat, location.lng], 16);
    setSelectedLocation(location);
    setSearchResults([]);
    setSearchQuery('');
    onLocationSelect?.(location);
  }, [map, onLocationSelect]);

  const saveLocation = useCallback((location: MapLocation) => {
    const savedLocation: SavedLocation = {
      ...location,
      savedAt: new Date(),
      notes: ''
    };
    
    setSavedLocations(prev => {
      const exists = prev.find(l => l.id === location.id);
      if (exists) {
        addNotification('info', 'Location already saved!');
        return prev;
      }
      addNotification('success', 'Location saved successfully!');
      return [...prev, savedLocation];
    });
  }, [addNotification]);

  const removeSavedLocation = useCallback((locationId: string) => {
    setSavedLocations(prev => prev.filter(l => l.id !== locationId));
    addNotification('success', 'Location removed from saved list.');
  }, [addNotification]);

  const getDirections = useCallback(async (from: [number, number], to: [number, number]) => {
    try {
      // Calculate straight-line distance
      const distance = calculateDistance(from[0], from[1], to[0], to[1]);
      const estimatedTime = Math.round(distance * 2); // Rough estimate: 2 minutes per km
      
      setRouteInfo({
        distance: distance.toFixed(1),
        duration: estimatedTime,
        steps: [
          'Head towards your destination',
          `Continue for ${distance.toFixed(1)} km`,
          'You have arrived at your destination'
        ]
      });
      setShowDirections(true);
      addNotification('success', 'Directions calculated!');
    } catch (error) {
      console.error('Directions error:', error);
      addNotification('error', 'Unable to get directions. Please try again.');
    }
  }, [addNotification]);

  const downloadOfflineMap = useCallback(async () => {
    setDownloadProgress(0);
    addNotification('info', 'Starting offline map download...');
    
    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsOfflineMode(true);
          addNotification('success', 'Offline map downloaded successfully!');
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }, [addNotification]);

  // Get POIs for current destination
  const currentPOIs = SAMPLE_POIS[destination] || [];
  const filteredPOIs = currentPOIs.filter(poi => selectedPOITypes.includes(poi.type));

  const currentMapView = MAP_VIEWS.find(view => view.id === currentView) || MAP_VIEWS[0];

  return (
    <div className="relative w-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Interactive Map</h3>
            <p className="text-blue-100 text-sm">{destination}</p>
          </div>
          <div className="flex items-center space-x-2">
            {isOfflineMode && (
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Offline Ready
              </span>
            )}
            <button
              onClick={downloadOfflineMap}
              disabled={downloadProgress > 0 && downloadProgress < 100}
              className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-colors"
              title="Download Offline Map"
            >
              <Download size={16} />
            </button>
          </div>
        </div>

        {downloadProgress > 0 && downloadProgress < 100 && (
          <div className="mt-2">
            <div className="bg-white/20 rounded-full h-2">
              <div 
                className="bg-white h-2 rounded-full transition-all duration-300"
                style={{ width: `${downloadProgress}%` }}
              />
            </div>
            <p className="text-xs text-blue-100 mt-1">Downloading... {downloadProgress}%</p>
          </div>
        )}
      </div>

      {/* Search Bar */}
      {showSearch && (
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                handleSearch(e.target.value);
              }}
              placeholder="Search for places, restaurants, hotels..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="absolute top-full left-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg z-[1001] max-h-60 overflow-y-auto">
              {searchResults.map(result => (
                <button
                  key={result.id}
                  onClick={() => selectSearchResult(result)}
                  className="w-full text-left p-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center">
                    <MapPin size={16} className="text-gray-400 mr-2 flex-shrink-0" />
                    <div>
                      <p className="font-medium">{result.name}</p>
                      <p className="text-sm text-gray-600">{result.address}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* POI Filters */}
      {showPOI && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium">Points of Interest</h4>
            <button
              onClick={() => setShowSavedLocations(!showSavedLocations)}
              className="flex items-center text-sm text-blue-600 hover:text-blue-700"
            >
              <Heart size={14} className="mr-1" />
              Saved ({savedLocations.length})
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {POI_TYPES.map(type => {
              const Icon = type.icon;
              const isSelected = selectedPOITypes.includes(type.id);
              return (
                <button
                  key={type.id}
                  onClick={() => {
                    setSelectedPOITypes(prev => 
                      isSelected 
                        ? prev.filter(t => t !== type.id)
                        : [...prev, type.id]
                    );
                  }}
                  className={cn(
                    'flex items-center px-3 py-1.5 rounded-full text-sm transition-colors',
                    isSelected
                      ? 'bg-blue-100 text-blue-800 border border-blue-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  )}
                >
                  <Icon size={14} className={cn('mr-1', type.color)} />
                  {type.name}
                </button>
              );
            })}
          </div>

          {/* Saved Locations */}
          {showSavedLocations && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <h5 className="font-medium mb-2">Saved Locations</h5>
              {savedLocations.length === 0 ? (
                <p className="text-sm text-gray-500">No saved locations yet</p>
              ) : (
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {savedLocations.map(location => (
                    <div key={location.id} className="flex items-center justify-between bg-white p-2 rounded">
                      <button
                        onClick={() => selectSearchResult(location)}
                        className="flex-1 text-left"
                      >
                        <p className="font-medium text-sm">{location.name}</p>
                        <p className="text-xs text-gray-500">{location.address}</p>
                      </button>
                      <button
                        onClick={() => removeSavedLocation(location.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Map Container */}
      <div className="relative" style={{ height }}>
        <MapContainer
          center={initialCenter}
          zoom={initialZoom}
          style={{ height: '100%', width: '100%' }}
          ref={setMap}
        >
          <TileLayer
            url={currentMapView.url}
            attribution={currentMapView.attribution}
          />

          <MapEventHandler
            onLocationFound={handleLocationFound}
            onLocationError={handleLocationError}
          />

          {/* User Location Marker */}
          {userLocation && (
            <Marker
              position={userLocation}
              icon={L.divIcon({
                html: `
                  <div style="
                    background-color: #3b82f6;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    border: 3px solid white;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                  "></div>
                `,
                className: 'user-location-marker',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
              })}
            >
              <Popup>
                <div className="text-center">
                  <p className="font-medium">Your Location</p>
                  <p className="text-sm text-gray-600">
                    {userLocation[0].toFixed(6)}, {userLocation[1].toFixed(6)}
                  </p>
                </div>
              </Popup>
            </Marker>
          )}

          {/* POI Markers */}
          {filteredPOIs.map(poi => (
            <Marker
              key={poi.id}
              position={[poi.lat, poi.lng]}
              icon={createCustomIcon(poi.type, 
                poi.type === 'restaurant' ? '#ef4444' :
                poi.type === 'hotel' ? '#3b82f6' :
                poi.type === 'attraction' ? '#8b5cf6' :
                poi.type === 'transport' ? '#10b981' :
                poi.type === 'service' ? '#f59e0b' : '#6b7280'
              )}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <h4 className="font-semibold mb-2">{poi.name}</h4>
                  {poi.description && (
                    <p className="text-sm text-gray-600 mb-2">{poi.description}</p>
                  )}
                  {poi.rating && (
                    <div className="flex items-center mb-2">
                      <Star size={14} className="text-yellow-400 fill-current mr-1" />
                      <span className="text-sm font-medium">{poi.rating}</span>
                    </div>
                  )}
                  {poi.address && (
                    <p className="text-xs text-gray-500 mb-2">{poi.address}</p>
                  )}
                  {poi.openingHours && (
                    <p className="text-xs text-gray-500 mb-3">
                      <Clock size={12} className="inline mr-1" />
                      {poi.openingHours}
                    </p>
                  )}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => saveLocation(poi)}
                      className="flex-1 bg-blue-600 text-white text-xs py-1 px-2 rounded hover:bg-blue-700"
                    >
                      <Heart size={12} className="inline mr-1" />
                      Save
                    </button>
                    {userLocation && (
                      <button
                        onClick={() => getDirections(userLocation, [poi.lat, poi.lng])}
                        className="flex-1 bg-green-600 text-white text-xs py-1 px-2 rounded hover:bg-green-700"
                      >
                        <Route size={12} className="inline mr-1" />
                        Directions
                      </button>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Saved Location Markers */}
          {savedLocations.map(location => (
            <Marker
              key={`saved-${location.id}`}
              position={[location.lat, location.lng]}
              icon={createCustomIcon('favorite', '#ef4444')}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <h4 className="font-semibold mb-2">{location.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{location.description}</p>
                  <p className="text-xs text-gray-500 mb-2">
                    Saved on {location.savedAt.toLocaleDateString()}
                  </p>
                  <button
                    onClick={() => removeSavedLocation(location.id)}
                    className="w-full bg-red-600 text-white text-xs py-1 px-2 rounded hover:bg-red-700"
                  >
                    Remove from Saved
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Map Controls */}
        {showControls && (
          <MapControls
            map={map}
            currentView={currentView}
            onViewChange={handleViewChange}
            onLocateUser={locateUser}
            onResetView={resetView}
            isLocating={isLocating}
          />
        )}
      </div>

      {/* Directions Panel */}
      {showDirections && routeInfo && (
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-lg p-4 z-[1000]">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">Directions</h4>
            <button
              onClick={() => setShowDirections(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={16} />
            </button>
          </div>
          <div className="flex items-center space-x-4 mb-3 text-sm">
            <div className="flex items-center">
              <Route size={14} className="mr-1 text-blue-600" />
              <span>{routeInfo.distance} km</span>
            </div>
            <div className="flex items-center">
              <Clock size={14} className="mr-1 text-green-600" />
              <span>{routeInfo.duration} min</span>
            </div>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {routeInfo.steps.map((step: string, index: number) => (
              <div key={index} className="flex items-start text-sm">
                <span className="bg-blue-100 text-blue-800 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-2 mt-0.5">
                  {index + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      <div className="absolute top-20 right-4 z-[1001] space-y-2">
        {notifications.map(notification => (
          <div
            key={notification.id}
            className={cn(
              'flex items-center p-3 rounded-lg shadow-lg text-white text-sm max-w-xs',
              notification.type === 'success' && 'bg-green-600',
              notification.type === 'error' && 'bg-red-600',
              notification.type === 'info' && 'bg-blue-600'
            )}
          >
            {notification.type === 'success' && <CheckCircle size={16} className="mr-2 flex-shrink-0" />}
            {notification.type === 'error' && <AlertCircle size={16} className="mr-2 flex-shrink-0" />}
            {notification.type === 'info' && <Info size={16} className="mr-2 flex-shrink-0" />}
            <span>{notification.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Utility function to calculate distance between two points
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}