import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PlannerPage from './pages/PlannerPage';
import AIItineraryPage from './pages/AIItineraryPage';
import PackagesPage from './pages/PackagesPage';
import TransportPage from './pages/TransportPage';
import BudgetPage from './pages/BudgetPage';
import MapPage from './pages/MapPage';
import PilgrimageGuidePage from './pages/PilgrimageGuidePage';
import NotFoundPage from './pages/NotFoundPage';
import AuthPage from './pages/AuthPage';
import { EmailVerificationPage } from './components/auth/EmailVerificationPage';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { authService } from './lib/auth';

function App() {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // Initialize auth service
    authService.initialize().finally(() => {
      setIsInitialized(true);
    });
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route 
          path="plan" 
          element={
            <ProtectedRoute>
              <PlannerPage />
            </ProtectedRoute>
          } 
        />
        <Route path="packages" element={<PackagesPage />} />
        <Route path="transport" element={<TransportPage />} />
        <Route path="budget" element={<BudgetPage />} />
        <Route path="map" element={<MapPage />} />
        <Route path="pilgrimage" element={<PilgrimageGuidePage />} />
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
      
      {/* Auth Routes */}
              <Route path="ai-itinerary" element={
                <ProtectedRoute>
                  <AIItineraryPage />
                </ProtectedRoute>
              } />
      <Route 
        path="/auth" 
        element={
          <ProtectedRoute requireAuth={false}>
            <AuthPage />
          </ProtectedRoute>
        } 
      />
      <Route path="/verify-email" element={<EmailVerificationPage />} />
    </Routes>
  );
}

export default App;