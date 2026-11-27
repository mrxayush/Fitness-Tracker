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
} from '../api/apiService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setCurrentToken] = useState(() => getToken());
  const [user, setCurrentUser] = useState(() => getUser());
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Validate existing token with backend on initial load
  useEffect(() => {
    async function validateSession() {
      const storedToken = getToken();
      if (!storedToken) {
        setCurrentToken(null);
        setCurrentUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await userApi.getProfile();
        if (res && res.data) {
          setUser(res.data);
          setCurrentUser(res.data);
        } else {
          // Token invalid or unverified
          logout();
        }
      } catch (err) {
        console.warn('Session verification failed, clearing stale credentials:', err.message);
        logout();
      } finally {
        setLoading(false);
      }
    }

    validateSession();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setAuthError(null);
    try {
      const response = await authApi.login(email, password);
      if (response && response.data) {
        const authData = response.data;
        const newToken = authData.token;
        const initialUserData = {
          id: authData.userId,
          email: authData.email,
          name: authData.name,
          role: authData.role,
        };

        setToken(newToken);
        setUser(initialUserData);
        setCurrentToken(newToken);
        setCurrentUser(initialUserData);

        // Fetch complete profile with biometrics & BMI
        try {
          const profileRes = await userApi.getProfile();
          if (profileRes?.data) {
            setUser(profileRes.data);
            setCurrentUser(profileRes.data);
          }
        } catch (profileErr) {
          console.warn('Profile fetch after login notice:', profileErr.message);
        }

        return { success: true };
      } else {
        throw new Error('Invalid response structure from authentication service');
      }
    } catch (err) {
      const message = err.message || 'Invalid email or password';
      setAuthError(message);
      return { success: false, error: message };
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
        const newUserData = {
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
        setUser(newUserData);
        setCurrentToken(newToken);
        setCurrentUser(newUserData);

        // Fetch fresh profile with calculated BMI
        try {
          const profileRes = await userApi.getProfile();
          if (profileRes?.data) {
            setUser(profileRes.data);
            setCurrentUser(profileRes.data);
          }
        } catch {
          // Keep newUserData
        }

        return { success: true };
      } else {
        throw new Error('Registration failed. Please check your information.');
      }
    } catch (err) {
      const message = err.message || 'Registration failed';
      setAuthError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    removeToken();
    removeUser();
    setCurrentToken(null);
    setCurrentUser(null);
    setAuthError(null);
  };

  const updateProfile = async (updatedData) => {
    try {
      const res = await userApi.updateProfile(updatedData);
      if (res && res.data) {
        setUser(res.data);
        setCurrentUser(res.data);
        return res.data;
      }
    } catch (err) {
      throw new Error(err.message || 'Failed to update profile');
    }
  };

  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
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
