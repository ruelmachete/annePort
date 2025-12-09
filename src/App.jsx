import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import { supabase } from './supabaseClient';
import './index.css';

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    // 1. Force the theme to 'dark' permanently for the professional look
    document.documentElement.setAttribute('data-theme', 'dark');

    // 2. Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // 3. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Protected Route Wrapper
  const ProtectedRoute = ({ children }) => {
    if (!session) return <Navigate to="/admin/login" replace />;
    return children;
  };

  return (
    <div className="App">
      <Toaster position="top-right" />
      
      {/* Navbar - No longer needs theme props */}
      {!window.location.pathname.startsWith('/admin') && (
         <Navbar />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute>
              <AdminDashboard session={session} />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  );
}

export default App;