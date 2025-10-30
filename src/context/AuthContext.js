import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { message } from 'antd';
import api from '@/utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }

        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const res = await api.get('/auth/profile');
        setUser(res.data.user);
      } catch (err) {
        logout();
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const register = async (formData) => {
    try {
      const res = await api.post('/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      setUser(res.data.user);
      message.success('Registration successful');
      
      // Redirect based on role
      const redirectPath = res.data.user.role === 'admin' 
        ? '/admin/dashboard' 
        : `/${res.data.user.role}/dashboard`;
      router.push(redirectPath);
    } catch (err) {
      message.error(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

 // src/context/AuthContext.js (relevant parts)
const login = async (formData) => {
  try {
    const res = await api.post('/auth/login', formData);
    localStorage.setItem('token', res.data.token);
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
    setUser(res.data.user);
    message.success('Login successful');
    
    // Redirect based on role
    const redirectPath = res.data.user.role === 'admin' 
      ? '/admin/dashboard' 
      : `/${res.data.user.role}/dashboard`;
    router.push(redirectPath);
  } catch (err) {
    message.error(err.response?.data?.message || 'Login failed');
    throw err;
  }
};

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
    message.success('Logged out successfully');
    router.push('/auth/login');
  };

  const updateProfile = async (formData) => {
    try {
      const res = await api.put('/auth/profile', formData);
      setUser(res.data.user);
      message.success('Profile updated successfully');
      return res.data.user;
    } catch (err) {
      message.error(err.response?.data?.message || 'Profile update failed');
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin'
      }}
    >
      {children}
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