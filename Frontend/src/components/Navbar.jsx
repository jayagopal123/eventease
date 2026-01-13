import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-950 border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          

          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
              EventEase
            </span>
          </Link>

          
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className="px-3 py-2 text-slate-300 hover:text-blue-400 transition-colors duration-300"
            >
              Dashboard
            </Link>
            <Link
              to="/add-event"
              className="px-4 py-2 bg-gradient-to-r from-blue-500 to-violet-500 text-white rounded-lg hover:from-blue-600 hover:to-violet-600 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
            >
              + Add Event
            </Link>
            

            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-3 py-2 text-slate-300 hover:text-blue-400 transition-colors duration-300 flex items-center gap-1"
              >
                More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl shadow-xl bg-slate-900 border border-slate-800/50 z-50 overflow-hidden">
                  <Link
                    to="/services"
                    className="block px-4 py-2.5 text-slate-300 hover:bg-blue-500/10 hover:text-blue-400 transition-colors"
                  >
                    Services
                  </Link>
                  <Link
                    to="/pricing"
                    className="block px-4 py-2.5 text-slate-300 hover:bg-blue-500/10 hover:text-blue-400 transition-colors"
                  >
                    Pricing
                  </Link>
                  <Link
                    to="/contact"
                    className="block px-4 py-2.5 text-slate-300 hover:bg-blue-500/10 hover:text-blue-400 transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              )}
            </div>
          </div>

          

          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="text-slate-300 hover:text-blue-400 focus:outline-none transition-colors duration-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
