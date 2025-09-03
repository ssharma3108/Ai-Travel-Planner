import { useState, useEffect } from 'react';
import { Calculator, MapPin, Calendar, Plane, Hotel, Utensils, ShoppingBag, Activity, AlertCircle, TrendingUp, DollarSign, Info } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useToast } from '../ui/Toast';

interface BudgetFormData {
  // Starting point
  startingCity: string;
  startingCountry: string;
  nearestAirport: string;

  // Destination
  destinationCity: string;
  destinationCountry: string;
  startDate: string;
  endDate: string;
  nights: number;

  // Travel preferences
  accommodationType: 'budget' | 'mid-range' | 'luxury';
  travelStyle: 'backpacker' | 'comfort' | 'luxury';
  transportMode: 'flight' | 'train' | 'bus' | 'combination';

  // Additional preferences
  mealBudget: 'basic' | 'moderate' | 'premium';
  activityLevel: 'minimal' | 'moderate' | 'extensive';
  shoppingExpectations: 'minimal' | 'moderate' | 'extensive';
}

interface BudgetBreakdown {
  transportation: {
    international: number;
    local: number;
    total: number;
  };
  accommodation: {
    perNight: number;
    total: number;
  };
  meals: {
    perDay: number;
    total: number;
  };
  activities: {
    perDay: number;
    total: number;
  };
  shopping: {
    total: number;
  };
  visa: {
    cost: number;
    required: boolean;
  };
  emergency: number;
  grandTotal: number;
}

interface CurrencyRate {
  code: string;
  rate: number;
  symbol: string;
}

const CURRENCY_RATES: Record<string, CurrencyRate> = {
  USD: { code: 'USD', rate: 1, symbol: '$' },
  EUR: { code: 'EUR', rate: 0.92, symbol: '€' },
  GBP: { code: 'GBP', rate: 0.79, symbol: '£' },
  INR: { code: 'INR', rate: 83.12, symbol: '₹' },
  JPY: { code: 'JPY', rate: 148.41, symbol: '¥' },
  AUD: { code: 'AUD', rate: 1.53, symbol: 'A$' },
  CAD: { code: 'CAD', rate: 1.35, symbol: 'C$' },
};

const COUNTRIES = [
  'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Italy', 'Spain',
  'Japan', 'South Korea', 'China', 'India', 'Thailand', 'Singapore', 'Malaysia', 'Indonesia',
  'Brazil', 'Argentina', 'Mexico', 'South Africa', 'Egypt', 'Morocco', 'Turkey', 'Greece',
  'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Portugal', 'Ireland', 'Sweden', 'Norway'
];

const MAJOR_CITIES = [
  'New York', 'Los Angeles', 'London', 'Paris', 'Tokyo', 'Sydney', 'Toronto', 'Vancouver',
  'Berlin', 'Munich', 'Rome', 'Milan', 'Madrid', 'Barcelona', 'Amsterdam', 'Brussels',
  'Zurich', 'Vienna', 'Stockholm', 'Oslo', 'Dublin', 'Lisbon', 'Athens', 'Istanbul',
  'Mumbai', 'Delhi', 'Bangkok', 'Singapore', 'Kuala Lumpur', 'Jakarta', 'Seoul', 'Beijing',
  'Shanghai', 'Hong Kong', 'Dubai', 'Cairo', 'Casablanca', 'Cape Town', 'São Paulo', 'Buenos Aires'
];

// Cost multipliers based on destination (relative to base USD costs)
const DESTINATION_MULTIPLIERS: Record<string, number> = {
  'Switzerland': 2.2, 'Norway': 2.0, 'Denmark': 1.8, 'Iceland': 1.7, 'Luxembourg': 1.6,
  'United States': 1.5, 'Australia': 1.4, 'United Kingdom': 1.3, 'Germany': 1.2, 'France': 1.2,
  'Japan': 1.3, 'South Korea': 1.0, 'Singapore': 1.1, 'Canada': 1.2, 'Netherlands': 1.3,
  'Italy': 1.1, 'Spain': 1.0, 'Portugal': 0.8, 'Greece': 0.7, 'Turkey': 0.5,
  'Thailand': 0.4, 'India': 0.3, 'Indonesia': 0.4, 'Malaysia': 0.4, 'Mexico': 0.5,
  'Brazil': 0.6, 'Argentina': 0.5, 'Egypt': 0.4, 'Morocco': 0.4, 'South Africa': 0.5
};

