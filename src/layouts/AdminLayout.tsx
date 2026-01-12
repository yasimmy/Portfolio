import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('admin-sidebar-collapsed');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('admin-sidebar-collapsed', String(isCollapsed));
  }, [isCollapsed]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: '📊' },
    { path: '/admin/settings', label: 'Settings', icon: '⚙️' },
    { path: '/admin/hero', label: 'Hero', icon: '🎯' },
    { path: '/admin/projects', label: 'Projects', icon: '💼' },
    { path: '/admin/skills', label: 'Skills', icon: '🎯' },
    { path: '/admin/experience', label: 'Experience', icon: '📈' },
    { path: '/admin/pages', label: 'Pages', icon: '📄' },
    { path: '/admin/changelog', label: 'Changelog', icon: '📝' },
    { path: '/admin/analytics', label: 'Analytics', icon: '📈' },
    { path: '/admin/appearance', label: 'Appearance', icon: '🎨' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex relative">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: isCollapsed ? 80 : 256,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="glass-sidebar relative overflow-hidden flex-shrink-0 flex flex-col"
        style={{ padding: '24px' }}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors z-10"
          title={isCollapsed ? 'Развернуть' : 'Свернуть'}
        >
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            animate={{ rotate: isCollapsed ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <path
              d={isCollapsed ? "M10 12L6 8L10 4" : "M6 12L10 8L6 4"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </button>

        {/* Header */}
        <div className="mb-8 relative" style={{ minHeight: '32px', height: '32px' }}>
          <AnimatePresence mode="wait">
            {!isCollapsed ? (
              <motion.h1
                key="title-full"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="text-2xl font-bold pr-8 absolute inset-0"
              >
                Admin Panel
              </motion.h1>
            ) : (
              <motion.div
                key="title-collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-2xl font-bold text-center absolute inset-0 flex items-center justify-center"
              >
                A
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-accent/20 text-accent border border-accent/30'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <span className="text-lg flex-shrink-0 w-6 text-center">{item.icon}</span>
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 border border-white/10 shadow-xl">
                    {item.label}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="mt-8 flex-shrink-0">
          <AnimatePresence mode="wait">
            {!isCollapsed ? (
              <motion.button
                key="logout-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                onClick={handleLogout}
                className="w-full px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors flex items-center justify-center gap-2"
              >
                <span>🚪</span>
                <span>Logout</span>
              </motion.button>
            ) : (
              <motion.button
                key="logout-collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={handleLogout}
                className="w-full px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors flex items-center justify-center"
                title="Logout"
              >
                <span>🚪</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
