import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { GoogleSignInButton } from './GoogleSignInButton';
import { passwordUtils, validationUtils, rateLimitUtils } from '../../lib/auth';
import { cn } from '../../lib/utils';

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  agreeToTerms: boolean;
}

interface RegisterFormProps {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
}

export function RegisterForm({ onSuccess, onSwitchToLogin }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { register: registerUser, loginWithGoogle } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setError
  } = useForm<RegisterFormData>();

  const watchedPassword = watch('password', '');

  const onSubmit = async (data: RegisterFormData) => {
    // Check rate limiting
    const rateLimitKey = `register_${data.email}`;
    if (rateLimitUtils.isRateLimited(rateLimitKey, 3)) {
      const remainingTime = rateLimitUtils.getRemainingTime(rateLimitKey);
      setMessage({
        type: 'error',
        text: `Too many registration attempts. Please try again in ${remainingTime} seconds.`
      });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      console.log('RegisterForm: Attempting to register user with data:', { 
        username: data.username, 
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName 
      });

      const result = await registerUser({
        username: data.username,
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName
      });

      console.log('RegisterForm: Registration result:', result);

      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        
        // Show success message briefly, then call onSuccess
        setTimeout(() => {
          console.log('RegisterForm: Calling onSuccess');
          onSuccess();
        }, 1000);
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      console.error('RegisterForm: Registration error:', error);
      setMessage({
        type: 'error',
        text: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSuccess = async (googleData: any) => {
    setIsSubmitting(true);
    setMessage(null);

    try {
      console.log('RegisterForm: Google registration data:', googleData);
      
      const result = await loginWithGoogle({
        googleId: googleData.googleId,
        email: googleData.profileObj.email,
        name: googleData.profileObj.name,
        picture: googleData.profileObj.imageUrl
      });

      console.log('RegisterForm: Google registration result:', result);

      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          console.log('RegisterForm: Google success, calling onSuccess');
          onSuccess();
        }, 1000);
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      console.error('RegisterForm: Google registration error:', error);
      setMessage({
        type: 'error',
        text: 'Google registration failed. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleFailure = (error: any) => {
    console.error('RegisterForm: Google registration failed:', error);
    setMessage({
      type: 'error',
      text: 'Google registration failed. Please try again.'
    });
  };

  const isPasswordValid = watchedPassword.length >= 8;

  return (
    <div className="space-y-6">
      {/* Message Display */}
      {message && (
        <div className={cn(
          'flex items-center p-4 rounded-lg',
          message.type === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200'
            : 'bg-red-50 text-red-800 border border-red-200'
        )}>
          {message.type === 'success' ? (
            <CheckCircle size={20} className="mr-2 flex-shrink-0" />
          ) : (
            <AlertCircle size={20} className="mr-2 flex-shrink-0" />
          )}
          <span className="text-sm">{message.text}</span>
        </div>
      )}

      {/* Google Sign Up */}
      <GoogleSignInButton
        onSuccess={handleGoogleSuccess}
        onFailure={handleGoogleFailure}
        disabled={isSubmitting}
        text="Sign up with Google"
      />

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or create account with email</span>
        </div>
      </div>

      {/* Registration Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="form-label">
              First Name
            </label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                {...register('firstName')}
                type="text"
                id="firstName"
                className="input pl-10"
                placeholder="First name"
                disabled={isSubmitting}
              />
            </div>
          </div>
          <div>
            <label htmlFor="lastName" className="form-label">
              Last Name
            </label>
            <div className="relative">
              <User size={18} className="absolute left-3 top-2.5 text-gray-400" />
              <input
                {...register('lastName')}
                type="text"
                id="lastName"
                className="input pl-10"
                placeholder="Last name"
                disabled={isSubmitting}
              />
            </div>
          </div>
        </div>

        {/* Username Field */}
        <div>
          <label htmlFor="username" className="form-label">
            Username *
          </label>
          <div className="relative">
            <User size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              {...register('username', {
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: 'Username must be at least 3 characters'
                },
                maxLength: {
                  value: 20,
                  message: 'Username must be less than 20 characters'
                },
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: 'Username can only contain letters, numbers, and underscores'
                }
              })}
              type="text"
              id="username"
              className={cn(
                'input pl-10',
                errors.username && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
              placeholder="Choose a username"
              disabled={isSubmitting}
            />
          </div>
          {errors.username && (
            <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <div className="relative">
            <Mail size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              type="email"
              id="email"
              className={cn(
                'input pl-10',
                errors.email && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
              placeholder="Enter your email"
              disabled={isSubmitting}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="form-label">
            Password *
          </label>
          <div className="relative">
            <Lock size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters long'
                }
              })}
              type={showPassword ? 'text' : 'password'}
              id="password"
              className={cn(
                'input pl-10 pr-10',
                errors.password && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
              placeholder="Create a password (min 8 characters)"
              disabled={isSubmitting}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              disabled={isSubmitting}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          
          {/* Simple Password Length Indicator */}
          {watchedPassword && (
            <div className="mt-2">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Password length</span>
                <span className={isPasswordValid ? 'text-green-600' : 'text-red-600'}>
                  {watchedPassword.length}/8 characters
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    isPasswordValid ? 'bg-green-500' : 'bg-red-500'
                  )}
                  style={{ width: `${Math.min((watchedPassword.length / 8) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}
          
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password *
          </label>
          <div className="relative">
            <Lock size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input
              {...register('confirmPassword', {
                required: 'Please confirm your password',
                validate: (value) => {
                  const password = watch('password');
                  return value === password || 'Passwords do not match';
                }
              })}
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              className={cn(
                'input pl-10 pr-10',
                errors.confirmPassword && 'border-red-500 focus:border-red-500 focus:ring-red-500'
              )}
              placeholder="Confirm your password"
              disabled={isSubmitting}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
              disabled={isSubmitting}
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Terms Agreement */}
        <div className="flex items-start">
          <input
            {...register('agreeToTerms', {
              required: 'You must agree to the terms and conditions'
            })}
            type="checkbox"
            id="agreeToTerms"
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
            disabled={isSubmitting}
          />
          <label htmlFor="agreeToTerms" className="ml-2 block text-sm text-gray-900">
            I agree to the{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-primary-600 hover:text-primary-500">
              Privacy Policy
            </a>
          </label>
        </div>
        {errors.agreeToTerms && (
          <p className="mt-1 text-sm text-red-600">{errors.agreeToTerms.message}</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting || !isPasswordValid}
          className="btn btn-primary w-full"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Creating account...
            </div>
          ) : (
            'Create Account'
          )}
        </button>
      </form>

      {/* Switch to Login */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-primary-600 hover:text-primary-500 font-medium underline"
            disabled={isSubmitting}
          >
            Sign in
          </button>
        </p>
      </div>

      {/* Demo Account Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Demo Account</h4>
        <div className="text-xs text-blue-800 space-y-1">
          <p>• Try creating an account with any email</p>
          <p>• Password must be at least 8 characters</p>
          <p>• Or use demo login: test@example.com / password123</p>
        </div>
      </div>

      {/* Simplified Password Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Password Requirements</h4>
        <p className="text-xs text-gray-600">
          Your password must be at least 8 characters long. That's it! 
          We've simplified our password requirements for better user experience.
        </p>
      </div>
    </div>
  );
}