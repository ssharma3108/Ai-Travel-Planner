import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md">
        <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin size={48} className="text-primary-500" />
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Oops! You're Lost</h1>
        <p className="text-gray-600 mb-8">
          It seems like you've taken a wrong turn on your journey. 
          The page you're looking for has moved or doesn't exist.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
          <Link to="/plan" className="btn btn-outline">
            Plan a Trip
          </Link>
        </div>
        
        <div className="mt-12">
          <p className="text-sm text-gray-500">
            Looking for something specific? Try exploring our <Link to="/" className="text-primary-600 hover:underline">destinations</Link> or 
            browsing our <Link to="/packages" className="text-primary-600 hover:underline">tour packages</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}