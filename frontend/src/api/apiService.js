// Base API client and services connecting to Spring Boot backend
const rawBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim();
const normalizedBase = rawBaseUrl
  ? (rawBaseUrl.startsWith('http://') || rawBaseUrl.startsWith('https://') ? rawBaseUrl : `https://${rawBaseUrl}`).replace(/\/+$/, '')
  : '';
const API_BASE_URL = normalizedBase ? `${normalizedBase}/api` : '/api';

// Helper to retrieve token
export const getToken = () => localStorage.getItem('fitpulse_token');
export const setToken = (token) => localStorage.setItem('fitpulse_token', token);
export const removeToken = () => localStorage.removeItem('fitpulse_token');

export const getUser = () => {
  const user = localStorage.getItem('fitpulse_user');
  return user ? JSON.parse(user) : null;
};
export const setUser = (user) => localStorage.setItem('fitpulse_user', JSON.stringify(user));
export const removeUser = () => localStorage.removeItem('fitpulse_user');

// Common fetch wrapper with Authorization header injection
async function request(endpoint, options = {}) {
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
    const errorMessage = data?.message || (typeof data === 'string' ? data : 'API Request failed');
    throw new Error(errorMessage);
  }

  return data;
}

// Check backend connectivity
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/health-check`, { method: 'GET' });
    return res.status < 500;
  } catch (e) {
    // try checking base API
    try {
      const res = await fetch(`${API_BASE_URL.replace('/api', '')}/v3/api-docs`);
      return res.ok;
    } catch {
      return false;
    }
  }
}

// ---------------- AUTH API ----------------
export const authApi = {
  login: async (email, password) => {
    return await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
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
    const query = type ? `?type=${encodeURIComponent(type)}` : '';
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
    if (type) params.append('type', type);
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

// Default fallback demo dataset for seamless immediate preview when backend is not yet started
export const DEMO_USER = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  age: 28,
  height: 178,
  weight: 74.5,
  gender: 'MALE',
  role: 'ROLE_USER',
  bmi: 23.5,
  bmiCategory: 'Normal weight',
};

export const INITIAL_DEMO_ACTIVITIES = [
  {
    id: 1,
    activityType: 'RUNNING',
    duration: 45,
    caloriesBurned: 460,
    distance: 6.2,
    date: new Date().toISOString().split('T')[0],
    notes: 'Morning outdoor run around Central Park. Great pace!',
  },
  {
    id: 2,
    activityType: 'WEIGHTLIFTING',
    duration: 60,
    caloriesBurned: 380,
    distance: 0,
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    notes: 'Upper body strength workout: Bench press, pull-ups, dumbbell curls.',
  },
  {
    id: 3,
    activityType: 'CYCLING',
    duration: 50,
    caloriesBurned: 420,
    distance: 15.4,
    date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0],
    notes: 'Evening road cycling with moderate headwind.',
  },
  {
    id: 4,
    activityType: 'SWIMMING',
    duration: 40,
    caloriesBurned: 350,
    distance: 1.2,
    date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0],
    notes: 'Freestyle laps at local Olympic swimming pool.',
  },
  {
    id: 5,
    activityType: 'YOGA',
    duration: 35,
    caloriesBurned: 150,
    distance: 0,
    date: new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0],
    notes: 'Vinyasa flow session for flexibility and core recovery.',
  },
];

export const INITIAL_DEMO_RECOMMENDATIONS = [
  {
    id: 1,
    title: 'Optimal Hydration Target',
    message: 'With high cardio output today (460 kcal burned), aim to drink at least 3.2L of water and replenish electrolytes.',
    category: 'HYDRATION',
    activityType: 'RUNNING',
  },
  {
    id: 2,
    title: 'Post-Workout Protein Intake',
    message: 'Consume 25-30g of fast-absorbing protein within 45 minutes to optimize muscle protein synthesis after lifting.',
    category: 'NUTRITION',
    activityType: 'WEIGHTLIFTING',
  },
  {
    id: 3,
    title: 'Active Recovery Suggestion',
    message: 'You logged 3 consecutive intense days. Consider light yoga or a 20-min walking session to facilitate lactic acid clearance.',
    category: 'RECOVERY',
    activityType: 'YOGA',
  },
  {
    id: 4,
    title: 'Progression Recommendation',
    message: 'Great running pace! Try adding 4x200m interval sprints next session to boost VO2 max and aerobic threshold.',
    category: 'WORKOUT',
    activityType: 'RUNNING',
  },
];
