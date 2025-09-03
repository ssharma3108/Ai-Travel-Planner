import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, DollarSign, Clock, TrendingUp, MapPin, Activity } from 'lucide-react';
import { ItineraryDay } from '../../lib/aiServices';
import { formatCurrency } from '../../lib/utils';

interface VisualTimelineProps {
  itinerary: ItineraryDay[];
  selectedCurrency?: string; // Add currency prop
}

export function VisualTimeline({ itinerary, selectedCurrency = 'USD' }: VisualTimelineProps) {
  const [activeView, setActiveView] = useState<'timeline' | 'budget' | 'activities'>('timeline');

  // Prepare data for charts
  const budgetData = itinerary.map(day => ({
    day: `Day ${day.day}`,
    cost: day.totalCost,
    activities: day.activities.length
  }));

  const activityTypeData = itinerary.reduce((acc, day) => {
    day.activities.forEach(activity => {
      const existing = acc.find(item => item.type === activity.type);
      if (existing) {
        existing.count += 1;
        existing.cost += activity.cost;
      } else {
        acc.push({
          type: activity.type,
          count: 1,
          cost: activity.cost
        });
      }
    });
    return acc;
  }, [] as { type: string; count: number; cost: number }[]);

  const travelTimeData = itinerary.map(day => ({
    day: `Day ${day.day}`,
    travelTime: Math.floor(day.travelTime / 60),
    activities: day.activities.length
  }));

  const COLORS = ['#0284c7', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6'];

  const totalBudget = itinerary.reduce((sum, day) => sum + day.totalCost, 0);
  const totalActivities = itinerary.reduce((sum, day) => sum + day.activities.length, 0);
  const totalTravelTime = itinerary.reduce((sum, day) => sum + day.travelTime, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold">Trip Analytics</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveView('timeline')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === 'timeline'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Timeline
          </button>
          <button
            onClick={() => setActiveView('budget')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === 'budget'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Budget
          </button>
          <button
            onClick={() => setActiveView('activities')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeView === 'activities'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Activities
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Total Budget</p>
              <p className="text-2xl font-bold text-blue-800">{formatCurrency(totalBudget, selectedCurrency)}</p>
            </div>
            <DollarSign className="text-blue-600" size={24} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Activities</p>
              <p className="text-2xl font-bold text-green-800">{totalActivities}</p>
            </div>
            <Activity className="text-green-600" size={24} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Travel Time</p>
              <p className="text-2xl font-bold text-purple-800">{Math.floor(totalTravelTime / 60)}h</p>
            </div>
            <Clock className="text-purple-600" size={24} />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-600 text-sm font-medium">Avg per Day</p>
              <p className="text-2xl font-bold text-orange-800">{formatCurrency(totalBudget / itinerary.length, selectedCurrency)}</p>
            </div>
            <TrendingUp className="text-orange-600" size={24} />
          </div>
        </div>
      </div>

      {/* Charts */}
      {activeView === 'timeline' && (
        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-semibold mb-4">Daily Budget Distribution</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => [formatCurrency(value as number, selectedCurrency), 'Cost']} />
                <Bar dataKey="cost" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Travel Time per Day</h4>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={travelTimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}h`, 'Travel Time']} />
                <Line type="monotone" dataKey="travelTime" stroke="#14b8a6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeView === 'budget' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-semibold mb-4">Budget by Activity Type</h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={activityTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ type, cost }) => `${type}: ${formatCurrency(cost, selectedCurrency)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="cost"
                >
                  {activityTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [formatCurrency(value as number, selectedCurrency), 'Cost']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Daily Budget Breakdown</h4>
            <div className="space-y-3">
              {budgetData.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <Calendar size={16} className="text-primary-600 mr-2" />
                    <span className="font-medium">{day.day}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{day.activities} activities</span>
                    <span className="font-semibold text-green-600">{formatCurrency(day.cost, selectedCurrency)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === 'activities' && (
        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-semibold mb-4">Activity Distribution</h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={activityTypeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activityTypeData.map((activity, index) => (
              <div key={activity.type} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold capitalize">{activity.type}</h5>
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Count:</span>
                    <span className="font-medium">{activity.count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Cost:</span>
                    <span className="font-medium text-green-600">{formatCurrency(activity.cost, selectedCurrency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg Cost:</span>
                    <span className="font-medium">{formatCurrency(activity.cost / activity.count, selectedCurrency)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}