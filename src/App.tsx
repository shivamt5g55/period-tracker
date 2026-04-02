import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Home, Calendar as CalendarIcon, History as HistoryIcon, Settings as SettingsIcon, Sun, Moon, Heart } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import CalendarView from './pages/CalendarView';
import History from './pages/History';
import Settings from './pages/Settings';
import YashikaChat from './components/YashikaChat';
import { cn } from './lib/utils';

function AppContent() {
  const [isDark, setIsDark] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-rose-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans selection:bg-rose-200 dark:selection:bg-rose-900/50 transition-colors duration-300">
      <div className="max-w-md mx-auto relative min-h-screen flex flex-col">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 sm:p-6">
          <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400">
            <Heart className="w-6 h-6 fill-current" />
            <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Aura</span>
          </div>
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-full bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 shadow-sm backdrop-blur-sm transition-all"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 px-4 sm:px-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/calendar" element={<CalendarView />} />
            <Route path="/history" element={<History />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>

        {/* Chatbot */}
        <YashikaChat />

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe">
          <div className="max-w-md mx-auto flex items-center justify-around p-2">
            <NavLink 
              to="/" 
              className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl min-w-[4rem] transition-colors",
                isActive ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <Home className="w-6 h-6" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Home</span>
            </NavLink>
            <NavLink 
              to="/calendar" 
              className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl min-w-[4rem] transition-colors",
                isActive ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <CalendarIcon className="w-6 h-6" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Calendar</span>
            </NavLink>
            <NavLink 
              to="/history" 
              className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl min-w-[4rem] transition-colors",
                isActive ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <HistoryIcon className="w-6 h-6" />
              <span className="text-[10px] font-medium uppercase tracking-wider">History</span>
            </NavLink>
            <NavLink 
              to="/settings" 
              className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 p-2 rounded-xl min-w-[4rem] transition-colors",
                isActive ? "text-rose-500 dark:text-rose-400" : "text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
              )}
            >
              <SettingsIcon className="w-6 h-6" />
              <span className="text-[10px] font-medium uppercase tracking-wider">Settings</span>
            </NavLink>
          </div>
        </nav>
        
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
