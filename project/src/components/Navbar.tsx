import { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Plane, ChevronDown, Sun, Moon, User, LogIn, UserPlus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { UserMenu } from './auth/UserMenu';
import { AuthModal } from './auth/AuthModal';
import { useTheme } from './ui/ThemeProvider';

type NavbarProps = {
  isScrolled: boolean;
};

interface DropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Plan Trip',
    dropdown: [
      { label: 'Start Planning', href: '/plan', description: 'Create your personalized itinerary' },
      { label: 'AI Itinerary Generator', href: '/plan', description: 'Let AI plan your perfect trip' },
      { label: 'Pilgrimage Guide', href: '/pilgrimage', description: 'Sacred journeys and spiritual destinations' }
    ]
  },
  {
    label: 'Explore',
    dropdown: [
      { label: 'Packages', href: '/packages', description: 'Curated travel packages' },
      { label: 'Transport & Stay', href: '/transport', description: 'Flights, hotels, and more' },
      { label: 'Popular Destinations', href: '/#destinations', description: 'Trending travel spots' }
    ]
  },
  {
    label: 'Tools',
    dropdown: [
      { label: 'Budget Calculator', href: '/budget', description: 'Plan your travel budget' },
      { label: 'Interactive Map', href: '/map', description: 'Explore destinations visually' },
      { label: 'Travel Calendar', href: '/calendar', description: 'Find the best travel dates' }
    ]
  }
];

