import React from 'react';

const Hero = () => {
  return (
    <div className="bg-gradient-to-r from-watermelon-light-green to-watermelon-green text-white">
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Experience the Taste of Summer
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Fresh, juicy, and sweet watermelons delivered right to your door.
        </p>
        <a href="#products" className="bg-watermelon-pink hover:bg-watermelon-dark-pink text-white font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
          Shop Now
        </a>
      </div>
    </div>
  );
};

export default Hero;
