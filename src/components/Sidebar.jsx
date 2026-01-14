import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, User, Users, Crown, Calendar, Clock, Briefcase, Target, HelpCircle, LogOut, ChevronLeft, ChevronRight, Repeat, UsersRound } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const mainNavItems = [
  { path: '/dashboard', icon: Home, label: 'Home' },
  { path: '/profile', icon: User, label: 'Personal Details' },
  { path: '/community', icon: Users, label: 'Community' },
  { path: '/groups', icon: UsersRound, label: 'Group Swap', badge: 'FREE' },
  { path: '/premium', icon: Crown, label: 'Premium', badge: 'NEW' },
  { path: '/timetable', icon: Calendar, label: 'Time Table' },
  { path: '/history', icon: Clock, label: 'History' },
  { path: '/portfolio', icon: Briefcase, label: 'Portfolio' },
  { path: '/coaching', icon: Target, label: 'Personalise Coaching' }
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar } = useApp();
  const { logout } = useAuth();

  const handleLogout = () => { logout(); navigate('/welcome'); };

  return (
    <aside className={`fixed left-0 top-0 h-full bg-white border-r border-brand-brown/10 z-40 transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
      <div className={`p-6 border-b border-brand-brown/10 flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-gradient rounded-xl flex items-center justify-center flex-shrink-0">
            <Repeat className="w-5 h-5 text-brand-brown" />
          </div>
          {sidebarOpen && <span className="font-playfair text-xl font-bold text-brand-brown">Sawap</span>}
        </div>
      </div>

      <button onClick={toggleSidebar} className="absolute -right-3 top-20 w-6 h-6 bg-white border border-brand-brown/10 rounded-full flex items-center justify-center shadow-sm hover:bg-brand-light-cream transition-colors">
        {sidebarOpen ? <ChevronLeft className="w-4 h-4 text-brand-muted-text" /> : <ChevronRight className="w-4 h-4 text-brand-muted-text" />}
      </button>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink to={item.path} className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-brand-brown text-white' : 'text-brand-dark-text hover:bg-brand-light-cream'} ${!sidebarOpen ? 'justify-center' : ''}`}>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="font-medium text-sm flex-1">{item.label}</span>}
                  {sidebarOpen && item.badge && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      item.badge === 'FREE' ? 'bg-green-100 text-green-700' : 'bg-primary-orange text-white'
                    }`}>{item.badge}</span>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-brand-brown/10 py-4 px-3">
        <ul className="space-y-1">
          <li>
            <NavLink to="/help" className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-brand-brown text-white' : 'text-brand-dark-text hover:bg-brand-light-cream'} ${!sidebarOpen ? 'justify-center' : ''}`}>
              <HelpCircle className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium text-sm">Help and feedback</span>}
            </NavLink>
          </li>
          <li>
            <button onClick={handleLogout} className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-red-600 hover:bg-red-50 ${!sidebarOpen ? 'justify-center' : ''}`}>
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="font-medium text-sm">Log out</span>}
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
