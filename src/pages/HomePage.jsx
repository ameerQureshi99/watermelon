import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: 'Classic Crimson',
    description: 'Sweet, juicy, and a classic red flesh. Perfect for picnics.',
    price: 5.99,
    emoji: '🍉',
  },
  {
    id: 2,
    name: 'Yellow Doll',
    description: 'A unique variety with a sweet, honey-like yellow flesh.',
    price: 7.49,
    emoji: '🍋',
  },
  {
    id: 3,
    name: 'Sugar Baby',
    description: 'Small, round, and intensely sweet. The ideal personal melon.',
    price: 4.99,
    emoji: '🍬',
  },
  {
    id: 4,
    name: 'Seedless Supreme',
    description: 'All the sweetness, none of the hassle. Enjoy every bite.',
    price: 6.99,
    emoji: '✨',
  },
];

const HomePage = ({ onAddToCart }) => {
  return (
    <div>
      <Hero />
      <section id="products" className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Our Fresh Selection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
