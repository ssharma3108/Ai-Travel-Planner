import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Plane, MapPin, Calendar, DollarSign } from 'lucide-react';
import { cn } from '../../lib/utils';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

const QUICK_ACTIONS = [
  { icon: Plane, text: 'Plan a trip', action: 'plan_trip' },
  { icon: MapPin, text: 'Popular destinations', action: 'destinations' },
  { icon: Calendar, text: 'Best time to visit', action: 'best_time' },
  { icon: DollarSign, text: 'Budget planning', action: 'budget' },
];

const SAMPLE_RESPONSES = {
  greeting: {
    text: "Hello! I'm your AI travel assistant. I can help you plan amazing trips, find destinations, and answer travel questions. How can I assist you today?",
    suggestions: ['Plan a trip to Paris', 'Show me budget destinations', 'Best time to visit Japan', 'Help with booking']
  },
  plan_trip: {
    text: "I'd love to help you plan your trip! To get started, could you tell me:\n\n• Where would you like to go?\n• When are you planning to travel?\n• What's your approximate budget?\n• What type of experience are you looking for?",
    suggestions: ['Paris, France', 'Tokyo, Japan', 'Bali, Indonesia', 'New York, USA']
  },
  destinations: {
    text: "Here are some of our most popular destinations:\n\n🇫🇷 **Paris, France** - Romance and culture\n🇯🇵 **Tokyo, Japan** - Modern meets traditional\n🇮🇩 **Bali, Indonesia** - Tropical paradise\n🇪🇸 **Barcelona, Spain** - Art and architecture\n🇦🇪 **Dubai, UAE** - Luxury and adventure\n\nWhich one interests you most?",
    suggestions: ['Tell me about Paris', 'Tokyo travel guide', 'Bali packages', 'Barcelona attractions']
  },
  best_time: {
    text: "The best time to travel depends on your destination! Here are some general guidelines:\n\n🌸 **Spring (Mar-May)**: Europe, Japan\n☀️ **Summer (Jun-Aug)**: Northern destinations\n🍂 **Fall (Sep-Nov)**: India, Southeast Asia\n❄️ **Winter (Dec-Feb)**: Tropical destinations\n\nWhich destination are you considering?",
    suggestions: ['Europe in spring', 'Asia in winter', 'Best weather destinations', 'Avoid crowds tips']
  },
  budget: {
    text: "I can help you plan within any budget! Here's how we categorize trips:\n\n💰 **Budget ($150-200/day)**: Hostels, local food, public transport\n💳 **Moderate ($200-400/day)**: Mid-range hotels, mix of experiences\n💎 **Luxury ($400+/day)**: Premium hotels, exclusive experiences\n\nWhat's your preferred budget range?",
    suggestions: ['Budget travel tips', 'Mid-range recommendations', 'Luxury experiences', 'Save money traveling']
  }
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Send welcome message when chatbot opens for the first time
      setTimeout(() => {
        addBotMessage(SAMPLE_RESPONSES.greeting.text, SAMPLE_RESPONSES.greeting.suggestions);
      }, 500);
    }
  }, [isOpen]);

  const addMessage = (text: string, sender: 'user' | 'bot', suggestions?: string[]) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      suggestions
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addBotMessage = (text: string, suggestions?: string[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(text, 'bot', suggestions);
    }, 1000 + Math.random() * 1000); // Random delay for more natural feel
  };

  const handleQuickAction = (action: string) => {
    const response = SAMPLE_RESPONSES[action as keyof typeof SAMPLE_RESPONSES];
    if (response) {
      addBotMessage(response.text, response.suggestions);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    addMessage(suggestion, 'user');
    handleUserMessage(suggestion);
  };

  const handleUserMessage = (message: string) => {
    const lowerMessage = message.toLowerCase();
    
    // Simple keyword-based responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
      addBotMessage(SAMPLE_RESPONSES.greeting.text, SAMPLE_RESPONSES.greeting.suggestions);
    } else if (lowerMessage.includes('plan') || lowerMessage.includes('trip')) {
      addBotMessage(SAMPLE_RESPONSES.plan_trip.text, SAMPLE_RESPONSES.plan_trip.suggestions);
    } else if (lowerMessage.includes('destination') || lowerMessage.includes('where')) {
      addBotMessage(SAMPLE_RESPONSES.destinations.text, SAMPLE_RESPONSES.destinations.suggestions);
    } else if (lowerMessage.includes('when') || lowerMessage.includes('time') || lowerMessage.includes('weather')) {
      addBotMessage(SAMPLE_RESPONSES.best_time.text, SAMPLE_RESPONSES.best_time.suggestions);
    } else if (lowerMessage.includes('budget') || lowerMessage.includes('cost') || lowerMessage.includes('price')) {
      addBotMessage(SAMPLE_RESPONSES.budget.text, SAMPLE_RESPONSES.budget.suggestions);
    } else if (lowerMessage.includes('paris')) {
      addBotMessage(
        "Paris is absolutely magical! 🇫🇷 Here's what I recommend:\n\n✨ **Must-see**: Eiffel Tower, Louvre, Notre-Dame\n🍽️ **Food**: Try croissants, macarons, and wine\n🏨 **Stay**: Le Marais or Saint-Germain areas\n💰 **Budget**: €200-400 per day\n\nWould you like me to create a detailed Paris itinerary for you?",
        ['5-day Paris itinerary', 'Paris on a budget', 'Best Paris hotels', 'Paris food guide']
      );
    } else if (lowerMessage.includes('tokyo')) {
      addBotMessage(
        "Tokyo is incredible! 🇯🇵 Here's your guide:\n\n🏮 **Culture**: Senso-ji Temple, Imperial Palace\n🍣 **Food**: Sushi, ramen, street food in Shibuya\n🛍️ **Shopping**: Harajuku, Ginza districts\n🌸 **Best time**: Spring (cherry blossoms) or fall\n\nShall I help you plan a Tokyo adventure?",
        ['Tokyo 7-day plan', 'Cherry blossom season', 'Tokyo food tour', 'Best Tokyo districts']
      );
    } else if (lowerMessage.includes('booking') || lowerMessage.includes('book')) {
      addBotMessage(
        "I can definitely help with booking! 📅 Here's what I can assist with:\n\n✈️ **Flights**: Find best deals and routes\n🏨 **Hotels**: From budget to luxury options\n🎫 **Packages**: Complete travel packages\n🚗 **Transport**: Local transportation options\n\nWhat would you like to book?",
        ['Book a package', 'Find flights', 'Hotel recommendations', 'Complete trip booking']
      );
    } else {
      // Generic helpful response
      addBotMessage(
        "That's a great question! I'm here to help with all your travel needs. I can assist with:\n\n🗺️ Trip planning and itineraries\n🏖️ Destination recommendations\n💰 Budget planning and tips\n📅 Best travel times\n🎫 Booking assistance\n\nWhat specific aspect of travel planning interests you most?",
        ['Plan my trip', 'Show destinations', 'Budget advice', 'Booking help']
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addMessage(inputValue, 'user');
      handleUserMessage(inputValue);
      setInputValue('');
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <>
      {/* Chat Button - Now positioned on the right */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          'fixed bottom-6 right-6 p-4 bg-primary-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-primary-700 hover:scale-110 z-40',
          isOpen && 'opacity-0 pointer-events-none'
        )}
        aria-label="Open chat"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window - Now positioned on the right */}
      <div className={cn(
        'fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-lg shadow-2xl transition-all duration-300 z-50 flex flex-col',
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      )}>
        {/* Header */}
        <div className="bg-primary-600 text-white p-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
              <Bot size={18} />
            </div>
            <div>
              <h3 className="font-semibold">TravelAI Assistant</h3>
              <p className="text-xs text-primary-100">Always here to help</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="p-4 border-b border-gray-100">
            <p className="text-sm text-gray-600 mb-3">Quick actions:</p>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_ACTIONS.map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleQuickAction(action.action)}
                    className="flex items-center p-2 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Icon size={16} className="mr-2 text-primary-600" />
                    {action.text}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={cn(
              'flex',
              message.sender === 'user' ? 'justify-end' : 'justify-start'
            )}>
              <div className={cn(
                'max-w-[80%] rounded-lg p-3',
                message.sender === 'user' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-800'
              )}>
                <div className="flex items-start">
                  {message.sender === 'bot' && (
                    <Bot size={16} className="mr-2 mt-0.5 text-primary-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    <p className={cn(
                      'text-xs mt-1',
                      message.sender === 'user' ? 'text-primary-100' : 'text-gray-500'
                    )}>
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                  {message.sender === 'user' && (
                    <User size={16} className="ml-2 mt-0.5 flex-shrink-0" />
                  )}
                </div>
                
                {/* Suggestions */}
                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="mt-3 space-y-1">
                    {message.suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="block w-full text-left text-xs bg-white/10 hover:bg-white/20 rounded px-2 py-1 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                <div className="flex items-center">
                  <Bot size={16} className="mr-2 text-primary-600" />
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me anything about travel..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}