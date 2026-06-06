import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (credentials) => {
    // Placeholder login logic
    console.log('Logging in with', credentials);
    setUser({ username: 'CryptoUser' });
    // Note: In Phase 2, login just moves to 2FA, it doesn't set isAuthenticated yet
  };

  const logout = () => {
    // Placeholder logout logic
    console.log('Logging out');
    setUser(null);
    setIsAuthenticated(false);
  };

  const verify2FA = async (code) => {
    console.log('Verifying 2FA code', code);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock validation: accept any 6-digit code for testing
    setIsAuthenticated(true);
    return true;
  };

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    verify2FA,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