export function BudgetCalculator() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState<BudgetFormData>({
    startingCity: '',
    startingCountry: '',
    nearestAirport: '',
    destinationCity: '',
    destinationCountry: '',
    startDate: '',
    endDate: '',
    nights: 0,
    accommodationType: 'mid-range',
    travelStyle: 'comfort',
    transportMode: 'flight',
    mealBudget: 'moderate',
    activityLevel: 'moderate',
    shoppingExpectations: 'moderate'
  });

  const [budget, setBudget] = useState<BudgetBreakdown | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [isCalculating, setIsCalculating] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  // Calculate nights when dates change
  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      setFormData(prev => ({ ...prev, nights: Math.max(0, nights) }));
    }
  }, [formData.startDate, formData.endDate]);

  const handleInputChange = (field: keyof BudgetFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateBudget = async () => {
    if (!formData.destinationCountry || !formData.nights) {
      addToast({
        type: 'error',
        title: 'Missing Information',
        description: 'Please fill in destination and travel dates to calculate budget.'
      });
      return;
    }

    setIsCalculating(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const multiplier = DESTINATION_MULTIPLIERS[formData.destinationCountry] || 1.0;
      const seasonalMultiplier = getSeasonalMultiplier(formData.startDate, formData.destinationCountry);

      // Base costs in USD
      const baseCosts = {
        accommodation: {
          budget: 25,
          'mid-range': 80,
          luxury: 250
        },
        meals: {
          basic: 15,
          moderate: 35,
          premium: 80
        },
        activities: {
          minimal: 10,
          moderate: 30,
          extensive: 70
        },
        shopping: {
          minimal: 50,
          moderate: 200,
          extensive: 500
        },
        transport: {
          international: {
            flight: 800,
            train: 300,
            bus: 150,
            combination: 500
          },
          local: {
            backpacker: 5,
            comfort: 15,
            luxury: 40
          }
        }
      };

      // Calculate costs with multipliers
      const accommodationCost = baseCosts.accommodation[formData.accommodationType] * multiplier * seasonalMultiplier;
      const mealCost = baseCosts.meals[formData.mealBudget] * multiplier;
      const activityCost = baseCosts.activities[formData.activityLevel] * multiplier;
      const shoppingCost = baseCosts.shopping[formData.shoppingExpectations] * multiplier;
      const internationalTransport = baseCosts.transport.international[formData.transportMode] * getDistanceMultiplier(formData.startingCountry, formData.destinationCountry);
      const localTransportPerDay = baseCosts.transport.local[formData.travelStyle] * multiplier;

      const accommodation = {
        perNight: accommodationCost,
        total: accommodationCost * formData.nights
      };

      const meals = {
        perDay: mealCost,
        total: mealCost * formData.nights
      };

      const activities = {
        perDay: activityCost,
        total: activityCost * formData.nights
      };

      const shopping = {
        total: shoppingCost
      };

      const transportation = {
        international: internationalTransport,
        local: localTransportPerDay * formData.nights,
        total: internationalTransport + (localTransportPerDay * formData.nights)
      };

      const visa = {
        cost: getVisaCost(formData.startingCountry, formData.destinationCountry),
        required: isVisaRequired(formData.startingCountry, formData.destinationCountry)
      };

      const subtotal = accommodation.total + meals.total + activities.total + shopping.total + transportation.total + visa.cost;
      const emergency = subtotal * 0.1; // 10% emergency fund

      const calculatedBudget: BudgetBreakdown = {
        transportation,
        accommodation,
        meals,
        activities,
        shopping,
        visa,
        emergency,
        grandTotal: subtotal + emergency
      };

      setBudget(calculatedBudget);
      setShowBreakdown(true);

      addToast({
        type: 'success',
        title: 'Budget Calculated!',
        description: `Your estimated budget is ${formatCurrency(calculatedBudget.grandTotal, selectedCurrency)}`
      });

    } catch (error) {
      addToast({
        type: 'error',
        title: 'Calculation Error',
        description: 'Failed to calculate budget. Please try again.'
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const getSeasonalMultiplier = (date: string, country: string): number => {
    if (!date) return 1;
    
    const month = new Date(date).getMonth();
    const isHighSeason = [5, 6, 7, 11].includes(month); // June, July, August, December
    
    // Popular destinations have higher seasonal variation
    const popularDestinations = ['France', 'Italy', 'Spain', 'Greece', 'Thailand', 'Japan'];
    const isPopular = popularDestinations.includes(country);
    
    if (isHighSeason && isPopular) return 1.3;
    if (isHighSeason) return 1.2;
    return 1.0;
  };

  const getDistanceMultiplier = (from: string, to: string): number => {
    // Simplified distance calculation based on regions
    const regions = {
      'North America': ['United States', 'Canada', 'Mexico'],
      'Europe': ['United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Netherlands', 'Belgium', 'Switzerland'],
      'Asia': ['Japan', 'South Korea', 'China', 'India', 'Thailand', 'Singapore', 'Malaysia', 'Indonesia'],
      'Oceania': ['Australia'],
      'South America': ['Brazil', 'Argentina'],
      'Africa': ['South Africa', 'Egypt', 'Morocco']
    };

    const getRegion = (country: string) => {
      for (const [region, countries] of Object.entries(regions)) {
        if (countries.includes(country)) return region;
      }
      return 'Other';
    };

    const fromRegion = getRegion(from);
    const toRegion = getRegion(to);

    if (fromRegion === toRegion) return 0.7; // Same region
    if ((fromRegion === 'North America' && toRegion === 'Europe') || 
        (fromRegion === 'Europe' && toRegion === 'North America')) return 1.0; // Trans-Atlantic
    return 1.5; // Long distance
  };

  const getVisaCost = (from: string, to: string): number => {
    // Simplified visa cost calculation
    const visaFreeCountries = ['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France'];
    
    if (from === to) return 0;
    if (visaFreeCountries.includes(from) && visaFreeCountries.includes(to)) return 0;
    
    return Math.random() > 0.5 ? 0 : Math.floor(Math.random() * 150) + 50;
  };

  const isVisaRequired = (from: string, to: string): boolean => {
    return getVisaCost(from, to) > 0;
  };

  const formatCurrency = (amount: number, currency: string): string => {
    const rate = CURRENCY_RATES[currency];
    const convertedAmount = amount * rate.rate;
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(convertedAmount);
  };

  const getBudgetTips = (): string[] => {
    const tips = [];
    
    if (formData.accommodationType === 'budget') {
      tips.push('Consider hostels or guesthouses for budget accommodation');
    }
    
    if (formData.mealBudget === 'basic') {
      tips.push('Try local street food and markets for authentic, affordable meals');
    }
    
    if (formData.transportMode === 'flight') {
      tips.push('Book flights 6-8 weeks in advance for better prices');
    }
    
    if (formData.travelStyle === 'backpacker') {
      tips.push('Use public transportation and walk when possible to save money');
    }

    tips.push('Consider travel insurance to protect your investment');
    tips.push('Notify your bank of travel plans to avoid card issues');
    
    return tips;
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <Calculator className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold">Travel Budget Calculator</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Get a detailed, personalized cost estimate for your journey. Our calculator considers seasonal pricing, 
          regional cost variations, and your travel preferences to provide accurate budget planning.
        </p>
      </div>

      {/* Currency Selector */}
      <div className="flex justify-center">
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium">Currency:</label>
          <select
            value={selectedCurrency}
            onChange={(e) => setSelectedCurrency(e.target.value)}
            className="input w-auto"
          >
            {Object.entries(CURRENCY_RATES).map(([code, { symbol }]) => (
              <option key={code} value={code}>
                {code} ({symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Form */}
      <div className="card p-6 space-y-6">
        {/* Starting Point */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-primary" />
            Starting Point
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">Current City</label>
              <select
                value={formData.startingCity}
                onChange={(e) => handleInputChange('startingCity', e.target.value)}
                className="input"
              >
                <option value="">Select city</option>
                {MAJOR_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Country</label>
              <select
                value={formData.startingCountry}
                onChange={(e) => handleInputChange('startingCountry', e.target.value)}
                className="input"
                required
              >
                <option value="">Select country</option>
                {COUNTRIES.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Nearest Major Airport/Station</label>
              <input
                type="text"
                value={formData.nearestAirport}
                onChange={(e) => handleInputChange('nearestAirport', e.target.value)}
                className="input"
                placeholder="e.g., JFK, LHR, CDG"
              />
            </div>
          </div>
        </div>

        {/* Destination Details */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" />
            Destination Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Destination City</label>
              <select
                value={formData.destinationCity}
                onChange={(e) => handleInputChange('destinationCity', e.target.value)}
                className="input"
              >
                <option value="">Select city</option>
                {MAJOR_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Destination Country *</label>
              <select
                value={formData.destinationCountry}
                onChange={(e) => handleInputChange('destinationCountry', e.target.value)}
                className="input"
                required
              >
                <option value="">Select country</option>
                {COUNTRIES.map(country => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="form-label">Start Date *</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleInputChange('startDate', e.target.value)}
                className="input"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>
            <div>
              <label className="form-label">End Date *</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => handleInputChange('endDate', e.target.value)}
                className="input"
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                required
              />
            </div>
          </div>
          {formData.nights > 0 && (
            <div className="bg-muted p-3 rounded-lg">
              <p className="text-sm">
                <strong>Duration:</strong> {formData.nights} nights
              </p>
            </div>
          )}
        </div>

        {/* Travel Preferences */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Plane className="w-5 h-5 mr-2 text-primary" />
            Travel Preferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">Accommodation Type</label>
              <select
                value={formData.accommodationType}
                onChange={(e) => handleInputChange('accommodationType', e.target.value)}
                className="input"
              >
                <option value="budget">Budget (hostels/basic hotels)</option>
                <option value="mid-range">Mid-range (3-star hotels)</option>
                <option value="luxury">Luxury (4-5 star hotels)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Travel Style</label>
              <select
                value={formData.travelStyle}
                onChange={(e) => handleInputChange('travelStyle', e.target.value)}
                className="input"
              >
                <option value="backpacker">Backpacker (basic amenities, public transport)</option>
                <option value="comfort">Comfort (moderate amenities, mix of transport)</option>
                <option value="luxury">Luxury (high-end amenities, private transport)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Transportation to Destination</label>
              <select
                value={formData.transportMode}
                onChange={(e) => handleInputChange('transportMode', e.target.value)}
                className="input"
              >
                <option value="flight">Flight</option>
                <option value="train">Train</option>
                <option value="bus">Bus</option>
                <option value="combination">Combination</option>
              </select>
            </div>
          </div>
        </div>

        {/* Additional Preferences */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Utensils className="w-5 h-5 mr-2 text-primary" />
            Additional Preferences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-label">Daily Meal Budget</label>
              <select
                value={formData.mealBudget}
                onChange={(e) => handleInputChange('mealBudget', e.target.value)}
                className="input"
              >
                <option value="basic">Basic (street food, local eateries)</option>
                <option value="moderate">Moderate (mix of local and mid-range restaurants)</option>
                <option value="premium">Premium (fine dining, hotel restaurants)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Activity Level</label>
              <select
                value={formData.activityLevel}
                onChange={(e) => handleInputChange('activityLevel', e.target.value)}
                className="input"
              >
                <option value="minimal">Minimal (few paid attractions)</option>
                <option value="moderate">Moderate (some tours and attractions)</option>
                <option value="extensive">Extensive (many tours, activities, experiences)</option>
              </select>
            </div>
            <div>
              <label className="form-label">Shopping Expectations</label>
              <select
                value={formData.shoppingExpectations}
                onChange={(e) => handleInputChange('shoppingExpectations', e.target.value)}
                className="input"
              >
                <option value="minimal">Minimal (souvenirs only)</option>
                <option value="moderate">Moderate (some shopping)</option>
                <option value="extensive">Extensive (significant shopping budget)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Calculate Button */}
        <div className="flex justify-center pt-4">
          <button
            onClick={calculateBudget}
            disabled={isCalculating || !formData.destinationCountry || !formData.nights}
            className="btn btn-primary btn-lg"
          >
            {isCalculating ? (
              <div className="flex items-center">
                <div className="loading-spinner w-4 h-4 mr-2" />
                Calculating Budget...
              </div>
            ) : (
              <div className="flex items-center">
                <Calculator className="w-5 h-5 mr-2" />
                Calculate My Budget
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Budget Results */}
      {budget && showBreakdown && (
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="card p-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Your Estimated Budget</h2>
              <div className="text-4xl font-bold text-primary">
                {formatCurrency(budget.grandTotal, selectedCurrency)}
              </div>
              <p className="text-muted-foreground">
                For {formData.nights} nights in {formData.destinationCountry}
              </p>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-6 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Detailed Cost Breakdown
            </h3>
            
            <div className="space-y-4">
              {/* Transportation */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Plane className="w-5 h-5 mr-3 text-blue-600" />
                  <div>
                    <p className="font-medium">Transportation</p>
                    <p className="text-sm text-muted-foreground">
                      International: {formatCurrency(budget.transportation.international, selectedCurrency)} | 
                      Local: {formatCurrency(budget.transportation.local, selectedCurrency)}
                    </p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.transportation.total, selectedCurrency)}</span>
              </div>

              {/* Accommodation */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Hotel className="w-5 h-5 mr-3 text-green-600" />
                  <div>
                    <p className="font-medium">Accommodation</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(budget.accommodation.perNight, selectedCurrency)} per night × {formData.nights} nights
                    </p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.accommodation.total, selectedCurrency)}</span>
              </div>

              {/* Meals */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Utensils className="w-5 h-5 mr-3 text-orange-600" />
                  <div>
                    <p className="font-medium">Meals</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(budget.meals.perDay, selectedCurrency)} per day × {formData.nights} days
                    </p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.meals.total, selectedCurrency)}</span>
              </div>

              {/* Activities */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Activity className="w-5 h-5 mr-3 text-purple-600" />
                  <div>
                    <p className="font-medium">Activities & Sightseeing</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(budget.activities.perDay, selectedCurrency)} per day × {formData.nights} days
                    </p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.activities.total, selectedCurrency)}</span>
              </div>

              {/* Shopping */}
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center">
                  <ShoppingBag className="w-5 h-5 mr-3 text-pink-600" />
                  <div>
                    <p className="font-medium">Shopping</p>
                    <p className="text-sm text-muted-foreground">Total shopping budget</p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.shopping.total, selectedCurrency)}</span>
              </div>

              {/* Visa */}
              {budget.visa.required && (
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center">
                    <Info className="w-5 h-5 mr-3 text-indigo-600" />
                    <div>
                      <p className="font-medium">Visa & Documentation</p>
                      <p className="text-sm text-muted-foreground">Visa fees and processing</p>
                    </div>
                  </div>
                  <span className="font-semibold">{formatCurrency(budget.visa.cost, selectedCurrency)}</span>
                </div>
              )}

              {/* Emergency Fund */}
              <div className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 mr-3 text-yellow-600" />
                  <div>
                    <p className="font-medium">Emergency Fund (10%)</p>
                    <p className="text-sm text-muted-foreground">Recommended safety buffer</p>
                  </div>
                </div>
                <span className="font-semibold">{formatCurrency(budget.emergency, selectedCurrency)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="border-t pt-4 mt-6">
              <div className="flex items-center justify-between text-xl font-bold">
                <span>Total Estimated Budget</span>
                <span className="text-primary">{formatCurrency(budget.grandTotal, selectedCurrency)}</span>
              </div>
            </div>
          </div>

          {/* Budget Tips */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <DollarSign className="w-5 h-5 mr-2" />
              Money-Saving Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {getBudgetTips().map((tip, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span className="text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="card p-6 bg-blue-50 border-blue-200">
            <h3 className="text-lg font-semibold mb-3 text-blue-900">Important Notes</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p>• Prices are estimates based on average costs and may vary significantly</p>
              <p>• Seasonal pricing adjustments have been applied based on your travel dates</p>
              <p>• Currency conversion rates are approximate and subject to change</p>
              <p>• Consider purchasing travel insurance to protect your investment</p>
              <p>• Book accommodations and flights early for better rates</p>
              <p>• Keep digital and physical copies of important documents</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}