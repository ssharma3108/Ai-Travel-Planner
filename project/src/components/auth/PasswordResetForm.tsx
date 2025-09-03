import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { passwordUtils } from '../../lib/auth';
import { cn } from '../../lib/utils';

interface PasswordResetFormData {
  password: string;
  confirmPassword: string;
}

interface PasswordResetFormProps {
  token: string;
  onSuccess: () => void;
}

export function PasswordResetForm({ token, onSuccess }: PasswordResetFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { resetPassword } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm<PasswordResetFormData>();

  const watchedPassword = watch('password', '');

  const onSubmit = async (data: PasswordResetFormData) => {
    setIsSubmitting(true);
    setMessage(null);

    try {
      const result = await resetPassword(token, data.password);
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        setMessage({ type: 'error', text: result.message });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPasswordValid = watchedPassword.length >= 8;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Reset Your Password</h2>
        <p className="text-gray-600">
          Enter your new password below.
        </p>
      </div>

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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Password Field */}
        <div>
          <label htmlFor="password" className="form-label">
            New Password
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
              placeholder="Enter your new password (min 8 characters)"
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
            Confirm New Password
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
              placeholder="Confirm your new password"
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

        <button
          type="submit"
          disabled={isSubmitting || !isPasswordValid}
          className="btn btn-primary w-full"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Resetting password...
            </div>
          ) : (
            'Reset Password'
          )}
        </button>
      </form>

      {/* Demo Helper */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Demo Mode</h4>
        <p className="text-xs text-blue-800 mb-2">
          In demo mode, you can test password reset with any token. Check the browser console for reset links.
        </p>
        <p className="text-xs text-blue-700">
          Last reset token: {localStorage.getItem('lastPasswordResetToken') || 'None'}
        </p>
      </div>

      {/* Simplified Password Info */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Password Requirements</h4>
        <p className="text-xs text-gray-600">
          Your new password must be at least 8 characters long. We've simplified our password requirements for better user experience.
        </p>
      </div>
    </div>
  );
}