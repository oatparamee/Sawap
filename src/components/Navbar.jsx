import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Settings, LogOut, User, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import NotificationsDropdown from './NotificationsDropdown';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { unreadNotificationsCount, setSidebarOpen } = useApp();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  const notificationsRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationsRef.current && !notificationsRef.current.contains(e.target)) setShowNotifications(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setShowUserMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => { logout(); navigate('/welcome'); };
  const userInitials = user ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}` : 'U';

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-brand-brown/10">
      <div className="px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {isMobile && (
            <button onClick={() => setSidebarOpen(prev => !prev)} className="p-2 hover:bg-brand-light-cream rounded-lg transition-colors">
              <Menu className="w-6 h-6 text-brand-dark-text" />
            </button>
          )}

          <div className="flex-1"></div>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative" ref={notificationsRef}>
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2.5 hover:bg-brand-light-cream rounded-xl transition-colors">
                <Bell className="w-5 h-5 text-brand-dark-text" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-medium rounded-full flex items-center justify-center">
                    {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                  </span>
                )}
              </button>
              {showNotifications && <NotificationsDropdown onClose={() => setShowNotifications(false)} />}
            </div>

            <div className="relative" ref={userMenuRef}>
              <button onClick={() => setShowUserMenu(!showUserMenu)} className="flex items-center gap-3 p-1.5 pr-3 hover:bg-brand-light-cream rounded-xl transition-colors">
                <div className="w-9 h-9 bg-brand-gradient rounded-xl flex items-center justify-center">
                  <span className="font-medium text-brand-brown text-sm">{userInitials}</span>
                </div>
                {!isMobile && <span className="font-medium text-brand-dark-text text-sm hidden md:block">{user?.firstName}</span>}
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-card-hover border border-brand-brown/10 py-2 animate-fade-in">
                  <div className="px-4 py-3 border-b border-brand-brown/10">
                    <div className="font-medium text-brand-dark-text">{user?.firstName} {user?.lastName}</div>
                    <div className="text-sm text-brand-muted-text truncate">{user?.email}</div>
                  </div>
                  <Link to="/profile" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-brand-dark-text hover:bg-brand-light-cream transition-colors">
                    <User className="w-4 h-4" /><span className="text-sm">Profile</span>
                  </Link>
                  <Link to="/settings" onClick={() => setShowUserMenu(false)} className="flex items-center gap-3 px-4 py-2.5 text-brand-dark-text hover:bg-brand-light-cream transition-colors">
                    <Settings className="w-4 h-4" /><span className="text-sm">Settings</span>
                  </Link>
                  <div className="border-t border-brand-brown/10 mt-2 pt-2">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full">
                      <LogOut className="w-4 h-4" /><span className="text-sm">Log out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
