import React, { useRef, useState } from 'react';
import { format, differenceInDays, parseISO } from 'date-fns';
import { Calendar, Droplet, Download, Activity, Clock, Heart, Plus } from 'lucide-react';
import html2canvas from 'html2canvas';
import { usePeriodData } from '../hooks/usePeriodData';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { avgCycle, lastStartDate, predictions, cycleCount, addPeriodStartDate } = usePeriodData();
  const resultsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [quickAddDate, setQuickAddDate] = useState('');

  const downloadScreenshot = async () => {
    if (!resultsRef.current) return;
    
    try {
      const isDark = document.documentElement.classList.contains('dark');
      const canvas = await html2canvas(resultsRef.current, {
        scale: 2,
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        logging: false,
      });
      
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `period-report-${format(new Date(), 'yyyy-MM-dd')}.png`;
      link.click();
    } catch (error) {
      console.error('Failed to take screenshot', error);
    }
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickAddDate) {
      addPeriodStartDate(quickAddDate);
      setQuickAddDate('');
    }
  };

  const currentPrediction = predictions[0];
  const daysSince = lastStartDate ? differenceInDays(new Date(), parseISO(lastStartDate)) : 0;

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {cycleCount > 0 ? `Prediction based on your last ${cycleCount} cycle${cycleCount > 1 ? 's' : ''} (average cycle length: ${avgCycle} days).` : 'Add your period dates to get predictions.'}
          </p>
        </div>
        <button 
          onClick={() => navigate('/calendar')}
          className="p-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-full hover:bg-rose-200 dark:hover:bg-rose-800/40 transition-colors"
        >
          <Calendar className="w-5 h-5" />
        </button>
      </header>

      {/* Quick Add Form */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 mb-6">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Quick Add Past Period</h3>
        <form onSubmit={handleQuickAdd} className="flex gap-2">
          <input 
            type="date" 
            required
            value={quickAddDate}
            onChange={(e) => setQuickAddDate(e.target.value)}
            className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-rose-200 dark:focus:ring-rose-900/50 focus:border-rose-400 dark:focus:border-rose-500 transition-all outline-none text-slate-700 dark:text-slate-200 text-sm"
          />
          <button 
            type="submit"
            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white font-medium rounded-xl shadow-sm shadow-rose-200 dark:shadow-none transition-colors text-sm whitespace-nowrap flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </form>
      </div>

      <div ref={resultsRef} className="space-y-6">
        {/* Main Prediction Cards */}
        {currentPrediction ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-rose-100 dark:border-slate-800 p-6 relative overflow-hidden transition-colors duration-300">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-rose-50 dark:bg-rose-900/10 rounded-full opacity-50 pointer-events-none"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-full text-sm font-medium mb-6">
                  <Clock className="w-4 h-4" />
                  {daysSince === 0 ? "Started today" : 
                   daysSince === 1 ? "1 day since last period" : 
                   `${daysSince} days since last period`}
                </div>
                
                <h2 className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Next Period</h2>
                <div className="text-4xl font-bold text-slate-900 dark:text-white mb-1">
                  {format(currentPrediction.nextPeriod, 'MMM d, yyyy')}
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  {format(currentPrediction.nextPeriod, 'EEEE')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-50 dark:bg-purple-950/30 rounded-2xl p-4 border border-purple-100 dark:border-purple-900/50">
                  <h3 className="text-xs font-semibold text-purple-400 dark:text-purple-500 uppercase tracking-wider mb-1">Ovulation</h3>
                  <div className="text-lg font-bold text-slate-800 dark:text-slate-200">
                    {format(currentPrediction.ovulation, 'MMM d')}
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/30 rounded-2xl p-4 border border-green-100 dark:border-green-900/50">
                  <h3 className="text-xs font-semibold text-green-500 dark:text-green-600 uppercase tracking-wider mb-1">Fertile Window</h3>
                  <div className="text-lg font-bold text-slate-800 dark:text-slate-200 leading-tight">
                    {format(currentPrediction.fertileStart, 'MMM d')} - {format(currentPrediction.fertileEnd, 'MMM d')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-rose-100 dark:border-slate-800 p-8 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-rose-50 dark:bg-rose-900/20 rounded-full mb-4 text-rose-400">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">No data yet</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">Add your past period dates to see predictions.</p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-wider">Avg Cycle</span>
            </div>
            <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              {avgCycle} <span className="text-sm font-normal text-slate-400">days</span>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
              <Droplet className="w-4 h-4" />
              <span className="text-xs font-medium uppercase tracking-wider">Last Period</span>
            </div>
            <div className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-1">
              {lastStartDate ? format(parseISO(lastStartDate), 'MMM d, yyyy') : '--'}
            </div>
          </div>
        </div>

        {/* Future Predictions */}
        {predictions.length > 1 && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              Next 3 Periods
            </h3>
            <div className="space-y-3">
              {predictions.slice(1, 4).map((pred, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {format(pred.nextPeriod, 'MMMM yyyy')}
                  </span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {format(pred.nextPeriod, 'MMM d')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {currentPrediction && (
        <button
          onClick={downloadScreenshot}
          className="w-full mt-6 py-3.5 px-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300 font-medium rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download Report
        </button>
      )}
    </div>
  );
}
