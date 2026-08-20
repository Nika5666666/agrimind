import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('agrimind_lang') || 'bn';
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('agrimind_lang', lang);
  };

  useEffect(() => {
    // Load stored authentication details
    const storedUser = localStorage.getItem('agrimind_user');
    const storedToken = localStorage.getItem('agrimind_token');


    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      // Set axios default auth header
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  // Login handler
  const login = async (mobile, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/login`, { mobile, password });
      if (res.data.success) {
        setUser(res.data.user);
        setToken(res.data.token);
        localStorage.setItem('agrimind_user', JSON.stringify(res.data.user));
        localStorage.setItem('agrimind_token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        return { success: true };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed. Please check your credentials.'
      };
    }
  };

  // Register handler (handles both self-registration and employee registering farmers)
  const register = async (name, mobile, password, role, accessCode) => {
    try {
      const res = await axios.post(`${API_URL}/auth/register`, { name, mobile, password, role, accessCode });

      
      if (res.data.success) {
        // If an Employee is registered/logged-in and registers someone else,
        // we DO NOT want to overwrite the current employee session!
        if (user && user.role === 'employee') {
          // Stay logged in as Employee, just return the newly created user data
          return { success: true, createdUser: res.data.user, message: 'Farmer account registered successfully!' };
        } else {
          // Self registration: Log the user in directly
          setUser(res.data.user);
          setToken(res.data.token);
          localStorage.setItem('agrimind_user', JSON.stringify(res.data.user));
          localStorage.setItem('agrimind_token', res.data.token);
          axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
          return { success: true };
        }
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed.'
      };
    }
  };

  // Forgot password OTP request
  const forgotPassword = async (mobile) => {
    try {
      const res = await axios.post(`${API_URL}/auth/forgot-password`, { mobile });
      return {
        success: true,
        message: res.data.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to send reset code.'
      };
    }
  };

  // Reset password using OTP
  const resetPassword = async (mobile, otp, newPassword) => {
    try {
      const res = await axios.post(`${API_URL}/auth/reset-password`, { mobile, otp, newPassword });
      return {
        success: true,
        message: res.data.message
      };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Password reset failed.'
      };
    }
  };

  // Update profile handler (restricted parameters)
  const updateProfile = async (profileData) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const res = await axios.put(`${API_URL}/user/update-profile`, profileData, config);

      if (res.data.success) {
        // Update user state and localStorage
        const updatedUser = res.data.user;
        setUser(updatedUser);
        localStorage.setItem('agrimind_user', JSON.stringify(updatedUser));
        return { success: true, message: res.data.message };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Profile update failed.'
      };
    }
  };

  // Search farmer by mobile (Employee only)
  const searchFarmer = async (searchMobile) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(`${API_URL}/user/farmer/${searchMobile}`, config);
      return { success: true, farmer: res.data.farmer };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Farmer not found.' };
    }
  };

  // Fix farmer account (Employee only)
  const fixFarmerAccount = async (id, updateData) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.put(`${API_URL}/user/farmer/${id}/fix`, updateData, config);
      return { success: true, message: res.data.message };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Update failed.' };
    }
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('agrimind_user');
    localStorage.removeItem('agrimind_token');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, forgotPassword, resetPassword, updateProfile, searchFarmer, fixFarmerAccount, logout, language, setLanguage }}>
      {children}
    </AuthContext.Provider>
  );

};
