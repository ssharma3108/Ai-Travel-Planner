import { useState } from 'react';
import { Star, Filter, DollarSign, Clock, Users, Map, Calendar } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { BookingModal } from '../components/booking/BookingModal';

// Sample package data
const PACKAGES = [
  {
    id: 1,
    title: 'Romantic Paris Getaway',
    description: 'Experience the magic of Paris with this romantic 5-day package perfect for couples.',
    destination: 'Paris, France',
    days: 5,
    price: 1850,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/532826/pexels-photo-532826.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.8,
    reviewCount: 126,
    category: 'Couples',
    budget: 'moderate',
    inclusions: ['4-star hotel accommodation', 'Breakfast daily', 'Seine river cruise', 'Skip-the-line Eiffel Tower', 'Louvre Museum guided tour'],
    highlighted: true
  },
  {
    id: 2,
    title: 'Tokyo Essentials',
    description: 'Explore the highlights of Tokyo with this comprehensive 7-day cultural package.',
    destination: 'Tokyo, Japan',
    days: 7,
    price: 2200,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.9,
    reviewCount: 98,
    category: 'Cultural',
    budget: 'moderate',
    inclusions: ['3-star hotel accommodation', 'Tokyo metro pass', 'Tsukiji market tour', 'Mt. Fuji day trip', 'Traditional tea ceremony']
  },
  {
    id: 3,
    title: 'Barcelona on a Budget',
    description: 'Enjoy the best of Barcelona without breaking the bank with this budget-friendly itinerary.',
    destination: 'Barcelona, Spain',
    days: 5,
    price: 950,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/819764/pexels-photo-819764.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.6,
    reviewCount: 74,
    category: 'Budget',
    budget: 'budget',
    inclusions: ['Hostel accommodation', 'Walking tour', 'Public transport card', 'Sagrada Familia entrance', 'Tapas tasting experience']
  },
  {
    id: 4,
    title: 'Luxury Dubai Experience',
    description: 'Indulge in the ultimate luxury experience in the city of gold and opulence.',
    destination: 'Dubai, UAE',
    days: 6,
    price: 3500,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.9,
    reviewCount: 56,
    category: 'Luxury',
    budget: 'luxury',
    inclusions: ['5-star hotel accommodation', 'Private transfers', 'Desert safari', 'Burj Khalifa VIP access', 'Yacht cruise']
  },
  {
    id: 5,
    title: 'Family Fun in Singapore',
    description: 'Create lasting memories with your family in Singapore, a perfect destination for all ages.',
    destination: 'Singapore',
    days: 6,
    price: 1650,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/777059/pexels-photo-777059.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.7,
    reviewCount: 89,
    category: 'Family',
    budget: 'moderate',
    inclusions: ['4-star hotel accommodation', 'Universal Studios tickets', 'Singapore Zoo visit', 'Gardens by the Bay', 'Sentosa Island activities']
  },
  {
    id: 6,
    title: 'Adventure in Bali',
    description: 'Experience thrilling adventures and serene beaches in the tropical paradise of Bali.',
    destination: 'Bali, Indonesia',
    days: 8,
    price: 1200,
    priceType: 'per person',
    image: 'https://images.pexels.com/photos/2474689/pexels-photo-2474689.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4.8,
    reviewCount: 134,
    category: 'Adventure',
    budget: 'budget',
    inclusions: ['Villa accommodation', 'Waterfall trekking', 'Surfing lessons', 'Rice terrace tour', 'Temple visits']
  }
];

