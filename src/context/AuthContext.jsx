import React, { createContext, useContext, useState } from 'react';
import { MOCK_USERS, CURRENT_COLLEGE } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Default to student login for rich initial view, or allow login screen
  const [currentUser, setCurrentUser] = useState(MOCK_USERS.student);
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'courses' | 'live' | 'exams' | 'settings' | 'upload' | 'create-exam'

  // Validate college domain
  const validateCollegeEmail = (email) => {
    if (!email) return false;
    return email.trim().toLowerCase().endsWith(CURRENT_COLLEGE.domain);
  };

  // Sign in simulation
  const loginWithCollegeId = (emailInput, selectedRole = 'student') => {
    if (!emailInput || !validateCollegeEmail(emailInput)) {
      return {
        success: false,
        error: `Access restricted to ${CURRENT_COLLEGE.domain} domains only to ensure strict identity binding.`
      };
    }

    // Determine user profile based on role
    const profile = {
      ...(MOCK_USERS[selectedRole] || MOCK_USERS.student),
      email: emailInput.toLowerCase()
    };
    setCurrentUser(profile);
    setActiveTab('home');
    return { success: true };
  };

  // Fast demo switcher
  const switchRole = (newRole) => {
    if (MOCK_USERS[newRole]) {
      setCurrentUser(MOCK_USERS[newRole]);
      setActiveTab('home');
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        role: currentUser ? currentUser.role : null,
        activeTab,
        setActiveTab,
        loginWithCollegeId,
        switchRole,
        logout,
        college: CURRENT_COLLEGE
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
