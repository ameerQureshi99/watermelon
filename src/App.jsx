import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prevCount => prevCount + 1);
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <Header cartCount={cartCount} />
      <main className="flex-grow">
        <HomePage onAddToCart={handleAddToCart} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