export default function PackagesPage() {
  const [filters, setFilters] = useState({
    budget: '',
    duration: '',
    category: '',
  });
  
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleBookPackage = (pkg: any) => {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + 30); // 30 days from now
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + pkg.days);

    setSelectedPackage({
      destination: pkg.destination,
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      totalPrice: pkg.price,
      packageName: pkg.title,
      duration: pkg.days
    });
    setShowBookingModal(true);
  };
  
  // Apply filters
  const filteredPackages = PACKAGES.filter(pkg => {
    if (filters.budget && pkg.budget !== filters.budget) return false;
    if (filters.duration) {
      const [min, max] = filters.duration.split('-').map(Number);
      if (pkg.days < min || pkg.days > max) return false;
    }
    if (filters.category && pkg.category !== filters.category) return false;
    return true;
  });
  
  // Apply sorting
  const sortedPackages = [...filteredPackages].sort((a, b) => {
    switch(sortBy) {
      case 'price-low-high':
        return a.price - b.price;
      case 'price-high-low':
        return b.price - a.price;
      case 'duration-short-long':
        return a.days - b.days;
      case 'duration-long-short':
        return b.days - a.days;
      case 'rating':
        return b.rating - a.rating;
      case 'recommended':
      default:
        return b.highlighted ? 1 : -1;
    }
  });

  return (
    <>
      <div className="pt-20 pb-16">
        <div className="bg-primary-600 text-white py-10">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Tour Packages</h1>
            <p className="max-w-2xl">
              Discover our curated collection of travel packages designed for every type of traveler.
              From budget-friendly options to luxury experiences, find your perfect trip.
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex items-center mb-4">
              <Filter size={18} className="text-primary-600 mr-2" />
              <h2 className="text-lg font-semibold">Filters & Sorting</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div>
                <label htmlFor="budget" className="form-label">Budget</label>
                <select 
                  id="budget" 
                  name="budget" 
                  value={filters.budget} 
                  onChange={handleFilterChange}
                  className="input"
                >
                  <option value="">All Budgets</option>
                  <option value="budget">Budget</option>
                  <option value="moderate">Moderate</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="duration" className="form-label">Duration</label>
                <select 
                  id="duration" 
                  name="duration" 
                  value={filters.duration} 
                  onChange={handleFilterChange}
                  className="input"
                >
                  <option value="">Any Duration</option>
                  <option value="1-3">1-3 days</option>
                  <option value="4-7">4-7 days</option>
                  <option value="8-14">8-14 days</option>
                  <option value="15-30">15+ days</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="category" className="form-label">Category</label>
                <select 
                  id="category" 
                  name="category" 
                  value={filters.category} 
                  onChange={handleFilterChange}
                  className="input"
                >
                  <option value="">All Types</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Cultural">Cultural</option>
                  <option value="Family">Family</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Couples">Couples</option>
                  <option value="Budget">Budget</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="sortBy" className="form-label">Sort By</label>
                <select 
                  id="sortBy" 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low-high">Price: Low to High</option>
                  <option value="price-high-low">Price: High to Low</option>
                  <option value="duration-short-long">Duration: Shortest First</option>
                  <option value="duration-long-short">Duration: Longest First</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
              
              <div className="flex items-end">
                <button 
                  className="btn btn-outline w-full"
                  onClick={() => setFilters({ budget: '', duration: '', category: '' })}
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
          
          <div className="mb-4">
            <p className="text-gray-600">{sortedPackages.length} packages found</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {sortedPackages.map(pkg => (
              <div key={pkg.id} className="card overflow-hidden group">
                <div className="relative h-64">
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {pkg.highlighted && (
                    <span className="absolute top-4 right-4 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Featured
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                    <div className="flex items-center">
                      <Map size={14} className="mr-1" />
                      <span className="text-sm">{pkg.destination}</span>
                    </div>
                    <h3 className="text-xl font-semibold mt-1">{pkg.title}</h3>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1 text-primary-500" />
                      <span>{pkg.days} days</span>
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-1 text-secondary-500" />
                      <span>{pkg.category}</span>
                    </div>
                    <div className="flex items-center">
                      <div className="flex items-center text-accent-500">
                        <Star size={16} className="fill-current" />
                        <span className="ml-1 font-medium text-gray-700">{pkg.rating}</span>
                      </div>
                      <span className="ml-1 text-gray-500">({pkg.reviewCount} reviews)</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  
                  <h4 className="font-medium mb-2">What's included:</h4>
                  <ul className="space-y-1 mb-6">
                    {pkg.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-primary-500 mr-2 text-lg leading-none">•</span>
                        <span className="text-gray-600 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap justify-between items-end">
                    <div>
                      <p className="text-sm text-gray-500">{pkg.priceType}</p>
                      <p className="text-2xl font-semibold">{formatCurrency(pkg.price)}</p>
                    </div>
                    
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleBookPackage(pkg)}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <button className="btn btn-outline">
              Load More Packages
            </button>
          </div>
        </div>
      </div>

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
    </>
  );
}