import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};

const initialNotifications = [
  { id: '1', type: 'swap_request', title: 'New Skill Swap Request', description: 'Emma Wilson wants to swap Photography skills with you!', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), read: false, icon: 'swap' },
  { id: '2', type: 'message', title: 'New Message', description: 'Brad Frost sent you a message about UX Design', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), read: false, icon: 'message' },
  { id: '3', type: 'course', title: 'Course Recommendation', description: 'Based on your interests: "Python Masterclass" is trending!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), read: true, icon: 'book' },
  { id: '4', type: 'achievement', title: 'Achievement Unlocked! 🎉', description: 'You completed your first skill swap!', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true, icon: 'trophy' },
];

const mockCourses = [
  { id: '1', title: 'UX Designer in 3 Months', description: 'Complete UX design bootcamp from zero to professional.', instructor: 'Brad Frost', students: 21390, duration: '10h 26m', badge: 'Popular', thumbnail: 'ux', category: 'Design' },
  { id: '2', title: 'Python Masterclass', description: 'Master Python from basics to advanced.', instructor: 'Sarah Chen', students: 15420, duration: '24h 15m', badge: 'Trending', thumbnail: 'python', category: 'Programming' },
  { id: '3', title: 'Digital Marketing', description: 'Learn digital marketing strategies.', instructor: 'Mike Johnson', students: 8750, duration: '8h 45m', badge: 'New', thumbnail: 'marketing', category: 'Marketing' },
  { id: '4', title: 'Photography Basics', description: 'Master composition and lighting.', instructor: 'Emma Wilson', students: 12100, duration: '6h 30m', badge: 'Free', thumbnail: 'photo', category: 'Photography' },
  { id: '5', title: 'Public Speaking', description: 'Become a confident speaker.', instructor: 'James Lee', students: 9200, duration: '4h 15m', badge: 'Popular', thumbnail: 'speaking', category: 'Communication' },
  { id: '6', title: 'Data Science Fundamentals', description: 'Introduction to data science with Python.', instructor: 'Dr. Amy Park', students: 18500, duration: '16h 45m', badge: 'Trending', thumbnail: 'data', category: 'Data Science' },
];

const mockCommunityMembers = [
  { id: '1', name: 'Sarah Chen', skills: ['Python', 'Data Science', 'Machine Learning'], wants: ['Photography', 'Creative Writing'], swaps: 47, rating: 4.9 },
  { id: '2', name: 'Brad Frost', skills: ['UX Design', 'UI Design', 'Figma'], wants: ['Public Speaking', 'Marketing'], swaps: 82, rating: 5.0 },
  { id: '3', name: 'Emma Wilson', skills: ['Photography', 'Lightroom', 'Video Editing'], wants: ['Web Development', 'SEO'], swaps: 35, rating: 4.8 },
  { id: '4', name: 'James Lee', skills: ['Public Speaking', 'Leadership', 'Negotiation'], wants: ['Guitar', 'Cooking'], swaps: 63, rating: 4.9 },
  { id: '5', name: 'Dr. Amy Park', skills: ['Data Science', 'Statistics', 'R Programming'], wants: ['Yoga', 'Meditation'], swaps: 29, rating: 4.7 },
  { id: '6', name: 'Mike Johnson', skills: ['Digital Marketing', 'SEO', 'Content Strategy'], wants: ['Python', 'Data Analysis'], swaps: 41, rating: 4.8 },
];

export const AppProvider = ({ children }) => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [courses] = useState(mockCourses);
  const [communityMembers] = useState(mockCommunityMembers);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const searchCourses = (query) => {
    if (!query.trim()) return courses;
    const lowerQuery = query.toLowerCase();
    return courses.filter(course => 
      course.title.toLowerCase().includes(lowerQuery) ||
      course.instructor.toLowerCase().includes(lowerQuery) ||
      course.category.toLowerCase().includes(lowerQuery)
    );
  };

  const searchMembers = (query) => {
    if (!query.trim()) return communityMembers;
    const lowerQuery = query.toLowerCase();
    return communityMembers.filter(member => 
      member.name.toLowerCase().includes(lowerQuery) ||
      member.skills.some(s => s.toLowerCase().includes(lowerQuery))
    );
  };

  return (
    <AppContext.Provider value={{
      notifications, unreadNotificationsCount, markNotificationAsRead, markAllNotificationsAsRead,
      courses, communityMembers, sidebarOpen, toggleSidebar, setSidebarOpen, searchQuery, setSearchQuery,
      searchCourses, searchMembers, theme, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;

