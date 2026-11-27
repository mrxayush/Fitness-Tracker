// Base API client and services connecting to Spring Boot backend
const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const normalizedBase = rawBaseUrl
  ? (rawBaseUrl.startsWith('http://') || rawBaseUrl.startsWith('https://') ? rawBaseUrl : `https://${rawBaseUrl}`).replace(/\/+$/, '')
  : '';
export const API_BASE_URL = normalizedBase ? `${normalizedBase}/api` : '/api';

// Helper to retrieve token
export const getToken = () => localStorage.getItem('fitpulse_token') || null;
export const setToken = (token) => {
  if (token) {
    localStorage.setItem('fitpulse_token', token);
  } else {
    localStorage.removeItem('fitpulse_token');
  }
};
export const removeToken = () => localStorage.removeItem('fitpulse_token');

export const getUser = () => {
  const user = localStorage.getItem('fitpulse_user');
  try {
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};
export const setUser = (user) => {
  if (user) {
    localStorage.setItem('fitpulse_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('fitpulse_user');
  }
};
export const removeUser = () => localStorage.removeItem('fitpulse_user');

// Common fetch wrapper with Authorization header injection
export async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type');
  let data;
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    // If unauthorized / token expired, clear invalid session
    if (response.status === 401 || response.status === 403) {
      removeToken();
      removeUser();
    }
    const errorMessage = data?.message || (typeof data === 'string' ? data : 'API Request failed');
    throw new Error(errorMessage);
  }

  return data;
}

// ---------------- AUTH API ----------------
export const authApi = {
  login: async (email, password) => {
    return await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.toLowerCase().trim(), password }),
    });
  },

  register: async (userData) => {
    return await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },
};

// ---------------- USER API ----------------
export const userApi = {
  getProfile: async () => {
    return await request('/users/me');
  },

  updateProfile: async (profileData) => {
    return await request('/users/me', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },
};

// ---------------- ACTIVITY API ----------------
export const activityApi = {
  getAll: async (type = null) => {
    const query = type && type !== 'ALL' ? `?type=${encodeURIComponent(type)}` : '';
    return await request(`/activities${query}`);
  },

  getById: async (id) => {
    return await request(`/activities/${id}`);
  },

  create: async (activity) => {
    return await request('/activities', {
      method: 'POST',
      body: JSON.stringify(activity),
    });
  },

  update: async (id, activity) => {
    return await request(`/activities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(activity),
    });
  },

  delete: async (id) => {
    return await request(`/activities/${id}`, {
      method: 'DELETE',
    });
  },

  getStats: async () => {
    return await request('/activities/stats');
  },
};

// ---------------- RECOMMENDATION API ----------------
export const recommendationApi = {
  getAll: async (type = null, category = null) => {
    const params = new URLSearchParams();
    if (type && type !== 'ALL') params.append('type', type);
    if (category) params.append('category', category);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return await request(`/recommendations${qs}`);
  },

  generate: async () => {
    return await request('/recommendations/generate', {
      method: 'POST',
    });
  },
};
