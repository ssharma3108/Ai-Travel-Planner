import { Link } from 'react-router-dom';
import { Plane, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-display font-bold text-white mb-4">
              <Plane className="h-6 w-6" />
              <span>TravelAI</span>
            </Link>
            <p className="text-gray-400 mb-4">
              Plan smarter, travel better with AI-powered itineraries tailored just for you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/plan" className="text-gray-400 hover:text-white transition-colors">Plan Trip</Link></li>
              <li><Link to="/packages" className="text-gray-400 hover:text-white transition-colors">Tour Packages</Link></li>
              <li><Link to="/transport" className="text-gray-400 hover:text-white transition-colors">Transport & Stay</Link></li>
            </ul>
          </div>
          
          {/* Popular destinations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Destinations</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Paris, France</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tokyo, Japan</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Bali, Indonesia</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">New York, USA</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Barcelona, Spain</a></li>
            </ul>
          </div>
          
          {/* Contact info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-primary-400 flex-shrink-0 mt-1" />
                <span className="text-gray-400">Mathura, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-primary-400 flex-shrink-0" />
                <span className="text-gray-400">+91 78179 33966</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-primary-400 flex-shrink-0" />
                <span className="text-gray-400">ssharma80589024@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6">
          <div className="flex flex-col md:flex-row md:justify-between items-center">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} TravelAI. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}