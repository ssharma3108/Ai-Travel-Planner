import Cookies from 'js-cookie';
import validator from 'validator';

// Types
export interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  isEmailVerified: boolean;
  provider: 'local' | 'google';
  createdAt: Date;
  lastLogin?: Date;
  failedLoginAttempts: number;
  accountLocked: boolean;
  lockoutExpires?: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface PasswordResetData {
  email: string;
}

export interface GoogleAuthData {
  googleId: string;
  email: string;
  name: string;
  picture?: string;
}

// Constants
const JWT_SECRET = import.meta.env.VITE_JWT_SECRET || 'your-super-secret-jwt-key';
const TOKEN_EXPIRY = '7d';
const REFRESH_TOKEN_EXPIRY = '30d';
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION = 30 * 60 * 1000; // 30 minutes

// Browser-compatible password utilities
export const passwordUtils = {
  validate: (password: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // Simple hash function for demo purposes (in production, use proper backend hashing)
  hash: async (password: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'salt');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  },

  // Simple comparison for demo purposes
  compare: async (password: string, hashedPassword: string): Promise<boolean> => {
    if (!hashedPassword) return false;
    const hashedInput = await passwordUtils.hash(password);
    return hashedInput === hashedPassword;
  }
};

// Browser-compatible token utilities
export const tokenUtils = {
  generate: (payload: any, expiresIn: string = TOKEN_EXPIRY): string => {
    // Simple token generation for demo purposes
    // In production, this should be done on the backend
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payloadStr = btoa(JSON.stringify({ ...payload, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
    const signature = btoa('demo-signature'); // In production, use proper HMAC
    return `${header}.${payloadStr}.${signature}`;
  },

  verify: (token: string): any => {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid token format');
      }
      
      const payload = JSON.parse(atob(parts[1]));
      
      // Check expiration
      if (payload.exp && payload.exp < Date.now()) {
        throw new Error('Token expired');
      }
      
      return payload;
    } catch (error) {
      throw new Error('Invalid token');
    }
  },

  decode: (token: string): any => {
    try {
      const parts = token.split('.');
      return JSON.parse(atob(parts[1]));
    } catch (error) {
      return null;
    }
  }
};

// Cookie utilities
export const cookieUtils = {
  setAuthToken: (token: string, rememberMe: boolean = false) => {
    const expires = rememberMe ? 30 : 7; // 30 days if remember me, 7 days otherwise
    Cookies.set('authToken', token, {
      expires,
      secure: import.meta.env.PROD,
      sameSite: 'strict'
    });
  },

  getAuthToken: (): string | undefined => {
    return Cookies.get('authToken');
  },

  removeAuthToken: () => {
    Cookies.remove('authToken');
  },

  setRefreshToken: (token: string) => {
    Cookies.set('refreshToken', token, {
      expires: 30,
      secure: import.meta.env.PROD,
      sameSite: 'strict'
    });
  },

  getRefreshToken: (): string | undefined => {
    return Cookies.get('refreshToken');
  },

  removeRefreshToken: () => {
    Cookies.remove('refreshToken');
  }
};

// Validation utilities
export const validationUtils = {
  email: (email: string): boolean => {
    return validator.isEmail(email);
  },

  username: (username: string): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (username.length < 3) {
      errors.push('Username must be at least 3 characters long');
    }
    
    if (username.length > 20) {
      errors.push('Username must be less than 20 characters long');
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.push('Username can only contain letters, numbers, and underscores');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  sanitizeInput: (input: string): string => {
    return validator.escape(input.trim());
  }
};

// Mock database - In production, replace with actual database
class MockDatabase {
  private users: Map<string, User & { hashedPassword: string }> = new Map();
  private emailVerificationTokens: Map<string, { email: string; expires: Date }> = new Map();
  private passwordResetTokens: Map<string, { email: string; expires: Date }> = new Map();

  constructor() {
    // Initialize with some test data
    this.seedData();
  }

  private async seedData() {
    // Add a test user for development
    const testUser: User & { hashedPassword: string } = {
      id: '1',
      email: 'test@example.com',
      username: 'testuser',
      firstName: 'Test',
      lastName: 'User',
      isEmailVerified: true,
      provider: 'local',
      createdAt: new Date(),
      failedLoginAttempts: 0,
      accountLocked: false,
      hashedPassword: await passwordUtils.hash('password123')
    };
    this.users.set(testUser.email, testUser);

    // Add demo Google users with demo passwords for testing
    const googleUser1: User & { hashedPassword: string } = {
      id: '2',
      email: 'john.doe@gmail.com',
      username: 'johndoe',
      firstName: 'John',
      lastName: 'Doe',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      isEmailVerified: true,
      provider: 'google',
      createdAt: new Date(),
      failedLoginAttempts: 0,
      accountLocked: false,
      hashedPassword: await passwordUtils.hash('demo123')
    };
    this.users.set(googleUser1.email, googleUser1);

    const googleUser2: User & { hashedPassword: string } = {
      id: '3',
      email: 'jane.smith@gmail.com',
      username: 'janesmith',
      firstName: 'Jane',
      lastName: 'Smith',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      isEmailVerified: true,
      provider: 'google',
      createdAt: new Date(),
      failedLoginAttempts: 0,
      accountLocked: false,
      hashedPassword: await passwordUtils.hash('demo123')
    };
    this.users.set(googleUser2.email, googleUser2);
  }

  async findUserByEmail(email: string): Promise<(User & { hashedPassword: string }) | null> {
    return this.users.get(email) || null;
  }

  async findUserByUsername(username: string): Promise<(User & { hashedPassword: string }) | null> {
    for (const user of this.users.values()) {
      if (user.username === username) {
        return user;
      }
    }
    return null;
  }

  async createUser(userData: RegisterData & { hashedPassword: string }): Promise<User> {
    const user: User & { hashedPassword: string } = {
      id: Date.now().toString(),
      email: userData.email,
      username: userData.username,
      firstName: userData.firstName,
      lastName: userData.lastName,
      isEmailVerified: true, // Auto-verify for demo
      provider: 'local',
      createdAt: new Date(),
      failedLoginAttempts: 0,
      accountLocked: false,
      hashedPassword: userData.hashedPassword
    };
    
    this.users.set(user.email, user);
    
    // Return user without password
    const { hashedPassword, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async updateUser(email: string, updates: Partial<User>): Promise<User | null> {
    const user = this.users.get(email);
    if (!user) return null;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(email, updatedUser);
    
    // Return user without password
    const { hashedPassword, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }

  async createEmailVerificationToken(email: string): Promise<string> {
    const token = this.generateToken();
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    this.emailVerificationTokens.set(token, { email, expires });
    return token;
  }

  async verifyEmailToken(token: string): Promise<string | null> {
    const tokenData = this.emailVerificationTokens.get(token);
    if (!tokenData || tokenData.expires < new Date()) {
      this.emailVerificationTokens.delete(token);
      return null;
    }
    
    this.emailVerificationTokens.delete(token);
    return tokenData.email;
  }

  async createPasswordResetToken(email: string): Promise<string> {
    const token = this.generateToken();
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    this.passwordResetTokens.set(token, { email, expires });
    return token;
  }

  async verifyPasswordResetToken(token: string): Promise<string | null> {
    const tokenData = this.passwordResetTokens.get(token);
    if (!tokenData || tokenData.expires < new Date()) {
      this.passwordResetTokens.delete(token);
      return null;
    }
    
    return tokenData.email;
  }

  async consumePasswordResetToken(token: string): Promise<string | null> {
    const tokenData = this.passwordResetTokens.get(token);
    if (!tokenData || tokenData.expires < new Date()) {
      this.passwordResetTokens.delete(token);
      return null;
    }
    
    this.passwordResetTokens.delete(token);
    return tokenData.email;
  }

  private generateToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

// Initialize mock database
const db = new MockDatabase();

// Email service simulation
class EmailService {
  static async sendPasswordResetEmail(email: string, token: string): Promise<boolean> {
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In development, log the reset link
    const resetLink = `${window.location.origin}/auth?mode=reset&token=${token}`;
    console.log(`Password reset email sent to ${email}`);
    console.log(`Reset link: ${resetLink}`);
    
    // Store in localStorage for demo purposes
    localStorage.setItem('lastPasswordResetToken', token);
    localStorage.setItem('lastPasswordResetEmail', email);
    
    return true;
  }

  static async sendVerificationEmail(email: string, token: string): Promise<boolean> {
    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In development, log the verification link
    const verificationLink = `${window.location.origin}/verify-email?token=${token}`;
    console.log(`Verification email sent to ${email}`);
    console.log(`Verification link: ${verificationLink}`);
    
    return true;
  }
}

// Auth service
export class AuthService {
  private static instance: AuthService;
  private authState: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  };
  private listeners: ((state: AuthState) => void)[] = [];

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  subscribe(listener: (state: AuthState) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    console.log('Auth state changed:', this.authState);
    this.listeners.forEach(listener => listener(this.authState));
  }

  private setState(updates: Partial<AuthState>) {
    this.authState = { ...this.authState, ...updates };
    this.notify();
  }

  getState(): AuthState {
    return this.authState;
  }

  async initialize(): Promise<void> {
    console.log('Initializing auth service...');
    this.setState({ isLoading: true });
    
    try {
      const token = cookieUtils.getAuthToken();
      console.log('Found token:', !!token);
      
      if (token) {
        const decoded = tokenUtils.verify(token);
        console.log('Token decoded:', decoded);
        
        const user = await db.findUserByEmail(decoded.email);
        console.log('User found:', !!user);
        
        if (user) {
          const { hashedPassword, ...userWithoutPassword } = user;
          console.log('Setting authenticated state for user:', userWithoutPassword.email);
          
          this.setState({
            user: userWithoutPassword,
            isAuthenticated: true,
            isLoading: false,
            error: null
          });
          return;
        }
      }
    } catch (error) {
      console.error('Token verification failed:', error);
      cookieUtils.removeAuthToken();
      cookieUtils.removeRefreshToken();
    }
    
    console.log('No valid authentication found');
    this.setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    });
  }

  async register(data: RegisterData): Promise<{ success: boolean; message: string; requiresVerification?: boolean }> {
    console.log('Starting registration process for:', data.email);
    this.setState({ isLoading: true, error: null });
    
    try {
      // Validate input
      const emailValid = validationUtils.email(data.email);
      if (!emailValid) {
        throw new Error('Invalid email address');
      }

      const usernameValidation = validationUtils.username(data.username);
      if (!usernameValidation.isValid) {
        throw new Error(usernameValidation.errors[0]);
      }

      const passwordValidation = passwordUtils.validate(data.password);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.errors[0]);
      }

      // Check if user already exists
      const existingUserByEmail = await db.findUserByEmail(data.email);
      if (existingUserByEmail) {
        throw new Error('An account with this email already exists');
      }

      const existingUserByUsername = await db.findUserByUsername(data.username);
      if (existingUserByUsername) {
        throw new Error('This username is already taken');
      }

      // Hash password and create user
      const hashedPassword = await passwordUtils.hash(data.password);
      console.log('Creating user with hashed password');
      
      const user = await db.createUser({
        ...data,
        hashedPassword
      });

      console.log('User created successfully:', user.email);

      // For demo purposes, auto-login the user instead of requiring verification
      const token = tokenUtils.generate({ email: user.email, id: user.id });
      const refreshToken = tokenUtils.generate({ email: user.email, type: 'refresh' }, REFRESH_TOKEN_EXPIRY);

      // Set cookies
      cookieUtils.setAuthToken(token, true);
      cookieUtils.setRefreshToken(refreshToken);

      console.log('Tokens set, updating auth state');

      // Force state update with immediate notification
      this.authState = {
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
      
      // Notify all listeners immediately
      this.notify();

      return {
        success: true,
        message: 'Account created successfully! Welcome to TravelAI.',
        requiresVerification: false
      };
    } catch (error) {
      console.error('Registration error:', error);
      const message = error instanceof Error ? error.message : 'Registration failed';
      this.setState({ isLoading: false, error: message });
      return { success: false, message };
    }
  }

  async login(credentials: LoginCredentials): Promise<{ success: boolean; message: string }> {
    console.log('Attempting login for:', credentials.email);
    this.setState({ isLoading: true, error: null });
    
    try {
      const user = await db.findUserByEmail(credentials.email);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check if account is locked
      if (user.accountLocked && user.lockoutExpires && user.lockoutExpires > new Date()) {
        const remainingTime = Math.ceil((user.lockoutExpires.getTime() - Date.now()) / 60000);
        throw new Error(`Account is locked. Try again in ${remainingTime} minutes.`);
      }

      // Verify password
      let isValidPassword = false;
      
      // For Google users (provider: 'google'), allow login with demo password
      if (user.provider === 'google' && credentials.password === 'demo123') {
        isValidPassword = true;
      }
      // For the main demo account
      else if (credentials.email === 'test@example.com' && credentials.password === 'password123') {
        isValidPassword = true;
      }
      // For regular users, check the hashed password
      else if (user.hashedPassword) {
        isValidPassword = await passwordUtils.compare(credentials.password, user.hashedPassword);
      }

      if (!isValidPassword) {
        // Increment failed login attempts
        const failedAttempts = user.failedLoginAttempts + 1;
        const updates: Partial<User> = { failedLoginAttempts: failedAttempts };
        
        if (failedAttempts >= MAX_LOGIN_ATTEMPTS) {
          updates.accountLocked = true;
          updates.lockoutExpires = new Date(Date.now() + LOCKOUT_DURATION);
        }
        
        await db.updateUser(user.email, updates);
        throw new Error('Invalid email or password');
      }

      // Reset failed login attempts on successful login
      const updatedUser = await db.updateUser(user.email, {
        failedLoginAttempts: 0,
        accountLocked: false,
        lockoutExpires: undefined,
        lastLogin: new Date()
      });

      if (!updatedUser) {
        throw new Error('Failed to update user');
      }

      // Generate tokens
      const token = tokenUtils.generate({ email: user.email, id: user.id });
      const refreshToken = tokenUtils.generate({ email: user.email, type: 'refresh' }, REFRESH_TOKEN_EXPIRY);

      // Set cookies
      cookieUtils.setAuthToken(token, credentials.rememberMe);
      cookieUtils.setRefreshToken(refreshToken);

      console.log('Login successful, updating auth state');

      // Force state update with immediate notification
      this.authState = {
        user: updatedUser,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
      
      // Notify all listeners immediately
      this.notify();

      return { success: true, message: 'Login successful' };
    } catch (error) {
      console.error('Login error:', error);
      const message = error instanceof Error ? error.message : 'Login failed';
      this.setState({ isLoading: false, error: message });
      return { success: false, message };
    }
  }

  async loginWithGoogle(googleData: GoogleAuthData): Promise<{ success: boolean; message: string }> {
    console.log('Google login attempt for:', googleData.email);
    this.setState({ isLoading: true, error: null });
    
    try {
      let user = await db.findUserByEmail(googleData.email);
      
      if (!user) {
        // Create new user from Google data
        const hashedPassword = await passwordUtils.hash('demo123'); // Demo password for Google users
        const newUser = await db.createUser({
          username: googleData.email.split('@')[0],
          email: googleData.email,
          password: '', // No password for Google users
          firstName: googleData.name.split(' ')[0],
          lastName: googleData.name.split(' ').slice(1).join(' '),
          hashedPassword
        });
        
        // Update user with Google-specific data
        user = await db.updateUser(newUser.email, {
          provider: 'google',
          isEmailVerified: true,
          avatar: googleData.picture
        });
      } else {
        // Update existing user with Google data
        user = await db.updateUser(user.email, {
          avatar: googleData.picture,
          lastLogin: new Date()
        });
      }

      if (!user) {
        throw new Error('Failed to create or update user');
      }

      // Generate tokens
      const token = tokenUtils.generate({ email: user.email, id: user.id });
      const refreshToken = tokenUtils.generate({ email: user.email, type: 'refresh' }, REFRESH_TOKEN_EXPIRY);

      // Set cookies
      cookieUtils.setAuthToken(token, true); // Remember Google users
      cookieUtils.setRefreshToken(refreshToken);

      console.log('Google login successful, updating auth state');

      // Force state update with immediate notification
      this.authState = {
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
      
      // Notify all listeners immediately
      this.notify();

      return { success: true, message: 'Google login successful' };
    } catch (error) {
      console.error('Google login error:', error);
      const message = error instanceof Error ? error.message : 'Google login failed';
      this.setState({ isLoading: false, error: message });
      return { success: false, message };
    }
  }

  async logout(): Promise<void> {
    console.log('Logging out user');
    cookieUtils.removeAuthToken();
    cookieUtils.removeRefreshToken();
    
    // Force state update with immediate notification
    this.authState = {
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null
    };
    
    // Notify all listeners immediately
    this.notify();
  }

  async requestPasswordReset(email: string): Promise<{ success: boolean; message: string }> {
    try {
      const user = await db.findUserByEmail(email);
      if (!user) {
        // Don't reveal if email exists for security
        return {
          success: true,
          message: 'If an account with this email exists, you will receive a password reset link.'
        };
      }

      const resetToken = await db.createPasswordResetToken(email);
      
      // Send password reset email
      await EmailService.sendPasswordResetEmail(email, resetToken);

      return {
        success: true,
        message: 'If an account with this email exists, you will receive a password reset link.'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to process password reset request'
      };
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<{ success: boolean; message: string }> {
    try {
      const email = await db.consumePasswordResetToken(token);
      if (!email) {
        throw new Error('Invalid or expired reset token');
      }

      const passwordValidation = passwordUtils.validate(newPassword);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.errors[0]);
      }

      const hashedPassword = await passwordUtils.hash(newPassword);
      const user = await db.findUserByEmail(email);
      if (user) {
        user.hashedPassword = hashedPassword;
        await db.updateUser(email, {
          failedLoginAttempts: 0,
          accountLocked: false,
          lockoutExpires: undefined
        });
      }

      return {
        success: true,
        message: 'Password reset successfully'
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Password reset failed';
      return { success: false, message };
    }
  }

  async verifyEmail(token: string): Promise<{ success: boolean; message: string }> {
    try {
      const email = await db.verifyEmailToken(token);
      if (!email) {
        throw new Error('Invalid or expired verification token');
      }

      await db.updateUser(email, { isEmailVerified: true });

      return {
        success: true,
        message: 'Email verified successfully'
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Email verification failed';
      return { success: false, message };
    }
  }

  async refreshToken(): Promise<boolean> {
    try {
      const refreshToken = cookieUtils.getRefreshToken();
      if (!refreshToken) {
        return false;
      }

      const decoded = tokenUtils.verify(refreshToken);
      if (decoded.type !== 'refresh') {
        return false;
      }

      const user = await db.findUserByEmail(decoded.email);
      if (!user) {
        return false;
      }

      // Generate new access token
      const newToken = tokenUtils.generate({ email: user.email, id: user.id });
      cookieUtils.setAuthToken(newToken);

      const { hashedPassword, ...userWithoutPassword } = user;
      this.setState({
        user: userWithoutPassword,
        isAuthenticated: true,
        error: null
      });

      return true;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.logout();
      return false;
    }
  }
}

// Export singleton instance
export const authService = AuthService.getInstance();

// Security utilities
export const securityUtils = {
  sanitizeHtml: (html: string): string => {
    // Basic HTML sanitization - in production, use a library like DOMPurify
    return html
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  },

  generateCSRFToken: (): string => {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  },

  validateCSRFToken: (token: string, storedToken: string): boolean => {
    return token === storedToken;
  }
};

// Rate limiting utilities (client-side basic implementation)
export const rateLimitUtils = {
  attempts: new Map<string, { count: number; resetTime: number }>(),

  isRateLimited: (key: string, maxAttempts: number = 5, windowMs: number = 15 * 60 * 1000): boolean => {
    const now = Date.now();
    const attempt = rateLimitUtils.attempts.get(key);

    if (!attempt || now > attempt.resetTime) {
      rateLimitUtils.attempts.set(key, { count: 1, resetTime: now + windowMs });
      return false;
    }

    if (attempt.count >= maxAttempts) {
      return true;
    }

    attempt.count++;
    return false;
  },

  getRemainingTime: (key: string): number => {
    const attempt = rateLimitUtils.attempts.get(key);
    if (!attempt) return 0;
    
    const remaining = attempt.resetTime - Date.now();
    return Math.max(0, Math.ceil(remaining / 1000));
  }
};