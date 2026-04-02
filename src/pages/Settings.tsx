import React from 'react';
import { Settings as SettingsIcon, Droplet, Trash2, Info, Activity } from 'lucide-react';
import { usePeriodData } from '../hooks/usePeriodData';

export default function Settings() {
  const { 
    defaultPeriodLength, 
    setDefaultPeriodLength, 
    defaultCycleLength,
    setDefaultCycleLength,
    clearAllData 
  } = usePeriodData();

  const handleClear = () => {
    if (window.confirm('Are you sure you want to delete all your period data? This cannot be undone.')) {
      clearAllData();
    }
  };

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your app preferences.</p>
      </header>

      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
            <Droplet className="w-4 h-4 text-rose-400" />
            Period Preferences
          </h3>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Default Period Length
              </label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                This is used when you quick-add a period start date.
              </p>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={defaultPeriodLength}
                  onChange={(e) => setDefaultPeriodLength(parseInt(e.target.value) || 5)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/50 focus:border-rose-400 dark:focus:border-rose-500 transition-all outline-none text-slate-700 dark:text-slate-200"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm pointer-events-none">days</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-2">
                <Activity className="w-4 h-4 text-rose-400" />
                Default Cycle Length
              </label>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                Used for predictions before you have logged enough cycles to calculate an average.
              </p>
              <div className="relative">
                <input
                  type="number"
                  min="15"
                  max="60"
                  value={defaultCycleLength}
                  onChange={(e) => setDefaultCycleLength(parseInt(e.target.value) || 28)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/50 focus:border-rose-400 dark:focus:border-rose-500 transition-all outline-none text-slate-700 dark:text-slate-200"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm pointer-events-none">days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-slate-400" />
            Data & Privacy
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            All your data is stored locally on your device. We do not send your period data to any servers.
          </p>
          <button
            onClick={handleClear}
            className="w-full py-3 px-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
          >
            <Trash2 className="w-4 h-4" />
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
}
