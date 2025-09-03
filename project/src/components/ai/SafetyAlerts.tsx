import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, Cloud, Car, Activity, Info, ExternalLink, RefreshCw } from 'lucide-react';
import { getSafetyAlerts, SafetyAlert } from '../../lib/aiServices';

interface SafetyAlertsProps {
  destination: string;
}

export function SafetyAlerts({ destination }: SafetyAlertsProps) {
  const [alerts, setAlerts] = useState<SafetyAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    loadSafetyAlerts();
  }, [destination]);

  const loadSafetyAlerts = async () => {
    setLoading(true);
    try {
      const safetyAlerts = await getSafetyAlerts(destination);
      setAlerts(safetyAlerts);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to load safety alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'weather': return <Cloud size={20} />;
      case 'transport': return <Car size={20} />;
      case 'health': return <Activity size={20} />;
      case 'political': return <Shield size={20} />;
      case 'crime': return <AlertTriangle size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-50 border-green-200 text-green-800';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'high': return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getAlertBadgeColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-20 bg-gray-200 rounded"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Safety & Travel Alerts</h3>
            <p className="text-blue-100">Real-time safety information for {destination}</p>
          </div>
          <button
            onClick={loadSafetyAlerts}
            className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
            disabled={loading}
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Last Updated */}
      <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
        <p className="text-sm text-gray-600">
          Last updated: {lastUpdated.toLocaleString()}
        </p>
      </div>

      {/* Alerts */}
      <div className="p-6">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <Shield size={48} className="mx-auto mb-4 text-green-500" />
            <h4 className="text-lg font-semibold text-green-800 mb-2">All Clear!</h4>
            <p className="text-green-600">No active safety alerts for {destination} at this time.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${getAlertColor(alert.level)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <div className="mr-3">
                      {getAlertIcon(alert.type)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{alert.title}</h4>
                      <div className="flex items-center mt-1 space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertBadgeColor(alert.level)}`}>
                          {alert.level.toUpperCase()}
                        </span>
                        <span className="text-xs opacity-75 capitalize">
                          {alert.type}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mb-4 text-sm leading-relaxed">
                  {alert.description}
                </p>

                {alert.recommendations.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-medium mb-2 text-sm">Recommendations:</h5>
                    <ul className="space-y-1">
                      {alert.recommendations.map((recommendation, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <span className="mr-2 mt-1">•</span>
                          <span>{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs opacity-75">
                  <span>
                    Updated: {alert.lastUpdated.toLocaleDateString()}
                  </span>
                  <button className="flex items-center hover:underline">
                    <span className="mr-1">More info</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Emergency Contacts */}
        <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border border-red-200">
          <h4 className="font-semibold text-red-800 mb-4 flex items-center">
            <AlertTriangle className="mr-2" size={20} />
            Emergency Contacts for {destination}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium text-red-700">Emergency Services</p>
              <p className="text-red-600">Police: 112 | Fire: 112 | Medical: 112</p>
            </div>
            <div>
              <p className="font-medium text-red-700">Tourist Police</p>
              <p className="text-red-600">+1-800-TOURIST (24/7)</p>
            </div>
            <div>
              <p className="font-medium text-red-700">Embassy/Consulate</p>
              <p className="text-red-600">+1-234-567-8900</p>
            </div>
            <div>
              <p className="font-medium text-red-700">Travel Insurance</p>
              <p className="text-red-600">Check your policy for 24/7 assistance</p>
            </div>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="mt-6 bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-4">General Safety Tips</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-700">
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Keep copies of important documents</span>
            </div>
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Share your itinerary with someone at home</span>
            </div>
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Register with your embassy if staying long-term</span>
            </div>
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Keep emergency cash in multiple locations</span>
            </div>
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Stay aware of your surroundings</span>
            </div>
            <div className="flex items-start">
              <span className="mr-2">•</span>
              <span>Follow local laws and customs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}