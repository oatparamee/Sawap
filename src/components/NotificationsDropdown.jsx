import React from 'react';
import { ArrowRightLeft, MessageSquare, BookOpen, Trophy, Eye, Check, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

const iconMap = { swap: ArrowRightLeft, message: MessageSquare, book: BookOpen, trophy: Trophy, eye: Eye };

const NotificationsDropdown = ({ onClose }) => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, unreadNotificationsCount } = useApp();

  const formatTime = (timestamp) => {
    const diffMs = Date.now() - new Date(timestamp);
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return `${Math.floor(diffMins / 1440)}d ago`;
  };

  return (
    <div className="absolute right-0 mt-2 w-80 md:w-96 bg-white rounded-xl shadow-card-hover border border-brand-brown/10 animate-fade-in overflow-hidden">
      <div className="px-4 py-3 border-b border-brand-brown/10 flex items-center justify-between">
        <h3 className="font-semibold text-brand-dark-text">Notifications</h3>
        {unreadNotificationsCount > 0 && (
          <button onClick={markAllNotificationsAsRead} className="flex items-center gap-1 text-xs text-primary-orange hover:underline">
            <CheckCheck className="w-3.5 h-3.5" />Mark all as read
          </button>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="py-12 text-center">
            <Check className="w-8 h-8 text-brand-muted-text mx-auto mb-3" />
            <p className="text-brand-muted-text">You're all caught up!</p>
          </div>
        ) : (
          notifications.map((notification) => {
            const Icon = iconMap[notification.icon] || MessageSquare;
            return (
              <div key={notification.id} onClick={() => markNotificationAsRead(notification.id)} className={`flex gap-3 px-4 py-3 hover:bg-brand-light-cream transition-colors cursor-pointer border-l-2 ${notification.read ? 'border-transparent' : 'border-primary-orange bg-primary-orange/5'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${notification.read ? 'bg-brand-light-cream' : 'bg-brand-gradient'}`}>
                  <Icon className={`w-5 h-5 ${notification.read ? 'text-brand-muted-text' : 'text-brand-brown'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-sm ${notification.read ? 'text-brand-dark-text' : 'font-medium text-brand-dark-text'}`}>{notification.title}</p>
                    {!notification.read && <span className="w-2 h-2 bg-primary-orange rounded-full flex-shrink-0 mt-1.5"></span>}
                  </div>
                  <p className="text-xs text-brand-muted-text mt-0.5 line-clamp-2">{notification.description}</p>
                  <p className="text-xs text-brand-muted-text mt-1">{formatTime(notification.timestamp)}</p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsDropdown;

