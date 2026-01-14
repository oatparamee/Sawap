import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';
import { useApp } from '../context/AppContext';

const Layout = ({ children }) => {
  const { sidebarOpen } = useApp();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-brand-cream">
      {!isMobile && <Sidebar />}
      <div className={`transition-all duration-300 ${!isMobile && sidebarOpen ? 'lg:ml-64' : !isMobile ? 'lg:ml-20' : ''}`}>
        <Navbar />
        <main className={`min-h-[calc(100vh-80px)] ${isMobile ? 'pb-20' : ''}`}>{children}</main>
      </div>
      {isMobile && <MobileNavbar />}
    </div>
  );
};

export default Layout;

