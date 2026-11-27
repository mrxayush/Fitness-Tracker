import React, { useState, useEffect, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { activityApi, recommendationApi } from './api/apiService';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ActivityModal from './components/ActivityModal';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ActivitiesPage from './pages/ActivitiesPage';
import RecommendationsPage from './pages/RecommendationsPage';
import ProfilePage from './pages/ProfilePage';

function MainApp() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [activePage, setActivePage] = useState('dashboard');

  const [activities, setActivities] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    totalDurationMinutes: 0,
    totalCaloriesBurned: 0,
    totalDistanceKm: 0,
    averageCaloriesPerWorkout: 0,
    mostFrequentActivity: 'None',
  });
  const [dataLoading, setDataLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [activityToEdit, setActivityToEdit] = useState(null);
  const [generatingRecs, setGeneratingRecs] = useState(false);

  // Fetch live user activities, stats, and recommendations from backend
  const loadUserData = useCallback(async () => {
    if (!isAuthenticated) return;
    setDataLoading(true);
    try {
      const [actsRes, statsRes, recsRes] = await Promise.allSettled([
        activityApi.getAll(),
        activityApi.getStats(),
        recommendationApi.getAll(),
      ]);

      if (actsRes.status === 'fulfilled' && actsRes.value?.data) {
        setActivities(actsRes.value.data);
      } else {
        setActivities([]);
      }

      if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
        setStats(statsRes.value.data);
      } else {
        setStats({
          totalWorkouts: 0,
          totalDurationMinutes: 0,
          totalCaloriesBurned: 0,
          totalDistanceKm: 0,
          averageCaloriesPerWorkout: 0,
          mostFrequentActivity: 'None',
        });
      }

      if (recsRes.status === 'fulfilled' && recsRes.value?.data) {
        setRecommendations(recsRes.value.data);
      } else {
        setRecommendations([]);
      }
    } catch (err) {
      console.error('Failed to load user fitness data:', err);
    } finally {
      setDataLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      loadUserData();
    } else {
      setActivities([]);
      setRecommendations([]);
      setStats({
        totalWorkouts: 0,
        totalDurationMinutes: 0,
        totalCaloriesBurned: 0,
        totalDistanceKm: 0,
        averageCaloriesPerWorkout: 0,
        mostFrequentActivity: 'None',
      });
    }
  }, [isAuthenticated, loadUserData]);

  const handleSaveActivity = async (activityData) => {
    try {
      if (activityToEdit) {
        // Update
        const res = await activityApi.update(activityToEdit.id, activityData);
        if (res?.data) {
          setActivities((prev) =>
            prev.map((a) => (a.id === activityToEdit.id ? res.data : a))
          );
        }
      } else {
        // Create new
        const res = await activityApi.create(activityData);
        if (res?.data) {
          setActivities((prev) => [res.data, ...prev]);
        }
      }
      // Refresh stats from database
      const statsRes = await activityApi.getStats();
      if (statsRes?.data) {
        setStats(statsRes.data);
      }
    } catch (err) {
      console.error('Error saving workout:', err);
      throw err;
    }
  };

  const handleDeleteActivity = async (id) => {
    try {
      await activityApi.delete(id);
      setActivities((prev) => prev.filter((a) => a.id !== id));
      // Refresh stats
      const statsRes = await activityApi.getStats();
      if (statsRes?.data) {
        setStats(statsRes.data);
      }
    } catch (err) {
      console.error('Failed to delete workout:', err);
      alert('Failed to delete workout: ' + (err.message || 'Unknown error'));
    }
  };

  const handleGenerateRecommendations = async () => {
    setGeneratingRecs(true);
    try {
      const res = await recommendationApi.generate();
      if (res?.data) {
        setRecommendations(res.data);
      }
    } catch (err) {
      console.error('Failed to generate protocols:', err);
      alert('Failed to generate protocols: ' + (err.message || 'Server error'));
    } finally {
      setGeneratingRecs(false);
    }
  };

  // If verifying authentication on startup, show clean loading skeleton
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.9rem',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            border: '3px solid var(--border-medium)',
            borderTopColor: 'var(--accent-volt)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }} />
          <span>Loading CoreFit...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return authView === 'login' ? (
      <Login onNavigateToRegister={() => setAuthView('register')} />
    ) : (
      <Register onNavigateToLogin={() => setAuthView('login')} />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAddModal={() => {
          setActivityToEdit(null);
          setModalOpen(true);
        }}
      />

      <main className="container" style={{ flex: 1, paddingBottom: '3rem' }}>
        {activePage === 'dashboard' && (
          <Dashboard
            user={user}
            activities={activities}
            stats={stats}
            recommendations={recommendations}
            loading={dataLoading}
            onOpenAddModal={() => {
              setActivityToEdit(null);
              setModalOpen(true);
            }}
            onEditActivity={(act) => {
              setActivityToEdit(act);
              setModalOpen(true);
            }}
            onDeleteActivity={handleDeleteActivity}
            onGenerateRecommendations={handleGenerateRecommendations}
            onNavigateToActivities={() => setActivePage('activities')}
            onNavigateToRecommendations={() => setActivePage('recommendations')}
            onNavigateToProfile={() => setActivePage('profile')}
          />
        )}

        {activePage === 'activities' && (
          <ActivitiesPage
            activities={activities}
            loading={dataLoading}
            onOpenAddModal={() => {
              setActivityToEdit(null);
              setModalOpen(true);
            }}
            onEditActivity={(act) => {
              setActivityToEdit(act);
              setModalOpen(true);
            }}
            onDeleteActivity={handleDeleteActivity}
          />
        )}

        {activePage === 'recommendations' && (
          <RecommendationsPage
            recommendations={recommendations}
            onGenerateRecommendations={handleGenerateRecommendations}
            loading={generatingRecs}
          />
        )}

        {activePage === 'profile' && <ProfilePage />}
      </main>

      <Footer />

      <ActivityModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setActivityToEdit(null);
        }}
        onSave={handleSaveActivity}
        activityToEdit={activityToEdit}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
