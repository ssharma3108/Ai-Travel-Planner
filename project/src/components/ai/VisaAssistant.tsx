import { useState, useEffect } from 'react';
import { FileText, Clock, DollarSign, MapPin, Phone, Globe, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { getVisaRequirements, VisaRequirement } from '../../lib/aiServices';
import { COUNTRIES } from '../../lib/utils';

interface VisaAssistantProps {
  destination: string;
  nationality?: string;
}

export function VisaAssistant({ destination, nationality = 'US' }: VisaAssistantProps) {
  const [visaInfo, setVisaInfo] = useState<VisaRequirement | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedNationality, setSelectedNationality] = useState(nationality);

  useEffect(() => {
    loadVisaRequirements();
  }, [destination, selectedNationality]);

  const loadVisaRequirements = async () => {
    setLoading(true);
    try {
      const requirements = await getVisaRequirements(selectedNationality, destination);
      setVisaInfo(requirements);
    } catch (error) {
      console.error('Failed to load visa requirements:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!visaInfo) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">
          <AlertCircle size={48} className="mx-auto mb-4 text-gray-400" />
          <p>Unable to load visa requirements. Please try again later.</p>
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
            <h3 className="text-2xl font-bold mb-2">Visa & Document Requirements</h3>
            <p className="text-blue-100">For travel from {COUNTRIES.find(c => c.code === selectedNationality)?.name} to {destination}</p>
          </div>
          <FileText size={48} className="text-blue-200" />
        </div>
      </div>

      {/* Nationality Selector */}
      <div className="p-6 border-b border-gray-200">
        <label htmlFor="nationality" className="block text-sm font-medium text-gray-700 mb-2">
          Your Nationality
        </label>
        <select
          id="nationality"
          value={selectedNationality}
          onChange={(e) => setSelectedNationality(e.target.value)}
          className="w-full md:w-auto border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          {COUNTRIES.map(country => (
            <option key={country.code} value={country.code}>
              {country.flag} {country.name}
            </option>
          ))}
        </select>
      </div>

      {/* Visa Status */}
      <div className="p-6">
        <div className={`flex items-center p-4 rounded-lg mb-6 ${
          visaInfo.required 
            ? 'bg-yellow-50 border border-yellow-200' 
            : 'bg-green-50 border border-green-200'
        }`}>
          {visaInfo.required ? (
            <AlertCircle className="text-yellow-600 mr-3\" size={24} />
          ) : (
            <CheckCircle className="text-green-600 mr-3" size={24} />
          )}
          <div>
            <h4 className={`font-semibold ${visaInfo.required ? 'text-yellow-800' : 'text-green-800'}`}>
              {visaInfo.required ? 'Visa Required' : 'No Visa Required'}
            </h4>
            <p className={`text-sm ${visaInfo.required ? 'text-yellow-700' : 'text-green-700'}`}>
              {visaInfo.required 
                ? `You need a ${visaInfo.type} to enter ${destination}`
                : `You can enter ${destination} without a visa`
              }
            </p>
          </div>
        </div>

        {visaInfo.required && (
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Clock className="text-blue-600 mr-2" size={20} />
                  <span className="font-medium">Processing Time</span>
                </div>
                <p className="text-gray-700">{visaInfo.processingTime}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <DollarSign className="text-green-600 mr-2" size={20} />
                  <span className="font-medium">Visa Fee</span>
                </div>
                <p className="text-gray-700">${visaInfo.cost}</p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <FileText className="text-purple-600 mr-2" size={20} />
                  <span className="font-medium">Visa Type</span>
                </div>
                <p className="text-gray-700">{visaInfo.type}</p>
              </div>
            </div>

            {/* Required Documents */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Required Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {visaInfo.documents.map((document, index) => (
                  <div key={index} className="flex items-start p-3 bg-blue-50 rounded-lg">
                    <CheckCircle className="text-blue-600 mr-3 mt-0.5 flex-shrink-0" size={16} />
                    <span className="text-blue-800 text-sm">{document}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Embassy Information */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-4 flex items-center">
                <Globe className="mr-2 text-blue-600" size={20} />
                Embassy Information
              </h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="text-gray-500 mr-3 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-medium text-gray-800">Address</p>
                    <p className="text-gray-600 text-sm">{visaInfo.embassyInfo.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-gray-500 mr-3 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-medium text-gray-800">Phone</p>
                    <p className="text-gray-600 text-sm">{visaInfo.embassyInfo.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <ExternalLink className="text-gray-500 mr-3 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-medium text-gray-800">Website</p>
                    <a 
                      href={visaInfo.embassyInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      {visaInfo.embassyInfo.website}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Start Visa Application
              </button>
              <button className="flex-1 border border-blue-600 text-blue-600 py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors font-medium">
                Download Checklist
              </button>
            </div>
          </div>
        )}

        {!visaInfo.required && (
          <div className="space-y-4">
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">What you need to know:</h4>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Valid passport (minimum 6 months validity)</li>
                <li>• Return or onward ticket</li>
                <li>• Proof of sufficient funds</li>
                <li>• Accommodation confirmation</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Maximum stay:</h4>
              <p className="text-blue-700 text-sm">
                Typically 30-90 days for tourism purposes. Check with immigration upon arrival.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}