import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  authApi,
  userApi,
  getToken,
  setToken,
  removeToken,
  getUser,
  setUser,
  removeUser,
  DEMO_USER,
} from '../api/apiService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setCurrentUser] = useState(getUser() || DEMO_USER);
  const [token, setCurrentToken] = useState(getToken() || 'demo_jwt_token_sample');
  const [isBackendLive, setIsBackendLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(null);

  // Check live backend connectivity on load
  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/activities/stats', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (res.ok || res.status === 401 || res.status === 403) {
          setIsBackendLive(true);
        } else {
          setIsBackendLive(false);
        }
      } catch {
        setIsBackendLive(false);
      }
    }
    checkHealth();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const response = await authApi.login(email, password);
      if (response && response.data) {
        const authData = response.data;
        const newToken = authData.token;
        const userData = {
          id: authData.userId,
          email: authData.email,
          name: authData.name,
          role: authData.role,
        };

        setToken(newToken);
        setUser(userData);
        setCurrentToken(newToken);
        setCurrentUser(userData);
        setIsBackendLive(true);

        // Fetch complete profile with BMI
        try {
          const profileRes = await userApi.getProfile();
          if (profileRes?.data) {
            setUser(profileRes.data);
            setCurrentUser(profileRes.data);
          }
        } catch (e) {
          console.warn('Profile fetch after login:', e);
        }
        return { success: true };
      }
    } catch (err) {
      console.warn('Live login failed, checking fallback:', err.message);
      // If user inputs demo credentials, allow immediate local login
      if (email === 'john@example.com' && password === 'password123') {
        setToken('demo_jwt_john');
        setUser(DEMO_USER);
        setCurrentToken('demo_jwt_john');
        setCurrentUser(DEMO_USER);
        return { success: true };
      } else if (email === 'admin@example.com' && password === 'admin123') {
        const adminUser = { ...DEMO_USER, id: 2, name: 'Admin User', email: 'admin@example.com', role: 'ROLE_ADMIN' };
        setToken('demo_jwt_admin');
        setUser(adminUser);
        setCurrentToken('demo_jwt_admin');
        setCurrentUser(adminUser);
        return { success: true };
      }
      setAuthError(err.message || 'Invalid credentials');
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setAuthError(null);
    try {
      const response = await authApi.register(userData);
      if (response && response.data) {
        const authData = response.data;
        const newToken = authData.token;
        const newUser = {
          id: authData.userId,
          email: authData.email,
          name: authData.name,
          role: authData.role,
          age: userData.age,
          height: userData.height,
          weight: userData.weight,
          gender: userData.gender,
        };

        setToken(newToken);
        setUser(newUser);
        setCurrentToken(newToken);
        setCurrentUser(newUser);
        setIsBackendLive(true);
        return { success: true };
      }
    } catch (err) {
      console.warn('Live register failed, applying demo mode:', err.message);
      // Demo fallback registration
      const demoRegistered = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        age: userData.age,
        height: userData.height,
        weight: userData.weight,
        gender: userData.gender || 'OTHER',
        role: 'ROLE_USER',
      };
      setToken('demo_jwt_registered');
      setUser(demoRegistered);
      setCurrentToken('demo_jwt_registered');
      setCurrentUser(demoRegistered);
      return { success: true };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    removeToken();
    removeUser();
    setCurrentToken(null);
    setCurrentUser(null);
  };

  const updateProfile = async (updatedData) => {
    if (isBackendLive) {
      try {
        const res = await userApi.updateProfile(updatedData);
        if (res?.data) {
          setUser(res.data);
          setCurrentUser(res.data);
          return res.data;
        }
      } catch (e) {
        console.warn('Live update profile failed:', e);
      }
    }

    // Local update fallback
    const merged = { ...user, ...updatedData };
    if (merged.height && merged.weight) {
      const hM = merged.height / 100;
      merged.bmi = Math.round((merged.weight / (hM * hM)) * 10) / 10;
      if (merged.bmi < 18.5) merged.bmiCategory = 'Underweight';
      else if (merged.bmi < 25) merged.bmiCategory = 'Normal weight';
      else if (merged.bmi < 30) merged.bmiCategory = 'Overweight';
      else merged.bmiCategory = 'Obese';
    }
    setUser(merged);
    setCurrentUser(merged);
    return merged;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isBackendLive,
        loading,
        authError,
        login,
        register,
        logout,
        updateProfile,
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
