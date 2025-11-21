import React from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import WatermelonLogo from '../assets/watermelon-logo.svg';

const Header = ({ cartCount }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <img src={WatermelonLogo} alt="Watermelon World Logo" className="h-10 w-auto" />
        </div>
        <div className="relative">
          <FaShoppingCart className="text-gray-700 h-6 w-6" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-watermelon-pink text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
