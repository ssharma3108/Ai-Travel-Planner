import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AuthModal } from '../components/auth/AuthModal';
import { PasswordResetForm } from '../components/auth/PasswordResetForm';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get('mode') as 'login' | 'register' | 'reset' || 'login';
  const token = searchParams.get('token');
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleSuccess = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  const handleClose = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  if (mode === 'reset' && token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <PasswordResetForm 
            token={token} 
            onSuccess={() => {
              // Redirect to login after successful password reset
              navigate('/auth?mode=login');
            }} 
          />
        </div>
      </div>
    );
  }

  return (
    <AuthModal
      isOpen={isModalOpen}
      onClose={handleClose}
      initialMode={mode === 'reset' ? 'forgot-password' : mode}
    />
  );
}