export function Navbar({ isScrolled }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState<string | null>(null);
  const { isAuthenticated, isLoading } = useAuth();
  const { theme, setTheme, actualTheme } = useTheme();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const toggleMobileDropdown = (label: string) => {
    setMobileActiveDropdown(mobileActiveDropdown === label ? null : label);
  };

  const toggleTheme = () => {
    setTheme(actualTheme === 'light' ? 'dark' : 'light');
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest('.mobile-menu') && !target.closest('.menu-button')) {
        setIsMenuOpen(false);
        setMobileActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, [isMenuOpen]);

  return (
    <>
      <header 
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md shadow-lg border-b border-border' 
            : 'bg-transparent'
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link 
              to="/" 
              className={cn(
                'flex items-center gap-2 text-xl font-display font-bold transition-colors z-10',
                isScrolled ? 'text-primary-600' : 'text-white'
              )}
            >
              <Plane className="h-6 w-6" />
              <span>TravelAI</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Home Link */}
              <NavLink 
                to="/" 
                end 
                className={({ isActive }) => cn(
                  'relative px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105',
                  isActive 
                    ? isScrolled 
                      ? 'text-primary-600' 
                      : 'text-white'
                    : isScrolled 
                      ? 'text-gray-700 hover:text-primary-600' 
                      : 'text-white/90 hover:text-white',
                  'after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:after:left-0',
                  isActive && 'after:w-full after:left-0'
                )}
              >
                Home
              </NavLink>

              {/* About Link */}
              <NavLink 
                to="/about" 
                className={({ isActive }) => cn(
                  'relative px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105',
                  isActive 
                    ? isScrolled 
                      ? 'text-primary-600' 
                      : 'text-white'
                    : isScrolled 
                      ? 'text-gray-700 hover:text-primary-600' 
                      : 'text-white/90 hover:text-white',
                  'after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full hover:after:left-0',
                  isActive && 'after:w-full after:left-0'
                )}
              >
                About
              </NavLink>

              {/* Dropdown Navigation Items */}
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(item.label)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    className={cn(
                      'flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 group',
                      isScrolled 
                        ? 'text-gray-700 hover:text-primary-600' 
                        : 'text-white/90 hover:text-white'
                    )}
                  >
                    {item.label}
                    <ChevronDown 
                      size={16} 
                      className={cn(
                        'ml-1 transition-transform duration-200',
                        activeDropdown === item.label && 'rotate-180'
                      )} 
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {activeDropdown === item.label && item.dropdown && (
                    <div className="absolute top-full left-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 animate-scale-in z-50">
                      {item.dropdown.map((dropdownItem, index) => (
                        <Link
                          key={index}
                          to={dropdownItem.href}
                          className="block px-6 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <div className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {dropdownItem.label}
                          </div>
                          {dropdownItem.description && (
                            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                              {dropdownItem.description}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side - Theme Toggle & Auth */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={cn(
                  'p-2 rounded-full transition-all duration-200 hover:scale-110',
                  isScrolled 
                    ? 'text-gray-700 hover:text-primary-600 hover:bg-primary-50' 
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                )}
                aria-label="Toggle theme"
              >
                {actualTheme === 'light' ? (
                  <Moon size={20} />
                ) : (
                  <Sun size={20} />
                )}
              </button>
              
              {/* Auth Section */}
              {isLoading ? (
                <div className="w-8 h-8 skeleton rounded-full" />
              ) : isAuthenticated ? (
                <UserMenu />
              ) : (
                <div className="relative group">
                  <button
                    className={cn(
                      'flex items-center px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105',
                      isScrolled 
                        ? 'text-gray-700 hover:text-primary-600' 
                        : 'text-white/90 hover:text-white'
                    )}
                  >
                    <User size={18} className="mr-2" />
                    Account
                    <ChevronDown size={16} className="ml-1 transition-transform duration-200 group-hover:rotate-180" />
                  </button>

                  {/* Account Dropdown */}
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 animate-scale-in z-50">
                    <button
                      onClick={() => handleAuthClick('login')}
                      className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white"
                    >
                      <LogIn size={16} className="mr-3" />
                      Sign In
                    </button>
                    <button
                      onClick={() => handleAuthClick('register')}
                      className="flex items-center w-full px-4 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white"
                    >
                      <UserPlus size={16} className="mr-3" />
                      Create Account
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className={cn(
                'lg:hidden p-2 rounded-md transition-all duration-200 menu-button z-10',
                isScrolled 
                  ? 'text-gray-700 hover:text-primary-600 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
        </div>
        
        {/* Mobile Menu */}
        <div className={cn(
          'lg:hidden fixed inset-x-0 top-16 bg-background/95 backdrop-blur-md shadow-lg border-b border-border transition-transform duration-300 ease-in-out mobile-menu max-h-[calc(100vh-4rem)] overflow-y-auto',
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        )}>
          <div className="px-4 py-6 space-y-4">
            {/* Home Link */}
            <NavLink 
              to="/" 
              end
              className={({ isActive }) => cn(
                'block px-4 py-3 text-base font-medium rounded-lg transition-colors',
                isActive 
                  ? 'bg-primary-50 text-primary-600 border border-primary-200' 
                  : 'text-gray-700 hover:bg-gray-50'
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>

            {/* About Link */}
            <NavLink 
              to="/about"
              className={({ isActive }) => cn(
                'block px-4 py-3 text-base font-medium rounded-lg transition-colors',
                isActive 
                  ? 'bg-primary-50 text-primary-600 border border-primary-200' 
                  : 'text-gray-700 hover:bg-gray-50'
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>

            {/* Mobile Dropdown Items */}
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="space-y-2">
                <button
                  onClick={() => toggleMobileDropdown(item.label)}
                  className="flex items-center justify-between w-full px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {item.label}
                  <ChevronDown 
                    size={16} 
                    className={cn(
                      'transition-transform duration-200',
                      mobileActiveDropdown === item.label && 'rotate-180'
                    )} 
                  />
                </button>

                {/* Mobile Dropdown Content */}
                {mobileActiveDropdown === item.label && item.dropdown && (
                  <div className="ml-4 space-y-1 border-l-2 border-primary-200 dark:border-primary-800 pl-4">
                    {item.dropdown.map((dropdownItem, index) => (
                      <Link
                        key={index}
                        to={dropdownItem.href}
                        className="block py-2 px-3 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 rounded-md transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setMobileActiveDropdown(null);
                        }}
                      >
                        <div className="font-medium">{dropdownItem.label}</div>
                        {dropdownItem.description && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {dropdownItem.description}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Theme Toggle */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-base font-medium text-gray-700">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  aria-label="Toggle theme"
                >
                  {actualTheme === 'light' ? (
                    <Moon size={20} className="text-gray-700" />
                  ) : (
                    <Sun size={20} className="text-gray-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Auth Section */}
            <div className="pt-4 border-t border-gray-200">
              {isAuthenticated ? (
                <UserMenu />
              ) : (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      handleAuthClick('login');
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <LogIn size={18} className="mr-3" />
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      handleAuthClick('register');
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center w-full px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <UserPlus size={18} className="mr-3" />
                    Create Account
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </>
  );
}