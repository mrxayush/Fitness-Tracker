import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import {
  activityApi,
  recommendationApi,
  INITIAL_DEMO_ACTIVITIES,
  INITIAL_DEMO_RECOMMENDATIONS,
} from './api/apiService';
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
  const { user, isAuthenticated, isBackendLive } = useAuth();
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'
  const [activePage, setActivePage] = useState('dashboard');

  const [activities, setActivities] = useState(INITIAL_DEMO_ACTIVITIES);
  const [recommendations, setRecommendations] = useState(INITIAL_DEMO_RECOMMENDATIONS);
  const [stats, setStats] = useState({
    totalWorkouts: 5,
    totalDurationMinutes: 230,
    totalCaloriesBurned: 1760,
    totalDistanceKm: 22.8,
    averageCaloriesPerWorkout: 352,
    mostFrequentActivity: 'RUNNING',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [activityToEdit, setActivityToEdit] = useState(null);
  const [generatingRecs, setGeneratingRecs] = useState(false);

  // Fetch activities and recommendations from backend when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;

    async function loadData() {
      try {
        const [actsRes, statsRes, recsRes] = await Promise.allSettled([
          activityApi.getAll(),
          activityApi.getStats(),
          recommendationApi.getAll(),
        ]);

        if (actsRes.status === 'fulfilled' && actsRes.value?.data) {
          setActivities(actsRes.value.data);
        }
        if (statsRes.status === 'fulfilled' && statsRes.value?.data) {
          setStats(statsRes.value.data);
        }
        if (recsRes.status === 'fulfilled' && recsRes.value?.data) {
          setRecommendations(recsRes.value.data);
        }
      } catch (err) {
        console.warn('Backend sync error, retaining local state:', err);
      }
    }

    loadData();
  }, [isAuthenticated, isBackendLive]);

  // Recalculate local stats helper
  const recomputeLocalStats = (actList) => {
    const totalWorkouts = actList.length;
    const totalDurationMinutes = actList.reduce((acc, a) => acc + (a.duration || 0), 0);
    const totalCaloriesBurned = Math.round(actList.reduce((acc, a) => acc + (a.caloriesBurned || 0), 0));
    const totalDistanceKm = Math.round(actList.reduce((acc, a) => acc + (a.distance || 0), 0) * 10) / 10;
    const averageCaloriesPerWorkout = totalWorkouts > 0 ? Math.round(totalCaloriesBurned / totalWorkouts) : 0;

    const counts = {};
    actList.forEach((a) => {
      counts[a.activityType] = (counts[a.activityType] || 0) + 1;
    });
    let mostFrequentActivity = 'None';
    let maxC = 0;
    Object.entries(counts).forEach(([type, count]) => {
      if (count > maxC) {
        maxC = count;
        mostFrequentActivity = type;
      }
    });

    setStats({
      totalWorkouts,
      totalDurationMinutes,
      totalCaloriesBurned,
      totalDistanceKm,
      averageCaloriesPerWorkout,
      mostFrequentActivity,
    });
  };

  const handleSaveActivity = async (activityData) => {
    if (activityToEdit) {
      // Update
      if (isBackendLive) {
        try {
          const res = await activityApi.update(activityToEdit.id, activityData);
          if (res?.data) {
            setActivities((prev) =>
              prev.map((a) => (a.id === activityToEdit.id ? res.data : a))
            );
          }
        } catch (e) {
          console.warn('Backend update failed:', e);
        }
      }
      // Local state update
      const updatedList = activities.map((a) =>
        a.id === activityToEdit.id ? { ...a, ...activityData } : a
      );
      setActivities(updatedList);
      recomputeLocalStats(updatedList);
    } else {
      // Create new
      if (isBackendLive) {
        try {
          const res = await activityApi.create(activityData);
          if (res?.data) {
            const newList = [res.data, ...activities];
            setActivities(newList);
            recomputeLocalStats(newList);
            return;
          }
        } catch (e) {
          console.warn('Backend create failed:', e);
        }
      }
      // Local state fallback
      const newAct = {
        id: Date.now(),
        ...activityData,
      };
      const newList = [newAct, ...activities];
      setActivities(newList);
      recomputeLocalStats(newList);
    }
  };

  const handleDeleteActivity = async (id) => {
    if (isBackendLive) {
      try {
        await activityApi.delete(id);
      } catch (e) {
        console.warn('Backend delete failed:', e);
      }
    }
    const updated = activities.filter((a) => a.id !== id);
    setActivities(updated);
    recomputeLocalStats(updated);
  };

  const handleGenerateRecommendations = async () => {
    setGeneratingRecs(true);
    if (isBackendLive) {
      try {
        const res = await recommendationApi.generate();
        if (res?.data) {
          setRecommendations(res.data);
          setGeneratingRecs(false);
          return;
        }
      } catch (e) {
        console.warn('Live recommendation generation failed:', e);
      }
    }

    // Local simulation of AI recommendations based on user activities
    setTimeout(() => {
      const latest = activities[0] || { activityType: 'RUNNING', duration: 30 };
      const newRecs = [
        {
          id: Date.now() + 1,
          title: 'Electrolyte & Hydration Recalibration',
          message: `Following your recent ${latest.activityType.toLowerCase()} session (${latest.duration} mins), increase fluid intake by 500ml with added sodium & potassium.`,
          category: 'HYDRATION',
          activityType: latest.activityType,
        },
        {
          id: Date.now() + 2,
          title: 'Macronutrient Synthesis Target',
          message: 'Ensure 30g of high biological value protein is consumed within 90 minutes to jumpstart myofibrillar muscle repair.',
          category: 'NUTRITION',
          activityType: latest.activityType,
        },
        {
          id: Date.now() + 3,
          title: 'Central Nervous System Recovery',
          message: 'Cumulative weekly volume is high. Consider 15 minutes of dynamic mobility stretching and prioritizing 8 hours of sleep tonight.',
          category: 'RECOVERY',
          activityType: 'YOGA',
        },
      ];
      setRecommendations(newRecs);
      setGeneratingRecs(false);
    }, 700);
  };

  if (!isAuthenticated) {
    return authView === 'login' ? (
      <Login onNavigateToRegister={() => setAuthView('register')} />
    ) : (
      <Register onNavigateToLogin={() => setAuthView('login')} />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onOpenAddModal={() => {
          setActivityToEdit(null);
          setModalOpen(true);
        }}
      />

      <main className="container" style={{ flex: 1 }}>
        {activePage === 'dashboard' && (
          <Dashboard
            user={user}
            activities={activities}
            stats={stats}
            recommendations={recommendations}
            onOpenAddModal={() => {
              setActivityToEdit(null);
              setModalOpen(true);
            }}
            onEditActivity={(act) => {
              setActivityToEdit(act);
              setModalOpen(true);
            }}
            onDeleteActivity={handleDeleteActivity}
            onNavigateToActivities={() => setActivePage('activities')}
            onNavigateToRecommendations={() => setActivePage('recommendations')}
            onNavigateToProfile={() => setActivePage('profile')}
          />
        )}

        {activePage === 'activities' && (
          <ActivitiesPage
            activities={activities}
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
