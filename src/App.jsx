import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import CustomerDashboard from './pages/CustomerDashboard';
import RestaurantDashboard from './pages/RestaurantDashboard';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';
import ProtectedRoute from './components/ProtectedRoute';
import { CartProvider } from './context/CartContext';
import './App.css'; // reset styling is inside, Tailwind is in index.css

export default function App() {
  return (
    <CartProvider>
      <Router>
      <Routes>
        {/* Landing/Home Route */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Auth Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        {/* Role-Based Dashboard Routes (Guarded) */}
        <Route 
          path="/customer-dashboard" 
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/restaurant/:id/menu" 
          element={
            <ProtectedRoute requiredRole="customer">
              <Menu />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute requiredRole="customer">
              <Checkout />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/restaurant-dashboard" 
          element={
            <ProtectedRoute requiredRole="restaurant">
              <RestaurantDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
    </CartProvider>
  );
}
