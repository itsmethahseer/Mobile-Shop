import React, { useState, useEffect } from 'react';
import HomeWeb from './HomeWeb';
import CartWeb from './CartWeb';
import ProductWeb from './ProductWeb';
import ProfileWeb from './ProfileWeb';
import HomeMobile from './HomeMobile';
import CartMobile from './CartMobile';
import ProductMobile from './ProductMobile';
import ProfileMobile from './ProfileMobile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return isMobile ? <HomeMobile /> : <HomeWeb />;
      case 'Cart':
        return isMobile ? <CartMobile /> : <CartWeb />;
      case 'Product':
        return isMobile ? <ProductMobile /> : <ProductWeb />;
      case 'Profile':
        return isMobile ? <ProfileMobile /> : <ProfileWeb />;
      default:
        return isMobile ? <HomeMobile /> : <HomeWeb />;
    }
  };

  return (
    <div className="app-container">
      {/* Dev Navigation (Hidden in final production, useful for testing) */}
      <div className="fixed bottom-4 left-4 z-[9999] bg-surface-container-high p-2 rounded-lg shadow-xl flex gap-2">
        <button onClick={() => setCurrentScreen('Home')} className={`px-4 py-2 rounded-md text-sm font-bold ${currentScreen === 'Home' ? 'bg-primary text-white' : 'bg-surface text-on-surface'}`}>Home</button>
        <button onClick={() => setCurrentScreen('Product')} className={`px-4 py-2 rounded-md text-sm font-bold ${currentScreen === 'Product' ? 'bg-primary text-white' : 'bg-surface text-on-surface'}`}>Product</button>
        <button onClick={() => setCurrentScreen('Cart')} className={`px-4 py-2 rounded-md text-sm font-bold ${currentScreen === 'Cart' ? 'bg-primary text-white' : 'bg-surface text-on-surface'}`}>Cart</button>
        <button onClick={() => setCurrentScreen('Profile')} className={`px-4 py-2 rounded-md text-sm font-bold ${currentScreen === 'Profile' ? 'bg-primary text-white' : 'bg-surface text-on-surface'}`}>Profile</button>
      </div>

      {renderScreen()}
    </div>
  );
}
