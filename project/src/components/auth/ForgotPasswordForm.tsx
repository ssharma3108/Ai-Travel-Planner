import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { rateLimitUtils } from '../../lib/auth';
import { cn } from '../../lib/utils';

interface ForgotPasswordFormData {
  email: string;
}

interface ForgotPasswordFormProps {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
}

export function ForgotPasswordForm({ onSuccess, onSwitchToLogin }: ForgotPasswordFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { requestPasswordReset } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    // Check rate limiting
    const rateLimitKey = `forgot_password_${data.email}`;
    if (rateLimitUtils.isRateLimited(rateLimitKey, 3, 15 * 60 * 1000)) {
      const remainingTime = rateLimitUtils.getRemainingTime(rateLimitKey);
      setMessage({
        type: 'error',
        text: `Too many password reset requests. Please try again in ${Math.ceil(remainingTime / 60)} minutes.`
      });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const result = await requestPasswordReset(data.email);
      
      if (result.success) {
        setMessage({ type: 'success', text: result.message });
        
        // Show additional demo instructions
        setTimeout(() => {
          setMessage({ 
            type: 'success', 
            text: 'Password reset email sent! In demo mode, check the browser console for the reset link.' 
          });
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

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onSwitchToLogin}
        className="flex items-center text-sm text-gray-600 hover:text-gray-800"
        disabled={isSubmitting}
      >
        <ArrowLeft size={16} className="mr-1" />
        Back to login
      </button>

      {/* Description */}
      <div className="text-center">
        <p className="text-gray-600">
          Enter your email address and we'll send you a link to reset your password.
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

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="email" className="form-label">
            Email Address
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

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Sending reset link...
            </div>
          ) : (
            'Send Reset Link'
          )}
        </button>
      </form>

      {/* Demo Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Demo Mode Instructions</h4>
        <div className="text-xs text-blue-800 space-y-1">
          <p>• Try with any email address (e.g., test@example.com)</p>
          <p>• Check the browser console for the reset link</p>
          <p>• Or manually navigate to: /auth?mode=reset&token=demo-token</p>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Security Notice</h4>
        <p className="text-xs text-gray-600">
          For security reasons, we'll send the reset link to your registered email address. 
          The link will expire in 1 hour.
        </p>
      </div>
    </div>
  );
}