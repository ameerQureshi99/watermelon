import React from 'react';

const ProductCard = ({ product, onAddToCart }) => {
  const imagePlaceholders = [
    'bg-gradient-to-br from-red-200 to-red-400',
    'bg-gradient-to-br from-green-200 to-green-400',
    'bg-gradient-to-br from-pink-200 to-pink-400',
    'bg-gradient-to-br from-yellow-200 to-yellow-400',
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <div className={`h-56 w-full ${imagePlaceholders[product.id % 4]} flex items-center justify-center`}>
        <span className="text-white text-2xl font-bold">{product.emoji}</span>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-3xl font-bold text-watermelon-green">${product.price.toFixed(2)}</span>
          <button
            onClick={onAddToCart}
            className="bg-watermelon-pink hover:bg-watermelon-dark-pink text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
