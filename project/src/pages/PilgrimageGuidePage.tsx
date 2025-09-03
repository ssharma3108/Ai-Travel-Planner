import { useState } from 'react';
import { MapPin, Calendar, Clock, Users, Star, Filter, Search, Heart, Camera, Book } from 'lucide-react';
import { PILGRIMAGE_CITIES, PILGRIMAGE_PACKAGES, PilgrimageCity, PilgrimagePackage } from '../data/pilgrimageData';
import { formatCurrency } from '../lib/utils';
import { BookingModal } from '../components/booking/BookingModal';

export default function PilgrimageGuidePage() {
  const [activeTab, setActiveTab] = useState<'cities' | 'packages'>('cities');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<PilgrimageCity | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PilgrimagePackage | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Filter cities
  const filteredCities = PILGRIMAGE_CITIES.filter(city => {
    const matchesCategory = selectedCategory === 'all' || city.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || city.difficulty === selectedDifficulty;
    const matchesSearch = city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         city.state.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  // Filter packages
  const filteredPackages = PILGRIMAGE_PACKAGES.filter(pkg => {
    const matchesCategory = selectedCategory === 'all' || 
                           pkg.category === selectedCategory ||
                           pkg.cities.some(cityId => {
                             const city = PILGRIMAGE_CITIES.find(c => c.id === cityId);
                             return city?.category === selectedCategory;
                           });
    const matchesDifficulty = selectedDifficulty === 'all' || pkg.difficulty === selectedDifficulty;
    const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pkg.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const handleBookPackage = (pkg: PilgrimagePackage) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 30);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + pkg.duration);

    setSelectedPackage({
      destination: pkg.cities.map(cityId => 
        PILGRIMAGE_CITIES.find(c => c.id === cityId)?.name
      ).join(', '),
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      totalPrice: pkg.price,
      packageName: pkg.title,
      duration: pkg.duration
    } as any);
    setShowBookingModal(true);
  };

  const categories = [
    { id: 'all', label: 'All Faiths', icon: '🕉️' },
    { id: 'hindu', label: 'Hindu', icon: '🕉️' },
    { id: 'buddhist', label: 'Buddhist', icon: '☸️' },
    { id: 'sikh', label: 'Sikh', icon: '☬' },
    { id: 'islamic', label: 'Islamic', icon: '☪️' },
    { id: 'jain', label: 'Jain', icon: '🤲' },
    { id: 'christian', label: 'Christian', icon: '✝️' },
    { id: 'multi-faith', label: 'Multi-Faith', icon: '🤝' }
  ];

  const difficulties = [
    { id: 'all', label: 'All Levels' },
    { id: 'easy', label: 'Easy' },
    { id: 'moderate', label: 'Moderate' },
    { id: 'challenging', label: 'Challenging' }
  ];

  return (
    <div className="pt-20 pb-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sacred Pilgrimage Guide to India
            </h1>
            <p className="text-xl text-orange-100 mb-8">
              Discover the spiritual heart of India through its most sacred cities and temples. 
              Experience divine blessings, ancient traditions, and profound spiritual awakening.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <MapPin size={16} className="mr-2" />
                50+ Sacred Cities
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Heart size={16} className="mr-2" />
                All Faiths Welcome
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Book size={16} className="mr-2" />
                Ancient Wisdom
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 mb-8">
          <button
            onClick={() => setActiveTab('cities')}
            className={`py-3 px-6 font-medium text-sm transition-colors ${
              activeTab === 'cities'
                ? 'border-b-2 border-orange-600 text-orange-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Sacred Cities Guide
          </button>
          <button
            onClick={() => setActiveTab('packages')}
            className={`py-3 px-6 font-medium text-sm transition-colors ${
              activeTab === 'packages'
                ? 'border-b-2 border-orange-600 text-orange-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Pilgrimage Packages
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter size={18} className="text-orange-600 mr-2" />
            <h2 className="text-lg font-semibold">Filters</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Search */}
            <div>
              <label className="form-label">Search</label>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search cities or packages..."
                  className="input pl-10"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="form-label">Faith/Religion</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="form-label">Difficulty Level</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="input"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty.id} value={difficulty.id}>
                    {difficulty.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'cities' ? (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Sacred Pilgrimage Cities</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Explore India's most revered pilgrimage destinations, each with its unique spiritual significance, 
                ancient traditions, and divine blessings. From the ghats of Varanasi to the golden temple of Amritsar.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredCities.map(city => (
                <div key={city.id} className="card overflow-hidden group cursor-pointer" onClick={() => setSelectedCity(city)}>
                  <div className="relative h-64">
                    <img 
                      src={city.image} 
                      alt={city.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                        city.category === 'hindu' ? 'bg-orange-500' :
                        city.category === 'buddhist' ? 'bg-yellow-500' :
                        city.category === 'sikh' ? 'bg-blue-500' :
                        city.category === 'islamic' ? 'bg-green-500' :
                        'bg-purple-500'
                      }`}>
                        {city.category.charAt(0).toUpperCase() + city.category.slice(1)}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${
                        city.difficulty === 'easy' ? 'bg-green-500' :
                        city.difficulty === 'moderate' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        {city.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold">{city.name}</h3>
                        <p className="text-gray-600 flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {city.state}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Duration</p>
                        <p className="font-medium">{city.duration}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                      {city.religiousSignificance}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Primary Deities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {city.primaryDeities.slice(0, 3).map((deity, idx) => (
                          <span key={idx} className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
                            {deity}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-600">
                        <Clock size={14} className="inline mr-1" />
                        Best: {city.bestTimeToVisit.months}
                      </div>
                      <button className="text-orange-600 hover:text-orange-700 font-medium text-sm">
                        Learn More →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Devotional Pilgrimage Packages</h2>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Carefully curated spiritual journeys that combine multiple sacred destinations, 
                expert guidance, and authentic experiences for a transformative pilgrimage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredPackages.map(pkg => (
                <div key={pkg.id} className="card overflow-hidden group">
                  <div className="relative h-64">
                    <img 
                      src={pkg.image} 
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        {pkg.duration} Days
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${
                        pkg.difficulty === 'easy' ? 'bg-green-500' :
                        pkg.difficulty === 'moderate' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}>
                        {pkg.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-xl font-bold">{pkg.title}</h3>
                        <p className="text-gray-600 text-sm">{pkg.spiritualTheme}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-orange-600">
                          {formatCurrency(pkg.price, 'INR')}
                        </p>
                        <p className="text-xs text-gray-500">per person</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 text-sm mb-4 line-clamp-3">
                      {pkg.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Destinations:</h4>
                      <div className="flex flex-wrap gap-2">
                        {pkg.cities.map(cityId => {
                          const city = PILGRIMAGE_CITIES.find(c => c.id === cityId);
                          return city ? (
                            <span key={cityId} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                              {city.name}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-medium mb-2">Highlights:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-orange-500 mr-2">•</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center text-sm text-gray-600">
                        <Users size={14} className="mr-1" />
                        {pkg.groupSize}
                      </div>
                      <button 
                        onClick={() => handleBookPackage(pkg)}
                        className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors font-medium"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* City Detail Modal */}
        {selectedCity && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative h-64">
                <img 
                  src={selectedCity.image} 
                  alt={selectedCity.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedCity(null)}
                  className="absolute top-4 right-4 bg-white/90 text-gray-800 p-2 rounded-full hover:bg-white"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-4 text-white">
                  <h2 className="text-3xl font-bold">{selectedCity.name}</h2>
                  <p className="text-lg">{selectedCity.state}</p>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Religious Significance */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Religious Significance</h3>
                  <p className="text-gray-700">{selectedCity.religiousSignificance}</p>
                </div>

                {/* Historical Importance */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Historical Importance</h3>
                  <p className="text-gray-700">{selectedCity.historicalImportance}</p>
                </div>

                {/* Major Sites */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Major Sacred Sites</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedCity.majorSites.map((site, idx) => (
                      <div key={idx} className="border rounded-lg p-4">
                        <h4 className="font-semibold">{site.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">{site.description}</p>
                        <p className="text-sm text-orange-600">{site.significance}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Festivals */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Major Festivals</h3>
                  <div className="space-y-3">
                    {selectedCity.majorFestivals.map((festival, idx) => (
                      <div key={idx} className="border-l-4 border-orange-500 pl-4">
                        <h4 className="font-semibold">{festival.name}</h4>
                        <p className="text-sm text-gray-600">{festival.period}</p>
                        <p className="text-sm">{festival.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customs and Rituals */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-3">Unique Customs</h3>
                    <ul className="space-y-2">
                      {selectedCity.uniqueCustoms.map((custom, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-orange-500 mr-2">•</span>
                          <span className="text-sm">{custom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-3">Sacred Rituals</h3>
                    <ul className="space-y-2">
                      {selectedCity.rituals.map((ritual, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-orange-500 mr-2">•</span>
                          <span className="text-sm">{ritual}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Travel Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-xl font-bold mb-3">Travel Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium">Best Time to Visit</h4>
                      <p>{selectedCity.bestTimeToVisit.months}</p>
                      <p className="text-gray-600">{selectedCity.bestTimeToVisit.weather}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Nearest Airport</h4>
                      <p>{selectedCity.nearestAirport}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Nearest Railway</h4>
                      <p>{selectedCity.nearestRailway}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {selectedPackage && (
        <BookingModal
          isOpen={showBookingModal}
          onClose={() => {
            setShowBookingModal(false);
            setSelectedPackage(null);
          }}
          tripDetails={selectedPackage}
          selectedCurrency="INR"
        />
      )}
    </div>
  );
}