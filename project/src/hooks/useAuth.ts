import { useState, useEffect } from 'react';
import { authService, AuthState } from '../lib/auth';

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>(authService.getState());

  useEffect(() => {
    console.log('useAuth: Setting up auth listener');
    
    // Subscribe to auth state changes
    const unsubscribe = authService.subscribe((newState) => {
      console.log('useAuth: Auth state updated:', newState);
      setAuthState(newState);
    });

    // Initialize auth service if not already done
    if (!authState.isAuthenticated && !authState.isLoading) {
      console.log('useAuth: Initializing auth service');
      authService.initialize();
    }

    return unsubscribe;
  }, []);

  return {
    ...authState,
    login: authService.login.bind(authService),
    register: authService.register.bind(authService),
    loginWithGoogle: authService.loginWithGoogle.bind(authService),
    logout: authService.logout.bind(authService),
    requestPasswordReset: authService.requestPasswordReset.bind(authService),
    resetPassword: authService.resetPassword.bind(authService),
    verifyEmail: authService.verifyEmail.bind(authService),
    refreshToken: authService.refreshToken.bind(authService)
  };
}