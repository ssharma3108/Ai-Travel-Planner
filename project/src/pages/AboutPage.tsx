import { useState, useEffect } from 'react';
import { Mail, Linkedin, Twitter, Github, MapPin, Users, Code, Sparkles, Heart, Target, Lightbulb, Rocket, Star, Quote } from 'lucide-react';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const teamMembers = [
    {
      name: 'Shreshtha Vashishtha',
      role: 'Founder & CEO',
      description: 'Visionary, product lead, business driver',
      image: '/SV.jpeg',
      bio: 'Passionate about revolutionizing travel through AI. With a background in product management and business strategy, Shreshtha leads the vision of making travel planning accessible to everyone.',
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'shreshtha@travelai.com'
      }
    },
    {
      name: 'Shivam Sharma',
      role: 'Co-Founder & CTO',
      description: 'Technical lead, backend, AI integration',
      image: '/shivam.jpeg',
      bio: 'AI enthusiast and full-stack developer with expertise in machine learning and scalable systems. Shivam architected the AI engine that powers our intelligent travel recommendations.',
      social: {
        linkedin: '#',
        twitter: '#',
        github: '#',
        email: 'shivam@travelai.com'
      }
    }
  ];

  const techStack = [
    {
      name: 'Next.js',
      description: 'React framework for production',
      icon: '⚛️',
      color: 'bg-gray-900 text-white'
    },
    {
      name: 'Tailwind CSS',
      description: 'Utility-first CSS framework',
      icon: '🎨',
      color: 'bg-cyan-500 text-white'
    },
    {
      name: 'Firebase',
      description: 'Backend-as-a-Service platform',
      icon: '🔥',
      color: 'bg-orange-500 text-white'
    },
    {
      name: 'OpenAI API',
      description: 'AI-powered recommendations',
      icon: '🤖',
      color: 'bg-green-600 text-white'
    }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We leverage cutting-edge AI to solve real travel problems'
    },
    {
      icon: Heart,
      title: 'User-Centric',
      description: 'Every feature is designed with our travelers in mind'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Accurate, personalized recommendations for every journey'
    },
    {
      icon: Rocket,
      title: 'Growth',
      description: 'Continuously evolving to serve travelers better'
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      quote: "TravelAI made planning my family trip to Varanasi so simple! The personalized itinerary included all the spiritual sites we wanted to visit, with perfect timing for the Ganga Aarti ceremony.",
      rating: 5,
      trip: "Spiritual Journey to Varanasi"
    },
    {
      name: "Raj Patel",
      location: "Delhi, India",
      image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      quote: "The budget recommendations were spot-on for my backpacking trip across South India. I appreciated how the app suggested affordable yet authentic local experiences.",
      rating: 4,
      trip: "South India Backpacking"
    },
    {
      name: "Ananya Gupta",
      location: "Bangalore, India",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      quote: "As a solo female traveler, safety was my priority. TravelAI provided excellent safety tips for each destination and real-time alerts during my journey through Rajasthan.",
      rating: 5,
      trip: "Rajasthan Cultural Tour"
    },
    {
      name: "Vikram Singh",
      location: "Jaipur, India",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      quote: "The AI recommendations for our honeymoon in Kerala were perfect! From houseboat stays to ayurvedic retreats, every suggestion matched exactly what we were looking for.",
      rating: 5,
      trip: "Kerala Honeymoon Package"
    }
  ];

  return (
    <div className="pt-20 pb-16 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg')] bg-cover bg-center opacity-10"></div>
        
        <div className="relative container mx-auto px-4 md:px-6 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              About TravelAI
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              AI-powered Travel Planning Made Simple
            </p>
            <div className="mt-8 flex justify-center">
              <div className="flex items-center space-x-6 text-primary-200">
                <div className="flex items-center">
                  <Users size={20} className="mr-2" />
                  <span>10,000+ Happy Travelers</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="mr-2" />
                  <span>50+ Countries</span>
                </div>
                <div className="flex items-center">
                  <Sparkles size={20} className="mr-2" />
                  <span>AI-Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
                Our Story
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    TravelAI was born from a simple frustration: planning the perfect trip shouldn't take weeks of research. 
                    Our founder, Shreshtha, spent countless hours planning a family vacation, juggling multiple websites, 
                    reviews, and recommendations.
                  </p>
                  
                  <p className="text-lg text-gray-700 leading-relaxed">
                    That's when the idea struck – what if AI could understand your preferences, budget, and travel style 
                    to create personalized itineraries in minutes? Together with co-founder Shivam, they set out to 
                    revolutionize travel planning.
                  </p>
                  
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Today, TravelAI helps thousands of travelers discover amazing destinations and create unforgettable 
                    experiences, all powered by cutting-edge artificial intelligence.
                  </p>
                  
                  <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-500">
                    <p className="text-primary-800 font-medium italic">
                      "We believe that everyone deserves to travel smart, not hard. Our AI doesn't just plan trips – 
                      it crafts experiences tailored to your unique story."
                    </p>
                    <p className="text-primary-600 text-sm mt-2">— Shreshtha Vashishtha, Founder & CEO</p>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src="https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg?auto=compress&cs=tinysrgb&w=800" 
                      alt="Travel planning inspiration"
                      className="w-full h-96 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 text-white">
                      <p className="text-lg font-semibold">From Idea to Reality</p>
                      <p className="text-sm opacity-90">Transforming travel planning since 2024</p>
                    </div>
                  </div>
                  
                  {/* Floating stats */}
                  <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4 border">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-600">2024</div>
                      <div className="text-sm text-gray-600">Founded</div>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">10K+</div>
                      <div className="text-sm text-gray-600">Trips Planned</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
              Our Values
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center"
                  >
                    <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={32} className="text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What Travelers Say Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`transition-all duration-1000 delay-350 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-900">
              What Travelers Say
            </h2>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-12">
              Don't just take our word for it. Here's what travelers across India have to say about their experiences with TravelAI.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-primary-100"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4 flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={`${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} mr-1`} 
                      />
                    ))}
                  </div>
                  
                  <div className="relative mb-4">
                    <Quote size={24} className="absolute -top-2 -left-2 text-primary-100 opacity-50" />
                    <p className="text-gray-700 italic relative z-10 pl-4">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  
                  <p className="text-sm text-primary-600 font-medium mt-4 pt-4 border-t border-gray-100">
                    Trip: {testimonial.trip}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-10">
              <button className="btn btn-outline border-primary-600 text-primary-600 hover:bg-primary-50">
                View More Testimonials
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900">
              Meet the Team
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {teamMembers.map((member, index) => (
                <div 
                  key={index}
                  className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-primary-100 group-hover:ring-primary-300 transition-all duration-300">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                        <Sparkles size={16} className="text-white" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2 text-gray-900">{member.name}</h3>
                    <p className="text-primary-600 font-semibold mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-4">{member.description}</p>
                    <p className="text-gray-700 leading-relaxed mb-6">{member.bio}</p>
                    
                    <div className="flex space-x-4">
                      {member.social.linkedin && (
                        <a 
                          href={member.social.linkedin}
                          className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
                        >
                          <Linkedin size={18} />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a 
                          href={member.social.twitter}
                          className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition-colors"
                        >
                          <Twitter size={18} />
                        </a>
                      )}
                      {member.social.github && (
                        <a 
                          href={member.social.github}
                          className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-900 transition-colors"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      <a 
                        href={`mailto:${member.social.email}`}
                        className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white hover:bg-green-700 transition-colors"
                      >
                        <Mail size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
              Our Tech Stack
            </h2>
            <p className="text-xl text-gray-300 text-center mb-12 max-w-3xl mx-auto">
              Built with modern technologies to deliver fast, reliable, and intelligent travel planning experiences
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {techStack.map((tech, index) => (
                <div 
                  key={index}
                  className="group bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:-translate-y-2 text-center border border-gray-700"
                >
                  <div className="text-4xl mb-4">{tech.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{tech.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{tech.description}</p>
                  <div className={`mt-4 inline-block px-3 py-1 rounded-full text-xs font-medium ${tech.color}`}>
                    Production Ready
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <div className="inline-flex items-center bg-gray-800 rounded-full px-6 py-3 border border-gray-700">
                <Code size={20} className="mr-2 text-primary-400" />
                <span className="text-gray-300">Powered by cutting-edge AI and modern web technologies</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className={`transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Get in Touch
              </h2>
              <p className="text-xl text-primary-100 max-w-2xl mx-auto">
                Have questions about TravelAI? We'd love to hear from you. 
                Reach out and let's start planning your next adventure together.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                <p className="text-primary-100 mb-4">Get in touch for support or partnerships</p>
                <a 
                  href="mailto:hello@travelai.com"
                  className="text-white hover:text-primary-200 transition-colors font-medium"
                >
                  hello@travelai.com
                </a>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Twitter size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <p className="text-primary-100 mb-4">Stay updated with our latest features</p>
                <a 
                  href="#"
                  className="text-white hover:text-primary-200 transition-colors font-medium"
                >
                  @TravelAI
                </a>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Linkedin size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Connect</h3>
                <p className="text-primary-100 mb-4">Professional networking and updates</p>
                <a 
                  href="#"
                  className="text-white hover:text-primary-200 transition-colors font-medium"
                >
                  TravelAI Company
                </a>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <div className="inline-flex items-center space-x-6">
                <a 
                  href="#" 
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Twitter size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a 
                  href="#" 
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Github size={20} />
                </a>
                <a 
                  href="mailto:hello@travelai.com" 
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}