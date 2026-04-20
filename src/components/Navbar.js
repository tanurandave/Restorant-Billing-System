import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ cartCount, onCartClick }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-rose-600">🍽️</div>
            <span className="text-2xl font-bold text-gray-800">FoodHub</span>
          </Link>

          {/* Center - Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-600 hover:text-rose-600 transition">Home</Link>
            
            {user && (
              <>
                <Link to="/orders" className="text-gray-600 hover:text-rose-600 transition">My Orders</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-gray-600 hover:text-rose-600 transition font-semibold text-rose-600">Admin</Link>
                )}
              </>
            )}
          </div>

          {/* Right - Auth & Cart */}
          <div className="flex items-center space-x-4">
            {!user ? (
              <>
                <Link 
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:text-rose-600 transition"
                >
                  Login
                </Link>
                <Link 
                  to="/signup"
                  className="px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition font-medium"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <div className="text-sm">
                  <p className="text-gray-700 font-medium">{user.name}</p>
                  <p className="text-gray-500 text-xs">{user.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
                >
                  Logout
                </button>
              </>
            )}

            {/* Cart Icon */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-gray-700 hover:text-rose-600 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13L4.707 15.293a1 1 0 00-.263.464l-1.415 4.244A1 1 0 003 23h18" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;