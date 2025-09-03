import { useState } from 'react';
import { Plane, Car, Train, Bus, Hotel, Filter, MapPin, DollarSign, Star } from 'lucide-react';
import { cn, formatCurrency } from '../lib/utils';

// Sample data for transport options
const TRANSPORT_OPTIONS = [
  {
    id: 1,
    type: 'flight',
    name: 'Premium Economy',
    provider: 'Air France',
    origin: 'New York (JFK)',
    destination: 'Paris (CDG)',
    departureTime: '08:45 AM',
    arrivalTime: '10:25 PM',
    duration: '7h 40m',
    price: 649,
    amenities: ['Meals', 'Extra legroom', 'USB ports'],
    image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 2,
    type: 'flight',
    name: 'Economy Class',
    provider: 'Delta Airlines',
    origin: 'New York (JFK)',
    destination: 'Paris (CDG)',
    departureTime: '09:30 AM',
    arrivalTime: '11:15 PM',
    duration: '7h 45m',
    price: 542,
    amenities: ['In-flight entertainment', 'Meals', 'WiFi available'],
    image: 'https://images.pexels.com/photos/46148/aircraft-jet-landing-cloud-46148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 3,
    type: 'train',
    name: 'First Class',
    provider: 'Eurostar',
    origin: 'London (St Pancras)',
    destination: 'Paris (Gare du Nord)',
    departureTime: '10:30 AM',
    arrivalTime: '01:47 PM',
    duration: '2h 17m',
    price: 195,
    amenities: ['Spacious seats', 'Meal service', 'Free WiFi'],
    image: 'https://images.pexels.com/photos/1183856/pexels-photo-1183856.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 4,
    type: 'car',
    name: 'Economy',
    provider: 'Hertz',
    origin: 'Paris CDG Airport',
    destination: 'Self-drive',
    details: 'Renault Clio or similar',
    duration: 'Unlimited',
    price: 35,
    priceLabel: 'per day',
    amenities: ['Unlimited mileage', 'Theft protection', 'Collision damage waiver'],
    image: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
];

// Sample data for accommodation options
const ACCOMMODATION_OPTIONS = [
  {
    id: 1,
    name: 'Grand Hôtel du Palais Royal',
    type: 'luxury',
    location: 'Near Louvre Museum, Paris',
    price: 420,
    priceLabel: 'per night',
    rating: 4.9,
    reviewCount: 352,
    amenities: ['Free WiFi', 'Spa', 'Restaurant', 'Room Service', 'Concierge'],
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 2,
    name: 'Citadines Tour Eiffel Paris',
    type: 'moderate',
    location: 'Near Eiffel Tower, Paris',
    price: 185,
    priceLabel: 'per night',
    rating: 4.5,
    reviewCount: 421,
    amenities: ['Free WiFi', 'Kitchenette', 'Air conditioning', 'Laundry facilities'],
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 3,
    name: 'Generator Paris Hostel',
    type: 'budget',
    location: 'Near Canal Saint-Martin, Paris',
    price: 45,
    priceLabel: 'per night',
    rating: 4.3,
    reviewCount: 1205,
    amenities: ['Free WiFi', 'Bar', 'Shared kitchen', '24h reception'],
    image: 'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 4,
    name: 'Hôtel La Nouvelle République',
    type: 'moderate',
    location: '11th arr., Paris',
    price: 148,
    priceLabel: 'per night',
    rating: 4.7,
    reviewCount: 542,
    amenities: ['Free WiFi', 'Air conditioning', 'Soundproof rooms', 'Contactless check-in'],
    image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
];

export default function TransportPage() {
  const [activeTab, setActiveTab] = useState<'transport' | 'accommodation'>('transport');
  const [transportType, setTransportType] = useState<string>('all');
  const [accommodationType, setAccommodationType] = useState<string>('all');
  
  // Filtered options based on selected types
  const filteredTransport = transportType === 'all' 
    ? TRANSPORT_OPTIONS 
    : TRANSPORT_OPTIONS.filter(option => option.type === transportType);
    
  const filteredAccommodation = accommodationType === 'all'
    ? ACCOMMODATION_OPTIONS
    : ACCOMMODATION_OPTIONS.filter(option => option.type === accommodationType);

  const getTransportIcon = (type: string) => {
    switch(type) {
      case 'flight': return <Plane className="h-5 w-5" />;
      case 'train': return <Train className="h-5 w-5" />;
      case 'car': return <Car className="h-5 w-5" />;
      case 'bus': return <Bus className="h-5 w-5" />;
      default: return <Plane className="h-5 w-5" />;
    }
  };

  return (
    <div className="pt-20 pb-16">
      <div className="bg-primary-600 text-white py-10">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Transport & Accommodation</h1>
          <p className="max-w-2xl">
            Find the best options to travel to your destination and comfortable places to stay during your trip.
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={cn(
              "py-3 px-6 font-medium text-sm focus:outline-none",
              activeTab === 'transport' 
                ? "border-b-2 border-primary-600 text-primary-600" 
                : "text-gray-500 hover:text-gray-700"
            )}
            onClick={() => setActiveTab('transport')}
          >
            Transport Options
          </button>
          <button
            className={cn(
              "py-3 px-6 font-medium text-sm focus:outline-none",
              activeTab === 'accommodation' 
                ? "border-b-2 border-primary-600 text-primary-600" 
                : "text-gray-500 hover:text-gray-700"
            )}
            onClick={() => setActiveTab('accommodation')}
          >
            Accommodation
          </button>
        </div>
        
        {activeTab === 'transport' && (
          <>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex items-center mb-4">
                <Filter size={18} className="text-primary-600 mr-2" />
                <h2 className="text-lg font-semibold">Transport Options</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="form-label">Type</label>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => setTransportType('all')} 
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors",
                        transportType === 'all'
                          ? "bg-primary-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                    >
                      All
                    </button>
                    <button 
                      onClick={() => setTransportType('flight')} 
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors",
                        transportType === 'flight'
                          ? "bg-primary-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                    >
                      <Plane size={14} />
                      Flights
                    </button>
                    <button 
                      onClick={() => setTransportType('train')} 
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors",
                        transportType === 'train'
                          ? "bg-primary-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                    >
                      <Train size={14} />
                      Trains
                    </button>
                    <button 
                      onClick={() => setTransportType('car')} 
                      className={cn(
                        "flex items-center gap-1 px-3 py-1.5 rounded-full text-sm transition-colors",
                        transportType === 'car'
                          ? "bg-primary-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                    >
                      <Car size={14} />
                      Cars
                    </button>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="origin" className="form-label">Origin</label>
                  <input id="origin" type="text" placeholder="From where?" className="input" />
                </div>
                
                <div>
                  <label htmlFor="destination" className="form-label">Destination</label>
                  <input id="destination" type="text" placeholder="To where?" className="input" />
                </div>
                
                <div>
                  <label htmlFor="date" className="form-label">Travel Date</label>
                  <input id="date" type="date" className="input" />
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <button className="btn btn-primary">Search Options</button>
              </div>
            </div>
            
            <div className="space-y-6">
              {filteredTransport.map(option => (
                <div key={option.id} className="card p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/4">
                      <div className="relative h-48 md:h-full rounded-lg overflow-hidden">
                        <img 
                          src={option.image} 
                          alt={option.name} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-primary-600 p-1.5 rounded-full">
                          {getTransportIcon(option.type)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:w-2/4">
                      <div className="flex items-center text-xs text-primary-600 font-medium mb-2">
                        {option.type === 'flight' && 'Flight'}
                        {option.type === 'train' && 'Train'}
                        {option.type === 'car' && 'Car Rental'}
                        {option.type === 'bus' && 'Bus'}
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2">{option.name}</h3>
                      <p className="text-gray-500 mb-1">{option.provider}</p>
                      
                      <div className="mt-4 mb-2">
                        <div className="flex items-center">
                          <MapPin size={16} className="text-gray-400 mr-1" />
                          <div className="flex items-center">
                            <span className="text-gray-900 font-medium">{option.origin}</span>
                            <span className="mx-2">→</span>
                            <span className="text-gray-900 font-medium">{option.destination}</span>
                          </div>
                        </div>
                        
                        {(option.type === 'flight' || option.type === 'train') && (
                          <div className="flex flex-wrap items-center mt-3">
                            <div className="mr-4">
                              <span className="text-sm text-gray-500">Departure</span>
                              <p className="font-medium">{option.departureTime}</p>
                            </div>
                            <div className="mr-4">
                              <span className="text-sm text-gray-500">Arrival</span>
                              <p className="font-medium">{option.arrivalTime}</p>
                            </div>
                            <div>
                              <span className="text-sm text-gray-500">Duration</span>
                              <p className="font-medium">{option.duration}</p>
                            </div>
                          </div>
                        )}
                        
                        {option.type === 'car' && (
                          <div className="mt-3">
                            <p className="font-medium">{option.details}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4">
                        <h4 className="text-sm font-medium mb-1">Amenities</h4>
                        <div className="flex flex-wrap gap-2">
                          {option.amenities.map((amenity, idx) => (
                            <span 
                              key={idx} 
                              className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-xs"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="md:w-1/4 flex flex-col justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{option.priceLabel || 'per person'}</p>
                        <p className="text-2xl font-semibold">{formatCurrency(option.price)}</p>
                        
                        <button className="btn btn-primary w-full mt-3">
                          Select
                        </button>
                        <button className="btn btn-outline w-full mt-2">
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        
        {activeTab === 'accommodation' && (
          <>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex items-center mb-4">
                <Filter size={18} className="text-primary-600 mr-2" />
                <h2 className="text-lg font-semibold">Find Accommodation</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <label htmlFor="location" className="form-label">Destination</label>
                  <input id="location" type="text" placeholder="Where are you going?" className="input" />
                </div>
                
                <div>
                  <label htmlFor="check-in" className="form-label">Check-in</label>
                  <input id="check-in" type="date" className="input" />
                </div>
                
                <div>
                  <label htmlFor="check-out" className="form-label">Check-out</label>
                  <input id="check-out" type="date" className="input" />
                </div>
                
                <div>
                  <label htmlFor="accommodation-type" className="form-label">Type</label>
                  <select 
                    id="accommodation-type" 
                    value={accommodationType} 
                    onChange={(e) => setAccommodationType(e.target.value)}
                    className="input"
                  >
                    <option value="all">All Types</option>
                    <option value="luxury">Luxury</option>
                    <option value="moderate">Mid-range</option>
                    <option value="budget">Budget</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <button className="btn btn-primary w-full">
                    Search
                  </button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredAccommodation.map(option => (
                <div key={option.id} className="card overflow-hidden">
                  <div className="relative h-64">
                    <img 
                      src={option.image} 
                      alt={option.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      {option.type === 'luxury' && (
                        <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          Luxury
                        </span>
                      )}
                      {option.type === 'budget' && (
                        <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          Budget-friendly
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-semibold">{option.name}</h3>
                      <div className="flex items-center">
                        <Star size={14} className="text-yellow-400 fill-current" />
                        <span className="ml-1 font-medium">{option.rating}</span>
                        <span className="text-sm text-gray-500 ml-1">({option.reviewCount})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-gray-500 mb-4">
                      <MapPin size={16} className="mr-1" />
                      <span className="text-sm">{option.location}</span>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-medium mb-2">Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {option.amenities.map((amenity, idx) => (
                          <span 
                            key={idx} 
                            className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-xs"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap justify-between items-end mt-4 pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm text-gray-500">{option.priceLabel}</p>
                        <p className="text-2xl font-semibold">{formatCurrency(option.price)}</p>
                      </div>
                      
                      <button className="btn btn-primary">
                        View Rooms
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <button className="btn btn-outline">
                Load More Options
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}