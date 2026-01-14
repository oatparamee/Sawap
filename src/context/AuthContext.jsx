import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('sawap_user');
    const storedAuth = localStorage.getItem('sawap_authenticated');
    
    if (storedUser && storedAuth === 'true') {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password, rememberMe = false) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = {
      id: '1',
      firstName: 'Alex',
      lastName: 'Johnson',
      email: email,
      phone: '+1 234 567 8900',
      avatar: null,
      bio: '',
      achievements: [],
      workLink: '',
      photos: [],
      skills: { teaching: [], learning: [] },
      onboardingComplete: false,
      isPremium: false,
      joinDate: new Date().toISOString(),
      stats: { coursesCompleted: 0, peopleHelped: 0, hoursLearned: 0 }
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    
    if (rememberMe) {
      localStorage.setItem('sawap_user', JSON.stringify(mockUser));
      localStorage.setItem('sawap_authenticated', 'true');
    }
    
    setIsLoading(false);
    return mockUser;
  };

  const signup = async (userData) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser = {
      id: Date.now().toString(),
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      avatar: null,
      bio: '',
      achievements: [],
      workLink: '',
      photos: [],
      dateOfBirth: null,
      skills: { teaching: [], learning: [] },
      onboardingComplete: false,
      isPremium: false,
      joinDate: new Date().toISOString(),
      stats: { coursesCompleted: 0, peopleHelped: 0, hoursLearned: 0 }
    };

    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('sawap_user', JSON.stringify(newUser));
    localStorage.setItem('sawap_authenticated', 'true');
    
    setIsLoading(false);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('sawap_user');
    localStorage.removeItem('sawap_authenticated');
    localStorage.removeItem('sawap_onboarding');
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('sawap_user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const completeOnboarding = (onboardingData) => {
    const updatedUser = { ...user, ...onboardingData, onboardingComplete: true };
    setUser(updatedUser);
    localStorage.setItem('sawap_user', JSON.stringify(updatedUser));
    localStorage.removeItem('sawap_onboarding');
    return updatedUser;
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated, login, signup, logout, updateUser, completeOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;

