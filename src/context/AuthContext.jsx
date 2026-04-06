import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('skyMart_user');
      if (savedUser && savedUser !== 'undefined') {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error('Failed to parse saved user:', error);
      localStorage.removeItem('skyMart_user');
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = (userData) => {
    const users = JSON.parse(localStorage.getItem('skyMart_users') || '[]');
    const userExists = users.some((u) => u.email === userData.email);
    if (userExists) {
      throw new Error('User already exists');
    }
    users.push(userData);
    localStorage.setItem('skyMart_users', JSON.stringify(users));
    
    // Auto-login logic
    const { password, ...userWithoutPassword } = userData;
    setUser(userWithoutPassword);
    localStorage.setItem('skyMart_user', JSON.stringify(userWithoutPassword));
    return userWithoutPassword;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('skyMart_users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('skyMart_user', JSON.stringify(userWithoutPassword));
      return userWithoutPassword;
    } else {
      throw new Error('Invalid email or password');
    }
  };

  const logout = () => {
    localStorage.removeItem('skyMart_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
