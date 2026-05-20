import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, UserCheck, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import authFoodImg from '../assets/auth_food.png';

export default function Login() {
  const navigate = useNavigate();
  
  // State variables for inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer'); // Default to customer
  
  // State variables for validation errors and mock success banner
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  // Check if a user just registered and prepopulate email/role
  useEffect(() => {
    const savedEmail = localStorage.getItem('registered_email');
    const savedRole = localStorage.getItem('registered_role');
    const successRedirect = localStorage.getItem('registration_success');

    if (savedEmail) setEmail(savedEmail);
    if (savedRole) setRole(savedRole);
    if (successRedirect === 'true') {
      setSuccessMsg('Account registered successfully! Please log in.');
      localStorage.removeItem('registration_success');
    }
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    // Email Validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Password Validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.trim(), password })
        });

        if (!response.ok) {
          const errData = await response.json();
          setErrors({ password: errData.detail || 'Invalid login credentials' });
          return;
        }

        const data = await response.json();
        
        // Save the JWT token
        localStorage.setItem('biteswift_token', data.access_token);
        
        // Decode payload to extract exact role
        const payload = JSON.parse(atob(data.access_token.split('.')[1]));
        localStorage.setItem('user_role', payload.role);
        localStorage.setItem('registered_name', payload.name);

        if (payload.role === 'customer') {
          navigate('/customer-dashboard');
        } else {
          navigate('/restaurant-dashboard');
        }
      } catch (err) {
        setErrors({ password: 'Network error occurred' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 sm:p-6 lg:p-0 animate-fadeIn">
      <div className="max-w-5xl w-full bg-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[600px] border border-slate-700">
        
        {/* Left Column - Visual Promo Side */}
        <div className="lg:w-1/2 relative bg-brand-800 hidden lg:block overflow-hidden">
          <img 
            src={authFoodImg} 
            alt="Mediterranean food" 
            className="w-full h-full object-cover brightness-[0.75] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent flex flex-col justify-end p-12 space-y-4">
            <div className="inline-flex items-center gap-1 bg-brand-accent/20 border border-brand-accent/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-300 w-max">
              <Sparkles size={12} className="text-brand-accent" />
              Direct from Top Chefs
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight leading-tight text-white">
              Savor the Finest Flavors in Town
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Sign in to manage your orders, discover handpicked gourmet restaurants, and track deliveries live.
            </p>
          </div>
        </div>

        {/* Right Column - Form Side */}
        <div className="lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-8 bg-slate-800">
          <div className="space-y-2">
            {/* Short Logo */}
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => navigate('/')}>
              <span className="bg-brand-accent text-white font-black text-xs p-1.5 rounded-lg shadow-md">
                BS
              </span>
              <span className="font-extrabold text-sm tracking-tight text-white">
                Bite<span className="text-brand-accent">Swift</span>
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Welcome Back
            </h1>
            <p className="text-slate-400 text-sm">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Alert Success Banner */}
          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {successMsg}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Select Toggle Buttons */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Access Mode / User Role
              </label>
              <div className="grid grid-cols-2 gap-2 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-700">
                <button
                  type="button"
                  onClick={() => setRole('customer')}
                  className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    role === 'customer'
                      ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/25'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <UserCheck size={14} />
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('restaurant')}
                  className={`py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    role === 'restaurant'
                      ? 'bg-brand-accent text-white shadow-lg shadow-brand-accent/25'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <UserCheck size={14} />
                  Restaurant Owner
                </button>
              </div>
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-slate-900 border text-slate-100 placeholder-slate-500 text-sm rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all ${
                    errors.email ? 'border-rose-500 ring-2 ring-rose-950' : 'border-slate-700'
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-rose-400 text-xs font-semibold flex items-center gap-1 mt-1">
                  <ShieldAlert size={12} />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Password
                </label>
                <a href="#forgot" className="text-xs font-bold text-brand-accent hover:text-brand-400 transition-colors">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-slate-900 border text-slate-100 placeholder-slate-500 text-sm rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all ${
                    errors.password ? 'border-rose-500 ring-2 ring-rose-950' : 'border-slate-700'
                  }`}
                />
              </div>
              {errors.password && (
                <p className="text-rose-400 text-xs font-semibold flex items-center gap-1 mt-1">
                  <ShieldAlert size={12} />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-brand-accent hover:bg-brand-accentHover text-white font-extrabold text-sm py-4 rounded-2xl transition-all shadow-lg hover:shadow-brand-accent/25 flex items-center justify-center gap-2 group mt-6"
            >
              Sign In
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Footer Navigation Link */}
          <div className="text-center">
            <p className="text-sm text-slate-400">
              Don't have an account yet?{' '}
              <Link to="/register" className="font-bold text-brand-accent hover:text-brand-400 transition-colors">
                Create Account
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
