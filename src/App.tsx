import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import MainScreen from './screens/MainScreen';
import MyPlanScreen from './screens/MyPlanScreen';

// Mock service data for Hope Church Elam
export interface ChurchService {
  id: string;
  name: string;
  campus: string;
  date: Date;
  time: string;
  type: 'sunday' | 'wednesday' | 'special';
}

export interface AppState {
  hasSeenOnboarding: boolean;
  selectedCampus: string;
  committedServices: string[];
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem('barnabus-state');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      hasSeenOnboarding: false,
      selectedCampus: 'Hope Elam',
      committedServices: [],
    };
  });

  const [showSplash, setShowSplash] = useState(true);

  // Persist state
  useEffect(() => {
    localStorage.setItem('barnabus-state', JSON.stringify(appState));
  }, [appState]);

  // Handle splash completion
  const handleSplashComplete = () => {
    setShowSplash(false);
    if (!appState.hasSeenOnboarding) {
      navigate('/onboarding');
    } else {
      navigate('/main');
    }
  };

  // Handle onboarding completion
  const handleOnboardingComplete = () => {
    setAppState(prev => ({ ...prev, hasSeenOnboarding: true }));
    navigate('/main');
  };

  // Toggle service commitment
  const toggleService = (serviceId: string) => {
    setAppState(prev => ({
      ...prev,
      committedServices: prev.committedServices.includes(serviceId)
        ? prev.committedServices.filter(id => id !== serviceId)
        : [...prev.committedServices, serviceId],
    }));
  };

  // Set selected campus
  const setCampus = (campus: string) => {
    setAppState(prev => ({ ...prev, selectedCampus: campus }));
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  return (
    <div className="h-full w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/onboarding"
            element={<OnboardingScreen onComplete={handleOnboardingComplete} />}
          />
          <Route
            path="/main"
            element={
              <MainScreen
                selectedCampus={appState.selectedCampus}
                setCampus={setCampus}
                committedServices={appState.committedServices}
                toggleService={toggleService}
              />
            }
          />
          <Route
            path="/my-plan"
            element={
              <MyPlanScreen
                committedServices={appState.committedServices}
                toggleService={toggleService}
              />
            }
          />
          <Route path="*" element={<MainScreen
            selectedCampus={appState.selectedCampus}
            setCampus={setCampus}
            committedServices={appState.committedServices}
            toggleService={toggleService}
          />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
