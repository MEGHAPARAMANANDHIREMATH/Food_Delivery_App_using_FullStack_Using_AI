import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * Route guard to check user login status and role.
 * - Redirects to /login if the user is not authenticated.
 * - Redirects to / (Home) if the user has the wrong role.
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem('biteswift_token');
  const userRole = localStorage.getItem('user_role');

  // If no token is stored, user is not authenticated. Redirect to login page.
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If a role is required and does not match the logged-in user's role, redirect to Home.
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
