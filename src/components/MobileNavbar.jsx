import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, User } from 'lucide-react';

const navItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/community', icon: Users, label: 'Community' },
  { path: '/profile', icon: User, label: 'Profile' }
];

const MobileNavbar = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-brand-brown/10 z-50">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all min-w-[64px] ${isActive ? 'text-primary-orange' : 'text-brand-muted-text'}`}>
              <Icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNavbar;

