@@ .. @@
 import React from 'react';
+import { Link } from 'react-router-dom';
 import { MapPin, Sparkles, Calendar } from 'lucide-react';
 
 const HeroSection: React.FC = () => {
   return (
     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
       {/* Background */}
       <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
         <div className="absolute inset-0 bg-black/20"></div>
         <div 
           className="absolute inset-0 opacity-30"
           style={{
             backgroundImage: 'url("https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg")',
             backgroundSize: 'cover',
             backgroundPosition: 'center'
           }}
         ></div>
       </div>
 
       {/* Content */}
       <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
         <div className="mb-6">
           <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
             TravelAI
           </h1>
           <p className="text-xl md:text-2xl text-blue-100 mb-8">
             AI-Powered Travel Planning with Interactive Maps
           </p>
         </div>
 
         {/* Action Cards */}
         <div className="grid md:grid-cols-3 gap-6 mb-8">
-          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
+          <Link to="/plan" className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group block">
             <MapPin className="w-8 h-8 text-blue-300 mb-4 mx-auto group-hover:scale-110 transition-transform" />
             <h3 className="text-xl font-semibold mb-2">Start Planning</h3>
             <p className="text-blue-100">Create your personalized itinerary</p>
-          </div>
+          </Link>
 
-          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
+          <Link to="/ai-itinerary" className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group block">
             <Sparkles className="w-8 h-8 text-purple-300 mb-4 mx-auto group-hover:scale-110 transition-transform" />
             <h3 className="text-xl font-semibold mb-2">AI Itinerary Generator</h3>
             <p className="text-blue-100">Let AI plan your perfect trip</p>
-          </div>
+          </Link>
 
           <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 hover:bg-white/20 transition-all duration-300 cursor-pointer group">
             <Calendar className="w-8 h-8 text-green-300 mb-4 mx-auto group-hover:scale-110 transition-transform" />
             <h3 className="text-xl font-semibold mb-2">Pilgrimage Guide</h3>
             <p className="text-blue-100">Sacred journeys and spiritual destinations</p>
           </div>
         </div>
 
         {/* CTA Button */}
         <div>
-          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
+          <Link to="/plan" className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
             Start Your Journey
-          </button>
+          </Link>
         </div>
       </div>
 
       {/* Floating Elements */}
       <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
       <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
       <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-indigo-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
     </section>
   );
 };
 
 export default HeroSection;