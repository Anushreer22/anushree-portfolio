import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { useWindowManager } from './hooks/useWindowManager';
import { useReducedMotionPref } from './hooks/useReducedMotionPref';
import StartupTerminal from './components/terminal/StartupTerminal';
import TopBar from './components/navigation/TopBar';
import DesktopWorkspace from './components/desktop/DesktopWorkspace';
import RecruiterView from './components/recruiter/RecruiterView';
import ProjectCaseStudyPage from './pages/ProjectCaseStudyPage';
import EngineeringGraphPage from './pages/EngineeringGraphPage';
import OpenSourcePage from './pages/OpenSourcePage';
import GitHubIntelligencePage from './pages/GitHubIntelligencePage';
import AssistantPage from './pages/AssistantPage';

const BOOT_SESSION_KEY = 'anushree_os_booted';

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();

  const [hasBooted, setHasBooted] = useState(() => {
    if (typeof window === 'undefined') return true;
    // Skip boot overlay if visiting a direct deep link (/recruiter or /projects/:slug)
    if (window.location.pathname !== '/') return true;
    return window.sessionStorage.getItem(BOOT_SESSION_KEY) === 'true';
  });

  const [reducedMotion, setReducedMotion] = useReducedMotionPref();
  const windowManager = useWindowManager();

  const currentMode = location.pathname.startsWith('/recruiter') ? 'recruiter' : 'explorer';

  const handleModeChange = (nextMode) => {
    if (nextMode === 'recruiter') {
      navigate('/recruiter');
    } else {
      navigate('/');
    }
  };

  const handleCompleteBoot = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(BOOT_SESSION_KEY, 'true');
    }
    setHasBooted(true);
  };

  const handleReplayBoot = () => {
    navigate('/');
    setHasBooted(false);
  };

  const handleOpenResume = () => {
    if (currentMode === 'recruiter') {
      const el = document.getElementById('recruiter-resume');
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        window.open('/Anushree_Resume.pdf', '_blank', 'noopener,noreferrer');
      }
    } else {
      if (location.pathname !== '/') navigate('/');
      windowManager.openApp('resume');
    }
  };

  const handleOpenContact = () => {
    if (currentMode === 'recruiter') {
      const el = document.getElementById('recruiter-contact');
      if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    } else {
      if (location.pathname !== '/') navigate('/');
      windowManager.openApp('contact');
    }
  };

  return (
    <div className="min-h-screen bg-[#090D12] text-[#F2F5F4] selection:bg-[#16A078]/35">
      <AnimatePresence>
        {!hasBooted && (
          <StartupTerminal
            onComplete={handleCompleteBoot}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>

      <TopBar
        mode={currentMode}
        onModeChange={handleModeChange}
        activeAppId={windowManager.activeAppId}
        onOpenResume={handleOpenResume}
        onOpenContact={handleOpenContact}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={setReducedMotion}
        onReplayBoot={handleReplayBoot}
      />

      <Routes>
        <Route
          path="/"
          element={
            <DesktopWorkspace
              windowManager={windowManager}
              reducedMotion={reducedMotion}
              onSwitchToRecruiter={() => handleModeChange('recruiter')}
            />
          }
        />
        <Route
          path="/recruiter"
          element={<RecruiterView reducedMotion={reducedMotion} />}
        />
        <Route
          path="/projects/:slug"
          element={<ProjectCaseStudyPage reducedMotion={reducedMotion} />}
        />
        <Route
          path="/engineering-graph"
          element={<EngineeringGraphPage reducedMotion={reducedMotion} />}
        />
        <Route
          path="/opensource"
          element={<OpenSourcePage />}
        />
        <Route
          path="/opensource/github"
          element={<GitHubIntelligencePage />}
        />
        <Route
          path="/assistant"
          element={<AssistantPage reducedMotion={reducedMotion} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
