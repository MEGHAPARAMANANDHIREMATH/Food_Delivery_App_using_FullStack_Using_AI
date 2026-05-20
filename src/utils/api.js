/**
 * api.js - Centralized Fetch Wrapper for BiteSwift
 * 
 * Automatically attaches the JWT Bearer token to all outgoing requests.
 * Intercepts 401 Unauthorized errors to log out the user and redirect to /login.
 */

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('biteswift_token');
  
  const headers = {
    ...options.headers,
  };

  // Inject Bearer token if it exists
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // Ensure Content-Type is set if body is JSON
  if (options.body && typeof options.body === 'string' && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(endpoint, {
    ...options,
    headers,
  });

  // Handle Unauthorized responses globally
  if (response.status === 401) {
    console.warn("Unauthorized access detected. Clearing tokens and routing to /login.");
    localStorage.removeItem('biteswift_token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('registered_name');
    window.location.href = '/login';
    throw new Error('Unauthorized session. Please log in again.');
  }

  return response;
};
