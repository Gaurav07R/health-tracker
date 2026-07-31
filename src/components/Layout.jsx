import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-mesh flex flex-col font-sans transition-colors duration-500">
      <Navbar />
      
      {/* Header padding for mobile if needed, but handled by padding in main */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-24 md:pb-8 md:pt-8 animate-fade-in">
        {children}
      </main>

      <BottomNav />
    </div>
  );
};

export default Layout;
