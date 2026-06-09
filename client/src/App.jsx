import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './features/home/pages/Home';
import About from './features/about/pages/About';
import Contact from './features/contact/pages/Contact';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import ProtectedRoute from './features/auth/components/ProtectedRoute';
import Navbar from './shared/components/Navbar';
import Analysis from './pages/Analysis';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { socket } from './services/socket';
import { useAuthStore } from './features/auth/store/useAuthStore';

function App() {
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
    
    socket.connect();
    return () => {
      socket.disconnect();
    };
  }, [checkAuth]);

  return (
    <Router>
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans flex flex-col">
        <Navbar />
        <main className="max-w-7xl mx-auto p-6 flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Workspace Route */}
            <Route 
              path="/workspace" 
              element={
                <ProtectedRoute>
                  <Analysis />
                </ProtectedRoute>
              } 
            />

            {/* Protected Profile and Settings Routes */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } 
            />
            
            {/* Redirect old /analysis URL to /workspace */}
            <Route path="/analysis" element={<Navigate to="/workspace" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
