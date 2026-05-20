import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, CheckCircle, ArrowRight, ShieldAlert, Sparkles, Building2 } from 'lucide-react';
import authFoodImg from '../assets/auth_food.png';

export default function Register() {
  const navigate = useNavigate();
  
  // State variables for inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer'); // default to customer
  
  // Validation errors state
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    // Name Validation
    if (!name.trim()) {
      newErrors.name = 'Full Name is required';
    } else if (name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters long';
    }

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
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), password, role })
        });
        
        if (!response.ok) {
          const errData = await response.json();
          setErrors({ email: errData.detail || 'Registration failed' });
          return;
        }

        localStorage.setItem('registered_email', email.trim());
        localStorage.setItem('registration_success', 'true');
        
        // Redirect to /login
        navigate('/login');
      } catch (err) {
        setErrors({ email: 'Network error occurred' });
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
            alt="Mediterranean food table flat lay" 
            className="w-full h-full object-cover scale-x-[-1] brightness-[0.75] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-transparent flex flex-col justify-end p-12 space-y-4">
            <div className="inline-flex items-center gap-1 bg-brand-accent/20 border border-brand-accent/30 px-3 py-1 rounded-full text-xs font-semibold text-brand-300 w-max">
              <Sparkles size={12} className="text-brand-accent" />
              Join the Feast
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight leading-tight text-white">
              Unlock a World of Flavor
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Create your account today and gain access to thousands of top-tier local restaurants delivering straight to you.
            </p>
          </div>
        </div>

        {/* Right Column - Form Side */}
        <div className="lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-8 bg-slate-800">
          <div className="space-y-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => navigate('/')}>
              <span className="bg-brand-accent text-white font-black text-xs p-1.5 rounded-lg shadow-md">
                BS
              </span>
              <span className="font-extrabold text-sm tracking-tight text-white">
                Bite<span className="text-brand-accent">Swift</span>
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
              Create Account
            </h1>
            <p className="text-slate-400 text-sm">
              Sign up as a customer or list your restaurant to start.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Role Selection Slider */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Registering As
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
                  <User size={14} />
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
                  <Building2 size={14} />
                  Restaurant Partner
                </button>
              </div>
            </div>

            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full bg-slate-900 border text-slate-100 placeholder-slate-500 text-sm rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all ${
                    errors.name ? 'border-rose-500 ring-2 ring-rose-950' : 'border-slate-700'
                  }`}
                />
              </div>
              {errors.name && (
                <p className="text-rose-400 text-xs font-semibold flex items-center gap-1 mt-1">
                  <ShieldAlert size={12} />
                  {errors.name}
                </p>
              )}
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
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  placeholder="Min. 6 characters"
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
              Sign Up
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Footer Navigation Link */}
          <div className="text-center">
            <p className="text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-bold text-brand-accent hover:text-brand-400 transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
