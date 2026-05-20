import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Zap, 
  Award, 
  MapPin, 
  Utensils, 
  ArrowRight, 
  Star, 
  Menu, 
  X, 
  TrendingUp, 
  ShieldCheck, 
  Heart
} from 'lucide-react';
import heroFoodImg from '../assets/hero_food.png';

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Sticky Glassmorphism Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100/80 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="bg-gradient-to-r from-brand-accent to-brand-600 text-white font-black text-2xl p-2.5 rounded-2xl shadow-lg shadow-brand-accent/20">
              BS
            </span>
            <span className="font-extrabold text-2xl tracking-tight text-slate-900">
              Bite<span className="text-brand-accent">Swift</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
            <a href="#features" className="hover:text-brand-accent transition-colors">Why Us</a>
            <a href="#how-it-works" className="hover:text-brand-accent transition-colors">How It Works</a>
            <a href="#promo" className="hover:text-brand-accent transition-colors">Offers</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to="/login" 
              className="text-sm font-bold text-slate-700 hover:text-brand-accent transition-colors px-4 py-2"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="bg-brand-accent hover:bg-brand-accentHover text-white text-sm font-bold px-6 py-3 rounded-2xl transition-all shadow-md hover:shadow-brand-accent/20 hover:scale-[1.02]"
            >
              Sign Up Free
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl px-6 py-6 space-y-4 animate-fadeIn">
            <div className="flex flex-col gap-4 text-base font-bold text-slate-700">
              <a 
                href="#features" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-accent transition-colors py-2 border-b border-slate-50"
              >
                Why Us
              </a>
              <a 
                href="#how-it-works" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-accent transition-colors py-2 border-b border-slate-50"
              >
                How It Works
              </a>
              <a 
                href="#promo" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-accent transition-colors py-2 border-b border-slate-50"
              >
                Offers
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-brand-accent transition-colors py-2"
              >
                Contact
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <Link 
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center font-bold text-slate-700 py-3 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
              >
                Login
              </Link>
              <Link 
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center font-bold bg-brand-accent text-white py-3 hover:bg-brand-accentHover rounded-xl transition-all shadow-md"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-12 lg:py-24 bg-gradient-to-b from-white to-slate-50 overflow-hidden">
        {/* Decorative ambient elements */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-200/20 rounded-full filter blur-3xl -mr-48"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-orange-100/30 rounded-full filter blur-2xl -ml-40"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Column (Copy & Call to Action) */}
          <div className="space-y-6 lg:max-w-xl text-center lg:text-left">
            
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 bg-brand-100 border border-brand-200 px-4.5 py-1.5 rounded-full text-xs font-extrabold text-brand-700 w-max mx-auto lg:mx-0 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-brand-accent"></span>
              ⚡ 20% OFF your first 3 orders
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900">
              Craving? We Deliver. <br />
              <span className="bg-gradient-to-r from-brand-accent to-brand-600 bg-clip-text text-transparent">
                Fresh. Fast.
              </span> <br />
              Right to Your Door.
            </h1>

            {/* Subheading */}
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed font-medium">
              Choose from a curated collection of local culinary champions and trusted restaurant chains. Fresh meals dispatched in specialized, temperature-controlled bags.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <Link 
                to="/register" 
                className="bg-brand-accent hover:bg-brand-accentHover text-white font-extrabold px-8 py-4.5 rounded-2xl transition-all shadow-lg hover:shadow-brand-accent/30 flex items-center justify-center gap-2 group text-base hover:scale-[1.02]"
              >
                Explore Menu
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/login" 
                className="bg-white hover:bg-slate-50 text-slate-700 font-extrabold px-8 py-4.5 rounded-2xl transition-all border border-slate-200 shadow-sm flex items-center justify-center gap-2 text-base hover:scale-[1.02]"
              >
                Login to Account
              </Link>
            </div>

            {/* Minimal trust social stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 text-center lg:text-left max-w-sm mx-auto lg:mx-0">
              <div>
                <p className="text-2xl font-black text-slate-900">500+</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Restaurants</p>
              </div>
              <div className="border-x border-slate-200 px-4">
                <p className="text-2xl font-black text-slate-900">30m</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Avg. Time</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900">4.9 ★</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Right Column (Food Image with Floating badges) */}
          <div className="relative flex justify-center items-center">
            
            {/* Visual background circle glow */}
            <div className="absolute w-[80%] aspect-square bg-gradient-to-tr from-brand-accent/20 to-brand-100/50 rounded-full filter blur-xl shadow-2xl animate-pulse-slow"></div>

            {/* Main dish visual wrapped in a card frame */}
            <div className="relative max-w-md w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-white ring-8 ring-slate-100/50 bg-white">
              <img 
                src={heroFoodImg} 
                alt="Appetizing premium hamburger with fries"
                className="w-full h-full object-cover animate-bounce-slow"
              />
            </div>

            {/* Floating Badge 1: Speed Delivery */}
            <div className="absolute top-10 -left-6 bg-white/95 backdrop-blur-sm p-4.5 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100 animate-bounce-slow">
              <span className="p-2 bg-amber-100 text-amber-600 rounded-xl font-bold text-lg">
                ⚡
              </span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Super Fast</p>
                <p className="text-xs font-black text-slate-900 leading-normal">Under 30 Min Delivery</p>
              </div>
            </div>

            {/* Floating Badge 2: Trusted Quality */}
            <div className="absolute bottom-10 -right-6 bg-white/95 backdrop-blur-sm p-4.5 rounded-2xl shadow-xl flex items-center gap-3 border border-slate-100">
              <span className="p-2 bg-rose-100 text-rose-600 rounded-xl font-bold text-lg">
                ✓
              </span>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Hygiene Checked</p>
                <p className="text-xs font-black text-slate-900 leading-normal">Trusted Restaurants Only</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Features Section */}
      <section id="features" className="px-6 py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Header */}
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-brand-accent font-extrabold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Why Hungry Customers Order With BiteSwift
            </h2>
            <p className="text-slate-500 font-medium text-sm sm:text-base">
              We've engineered our operations to remove any friction between your hunger and hot, appetizing meals.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-200 p-8 rounded-3xl transition-all hover:shadow-lg hover:shadow-brand-100/50 hover:bg-white group">
              <div className="w-12 h-12 bg-orange-100 text-brand-accent flex items-center justify-center rounded-2xl shadow-inner mb-6 group-hover:scale-110 transition-transform">
                <Zap size={22} className="fill-brand-accent" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Lightning Fast Delivery</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Our advanced rider dispatch algorithms match you with the closest driver to guarantee food arrives steaming hot.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-200 p-8 rounded-3xl transition-all hover:shadow-lg hover:shadow-brand-100/50 hover:bg-white group">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 flex items-center justify-center rounded-2xl shadow-inner mb-6 group-hover:scale-110 transition-transform">
                <Award size={22} className="fill-amber-600 text-amber-600" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Trusted Food Quality</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                We thoroughly audit kitchen cleanliness, rating history, and preparation processes before partnering with merchants.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-200 p-8 rounded-3xl transition-all hover:shadow-lg hover:shadow-brand-100/50 hover:bg-white group">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-2xl shadow-inner mb-6 group-hover:scale-110 transition-transform">
                <MapPin size={22} className="fill-blue-600 text-blue-600" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Live Order Tracker</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Receive second-by-second updates. Track your dish on a fully interactive map from the wok burner to your lobby.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-50 border border-slate-100 hover:border-brand-200 p-8 rounded-3xl transition-all hover:shadow-lg hover:shadow-brand-100/50 hover:bg-white group">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-2xl shadow-inner mb-6 group-hover:scale-110 transition-transform">
                <Utensils size={22} className="text-emerald-600" />
              </div>
              <h3 className="text-lg font-black text-slate-900 mb-2">Curated Cuisines</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Filter by dietary preferences (vegan, gluten-free, keto) or search catalog items for any craving.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Promo Banner */}
      <section id="promo" className="px-6 py-12 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-[2.5rem] p-8 lg:p-16 text-white relative overflow-hidden shadow-2xl border border-slate-800">
            {/* Decorative items */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full filter blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-500/10 rounded-full filter blur-3xl -ml-20 -mb-20"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <span className="text-brand-accent font-extrabold text-xs uppercase tracking-widest">Limited Offer</span>
                <h3 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                  Join BiteSwift Today & Get 20% Off Your First 3 Orders
                </h3>
                <p className="text-slate-300 text-sm sm:text-base max-w-md">
                  No subscription fees. No complex requirements. Just input your email, claim your coupons, and get delivery in 30 minutes.
                </p>
              </div>

              {/* Lead Capture Form */}
              <div className="bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 space-y-4">
                <h4 className="font-extrabold text-lg text-white">Subscribe & Claim Voucher</h4>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="bg-slate-950/70 border border-slate-700 text-slate-100 placeholder-slate-500 text-sm rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent flex-1"
                  />
                  <button 
                    onClick={() => navigate('/register')}
                    className="bg-brand-accent hover:bg-brand-accentHover text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    Get Voucher <ArrowRight size={16} />
                  </button>
                </div>
                <p className="text-[10px] text-slate-400">
                  By clicking, you sign up for marketing emails and accept our privacy policy. Cancel anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact" className="bg-slate-900 text-slate-300 border-t border-slate-800 px-6 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Logo & Description Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <span className="bg-brand-accent text-white font-black text-2xl p-2.5 rounded-2xl shadow-lg">
                BS
              </span>
              <span className="font-extrabold text-2xl tracking-tight text-white">
                Bite<span className="text-brand-accent">Swift</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Delivering high-quality local dishes straight to your dining table. Our rider fleet operates 24/7 to satisfy all your culinary cravings.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="#fb" className="p-2.5 bg-slate-800 hover:bg-brand-accent hover:text-white rounded-xl transition-all flex items-center justify-center" aria-label="Facebook">
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="#ig" className="p-2.5 bg-slate-800 hover:bg-brand-accent hover:text-white rounded-xl transition-all flex items-center justify-center" aria-label="Instagram">
                <svg className="w-[18px] h-[18px] stroke-current stroke-2 fill-none" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#tw" className="p-2.5 bg-slate-800 hover:bg-brand-accent hover:text-white rounded-xl transition-all flex items-center justify-center" aria-label="Twitter">
                <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
              <li><a href="#career" className="hover:text-brand-accent transition-colors">Careers</a></li>
              <li><a href="#press" className="hover:text-brand-accent transition-colors">Press Room</a></li>
              <li><a href="#blog" className="hover:text-brand-accent transition-colors">Our Blog</a></li>
            </ul>
          </div>

          {/* Partner links */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Partners</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><a href="#merchant" className="hover:text-brand-accent transition-colors">List Your Kitchen</a></li>
              <li><a href="#driver" className="hover:text-brand-accent transition-colors">Apply as a Rider</a></li>
              <li><a href="#merchant-portal" className="hover:text-brand-accent transition-colors">Merchant Portal</a></li>
              <li><a href="#api" className="hover:text-brand-accent transition-colors">Developer APIs</a></li>
            </ul>
          </div>

          {/* Contact and address info */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-2.5 text-slate-400 text-sm">
              <li><a href="#faq" className="hover:text-brand-accent transition-colors">FAQs</a></li>
              <li><a href="#help" className="hover:text-brand-accent transition-colors">Help Center</a></li>
              <li><a href="#policy" className="hover:text-brand-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-brand-accent transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Legal copyright notice */}
        <div className="max-w-7xl mx-auto pt-8 mt-12 border-t border-slate-800 text-center text-xs text-slate-500 font-semibold">
          <p>© {new Date().getFullYear()} BiteSwift Inc. All rights reserved. Made with love for hungry diners.</p>
        </div>
      </footer>

    </div>
  );
}
