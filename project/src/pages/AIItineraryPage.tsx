import React, { useState } from 'react';
import { MapPin, Calendar, Users, DollarSign, Sparkles, Clock, Star } from 'lucide-react';

const AIItineraryPage: React.FC = () => {
  const [formData, setFormData] = useState({
    destination: '',
    duration: '',
    budget: '',
    travelers: '',
    interests: [] as string[],
    travelStyle: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<any>(null);

  const interestOptions = [
    'Adventure', 'Culture', 'Food', 'History', 'Nature', 'Photography',
    'Shopping', 'Nightlife', 'Museums', 'Architecture', 'Beaches', 'Mountains'
  ];

  const travelStyles = [
    'Budget Backpacker', 'Mid-range Explorer', 'Luxury Traveler', 
    'Family Friendly', 'Solo Adventure', 'Romantic Getaway'
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateItinerary = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockItinerary = {
      destination: formData.destination,
      duration: formData.duration,
      totalBudget: formData.budget,
      days: [
        {
          day: 1,
          title: 'Arrival & City Exploration',
          activities: [
            { time: '10:00 AM', activity: 'Arrive and check into hotel', cost: '$150' },
            { time: '2:00 PM', activity: 'Walking tour of historic district', cost: '$25' },
            { time: '7:00 PM', activity: 'Welcome dinner at local restaurant', cost: '$45' }
          ]
        },
        {
          day: 2,
          title: 'Cultural Immersion',
          activities: [
            { time: '9:00 AM', activity: 'Visit main museum', cost: '$20' },
            { time: '1:00 PM', activity: 'Traditional lunch experience', cost: '$35' },
            { time: '4:00 PM', activity: 'Local market exploration', cost: '$15' }
          ]
        },
        {
          day: 3,
          title: 'Adventure Day',
          activities: [
            { time: '8:00 AM', activity: 'Outdoor adventure activity', cost: '$80' },
            { time: '12:00 PM', activity: 'Picnic lunch', cost: '$20' },
            { time: '3:00 PM', activity: 'Scenic viewpoint visit', cost: '$10' }
          ]
        }
      ]
    };
    
    setGeneratedItinerary(mockItinerary);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-indigo-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-800">AI Itinerary Generator</h1>
          </div>
          <p className="text-xl text-gray-600">Let AI create your perfect travel itinerary</p>
        </div>

        {!generatedItinerary ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Destination
                </label>
                <input
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                  placeholder="Where do you want to go?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Duration
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select duration</option>
                  <option value="1-2 days">1-2 days</option>
                  <option value="3-5 days">3-5 days</option>
                  <option value="1 week">1 week</option>
                  <option value="2 weeks">2 weeks</option>
                  <option value="1 month">1 month</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-1" />
                  Budget Range
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select budget</option>
                  <option value="$500-1000">$500-1000</option>
                  <option value="$1000-2500">$1000-2500</option>
                  <option value="$2500-5000">$2500-5000</option>
                  <option value="$5000+">$5000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Users className="w-4 h-4 inline mr-1" />
                  Number of Travelers
                </label>
                <select
                  value={formData.travelers}
                  onChange={(e) => setFormData(prev => ({ ...prev, travelers: e.target.value }))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select travelers</option>
                  <option value="1">Solo (1 person)</option>
                  <option value="2">Couple (2 people)</option>
                  <option value="3-4">Small group (3-4 people)</option>
                  <option value="5+">Large group (5+ people)</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Travel Interests (select all that apply)
              </label>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => handleInterestToggle(interest)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.interests.includes(interest)
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Travel Style
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {travelStyles.map((style) => (
                  <button
                    key={style}
                    onClick={() => setFormData(prev => ({ ...prev, travelStyle: style }))}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      formData.travelStyle === style
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={generateItinerary}
                disabled={!formData.destination || !formData.duration || isGenerating}
                className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center mx-auto"
              >
                {isGenerating ? (
                  <>
                    <Clock className="w-5 h-5 mr-2 animate-spin" />
                    Generating Your Perfect Itinerary...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate AI Itinerary
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Your AI-Generated Itinerary
              </h2>
              <p className="text-gray-600">
                {generatedItinerary.destination} • {generatedItinerary.duration} • {generatedItinerary.totalBudget}
              </p>
            </div>

            <div className="space-y-6">
              {generatedItinerary.days.map((day: any) => (
                <div key={day.day} className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                    <span className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm mr-3">
                      {day.day}
                    </span>
                    {day.title}
                  </h3>
                  <div className="space-y-3">
                    {day.activities.map((activity: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="font-medium text-gray-700 mr-4">{activity.time}</span>
                          <span className="text-gray-800">{activity.activity}</span>
                        </div>
                        <span className="text-indigo-600 font-semibold">{activity.cost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-center space-x-4">
              <button
                onClick={() => setGeneratedItinerary(null)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Generate New Itinerary
              </button>
              <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                Save Itinerary
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIItineraryPage;