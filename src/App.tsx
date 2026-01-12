import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/public/Home';
import { Projects } from './pages/public/Projects';
import { ProjectDetail } from './pages/public/ProjectDetail';
import { Changelog } from './pages/public/Changelog';
import { PageView } from './pages/public/PageView';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminSettings } from './pages/admin/AdminSettings';
import { AdminHero } from './pages/admin/AdminHero';
import { AdminProjects } from './pages/admin/AdminProjects';
import { AdminSkills } from './pages/admin/AdminSkills';
import { AdminExperience } from './pages/admin/AdminExperience';
import { AdminPages } from './pages/admin/AdminPages';
import { AdminChangelog } from './pages/admin/AdminChangelog';
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminAppearance } from './pages/admin/AdminAppearance';
import { useAuth } from './hooks/useAuth';
import { useSSE } from './hooks/useSSE';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}

function App() {
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    fetch('/api/public/settings')
      .then((res) => res.json())
      .then((data) => {
        setSettings(data);
        if (data.accentColor) {
          document.documentElement.style.setProperty('--accent-color', data.accentColor);
        }
      })
      .catch(console.error);
  }, []);

  // Listen for SSE updates
  useSSE('/sse/public', (event) => {
    if (event.type === 'site.updated') {
      setSettings(event.data);
      if (event.data.accentColor) {
        document.documentElement.style.setProperty('--accent-color', event.data.accentColor);
      }
    }
  });

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout settings={settings} />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="changelog" element={<Changelog />} />
          <Route path="p/:slug" element={<PageView />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route path="hero" element={<AdminHero />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="skills" element={<AdminSkills />} />
          <Route path="experience" element={<AdminExperience />} />
          <Route path="pages" element={<AdminPages />} />
          <Route path="changelog" element={<AdminChangelog />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="appearance" element={<AdminAppearance />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

