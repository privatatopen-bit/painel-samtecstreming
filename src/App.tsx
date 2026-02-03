import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from '@/hooks/useStore';
import { LandingPage } from '@/sections/LandingPage';
import { AdminLogin } from '@/sections/AdminLogin';
import { UserLogin } from '@/sections/UserLogin';
import { AdminDashboard } from '@/sections/AdminDashboard';
import { UserDashboard } from '@/sections/UserDashboard';
import { InstallGuide } from '@/sections/InstallGuide';

function App() {
  const { initializeData, isAuthenticated, isAdmin } = useStore();

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/install-guide" element={<InstallGuide />} />
        
        {/* Protected Routes */}
        <Route 
          path="/admin" 
          element={
            isAuthenticated && isAdmin ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/admin-login" replace />
            )
          } 
        />
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated && !isAdmin ? (
              <UserDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          } 
        />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
