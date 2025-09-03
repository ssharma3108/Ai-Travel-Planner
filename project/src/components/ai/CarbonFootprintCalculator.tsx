import { useState, useEffect } from 'react';
import { Leaf, Plane, Building, Car, Activity, TrendingDown, Award } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calculateCarbonFootprint, CarbonFootprint, ItineraryDay } from '../../lib/aiServices';

interface CarbonFootprintCalculatorProps {
  itinerary: ItineraryDay[];
  transportation: string;
  accommodation: string;
}

export function CarbonFootprintCalculator({
  itinerary,
  transportation,
  accommodation
}: CarbonFootprintCalculatorProps) {
  const [footprint, setFootprint] = useState<CarbonFootprint | null>(null);
  const [showAlternatives, setShowAlternatives] = useState(false);

  useEffect(() => {
    if (itinerary.length > 0) {
      const calculatedFootprint = calculateCarbonFootprint(itinerary, transportation, accommodation);
      setFootprint(calculatedFootprint);
    }
  }, [itinerary, transportation, accommodation]);

  if (!footprint) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">
          <Leaf size={48} className="mx-auto mb-4 text-gray-400" />
          <p>Add your travel details to calculate carbon footprint</p>
        </div>
      </div>
    );
  }

  const chartData = [
    { name: 'Flights', value: footprint.breakdown.flights, color: '#ef4444' },
    { name: 'Accommodation', value: footprint.breakdown.accommodation, color: '#f59e0b' },
    { name: 'Local Transport', value: footprint.breakdown.localTransport, color: '#10b981' },
    { name: 'Activities', value: footprint.breakdown.activities, color: '#3b82f6' }
  ].filter(item => item.value > 0);

  const alternativesData = footprint.alternatives.map(alt => ({
    name: alt.description,
    savings: alt.savings,
    cost: alt.cost
  }));

  const getFootprintLevel = (emissions: number) => {
    if (emissions < 1) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-50' };
    if (emissions < 3) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (emissions < 5) return { level: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { level: 'High', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const level = getFootprintLevel(footprint.totalEmissions);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Carbon Footprint Analysis</h3>
            <p className="text-green-100">Environmental impact of your travel</p>
          </div>
          <Leaf size={48} className="text-green-200" />
        </div>
      </div>

      {/* Main Metrics */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Emissions */}
          <div className={`rounded-lg p-6 text-center ${level.bg}`}>
            <div className="flex items-center justify-center mb-3">
              <Leaf className={level.color} size={32} />
            </div>
            <div className="text-3xl font-bold mb-2">{footprint.totalEmissions.toFixed(1)}</div>
            <div className="text-sm text-gray-600 mb-2">tonnes CO₂</div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${level.color} bg-white/50`}>
              {level.level} Impact
            </div>
          </div>

          {/* Comparison */}
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Car className="text-blue-600" size={32} />
            </div>
            <div className="text-3xl font-bold text-blue-800 mb-2">
              {Math.round(footprint.totalEmissions * 2174)}
            </div>
            <div className="text-sm text-blue-600 mb-2">miles driven</div>
            <div className="text-xs text-blue-500">equivalent car emissions</div>
          </div>

          {/* Offset Cost */}
          <div className="bg-purple-50 rounded-lg p-6 text-center">
            <div className="flex items-center justify-center mb-3">
              <Award className="text-purple-600" size={32} />
            </div>
            <div className="text-3xl font-bold text-purple-800 mb-2">
              ${Math.round(footprint.totalEmissions * 25)}
            </div>
            <div className="text-sm text-purple-600 mb-2">to offset</div>
            <div className="text-xs text-purple-500">carbon credits cost</div>
          </div>
        </div>

        {/* Breakdown Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Pie Chart */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Emissions Breakdown</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value.toFixed(1)}t`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${(value as number).toFixed(1)} tonnes`, 'CO₂']} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Breakdown Details */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Detailed Breakdown</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div className="flex items-center">
                  <Plane className="text-red-600 mr-3" size={20} />
                  <span className="font-medium">Flights</span>
                </div>
                <span className="font-semibold text-red-600">
                  {footprint.breakdown.flights.toFixed(1)}t CO₂
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div className="flex items-center">
                  <Building className="text-orange-600 mr-3" size={20} />
                  <span className="font-medium">Accommodation</span>
                </div>
                <span className="font-semibold text-orange-600">
                  {footprint.breakdown.accommodation.toFixed(1)}t CO₂
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <Car className="text-green-600 mr-3" size={20} />
                  <span className="font-medium">Local Transport</span>
                </div>
                <span className="font-semibold text-green-600">
                  {footprint.breakdown.localTransport.toFixed(1)}t CO₂
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <Activity className="text-blue-600 mr-3" size={20} />
                  <span className="font-medium">Activities</span>
                </div>
                <span className="font-semibold text-blue-600">
                  {footprint.breakdown.activities.toFixed(1)}t CO₂
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Eco-Friendly Alternatives */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold flex items-center">
              <TrendingDown className="text-green-600 mr-2" size={20} />
              Eco-Friendly Alternatives
            </h4>
            <button
              onClick={() => setShowAlternatives(!showAlternatives)}
              className="text-green-600 hover:text-green-700 text-sm font-medium"
            >
              {showAlternatives ? 'Hide' : 'Show'} Options
            </button>
          </div>

          {showAlternatives && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {footprint.alternatives.map((alternative, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-green-200">
                    <h5 className="font-medium mb-2">{alternative.description}</h5>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">CO₂ Savings:</span>
                        <span className="font-medium text-green-600">
                          -{alternative.savings.toFixed(1)}t
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cost Impact:</span>
                        <span className={`font-medium ${alternative.cost >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                          {alternative.cost >= 0 ? '+' : ''}${Math.abs(alternative.cost)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Potential Savings Chart */}
              <div className="mt-6">
                <h5 className="font-medium mb-3">Potential CO₂ Savings</h5>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={alternativesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${(value as number).toFixed(1)}t`, 'CO₂ Savings']} />
                    <Bar dataKey="savings" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium">
            Offset My Carbon Footprint
          </button>
          <button className="flex-1 border border-green-600 text-green-600 py-3 px-6 rounded-lg hover:bg-green-50 transition-colors font-medium">
            Explore Eco-Friendly Options
          </button>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4">
          <h5 className="font-medium text-blue-800 mb-2">💡 Eco-Travel Tips</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-blue-700">
            <div>• Choose direct flights when possible</div>
            <div>• Use public transportation locally</div>
            <div>• Stay in eco-certified accommodations</div>
            <div>• Pack light to reduce fuel consumption</div>
            <div>• Support local, sustainable businesses</div>
            <div>• Consider train travel for shorter distances</div>
          </div>
        </div>
      </div>
    </div>
  );
}