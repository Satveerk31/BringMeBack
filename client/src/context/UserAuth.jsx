/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { register401Handler } from '../utils/axiosInstance';
import toast from 'react-hot-toast';

const appContext = createContext();

export const ContextProvider = ({ children }) => {
  const [user, setuser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      localStorage.removeItem('user');
      return null;
    }
  });
  const [theme, settheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });
  const [loading, setloading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    register401Handler(() => {
      if (!localStorage.getItem('user')) return;
      setuser(null);
      localStorage.removeItem('user');
      toast.error('Session expired. Please log in again.');
      navigate('/login');
    });
  }, [setuser, navigate]);

  const value = {
    user,
    setuser,
    navigate,
    theme,
    settheme,
    loading,
    setloading,
  };

  return <appContext.Provider value={value}>{children}</appContext.Provider>;
};

export default appContext;
