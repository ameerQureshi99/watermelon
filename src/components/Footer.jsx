import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} Watermelon World. All Rights Reserved.</p>
        <p className="text-sm text-gray-400 mt-2">
          Your one-stop shop for the freshest watermelons online.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
