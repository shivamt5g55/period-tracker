import React from 'react';
import { format, parseISO } from 'date-fns';
import { History as HistoryIcon, Calendar, Activity } from 'lucide-react';
import { usePeriodData } from '../hooks/usePeriodData';

export default function History() {
  const { cycles, avgCycle, avgPeriod, cycleCount } = usePeriodData();

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">History</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Your past cycles and statistics.</p>
      </header>

      <div className="grid grid-cols-2 gap-4 mb-6">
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
            <Calendar className="w-4 h-4" />
            <span className="text-xs font-medium uppercase tracking-wider">Avg Period</span>
          </div>
          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            {avgPeriod} <span className="text-sm font-normal text-slate-400">days</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <HistoryIcon className="w-4 h-4 text-slate-400" />
          Past Cycles ({cycleCount})
        </h3>
        
        {cycles.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm">
            No history available yet.
          </div>
        ) : (
          <div className="space-y-4">
            {cycles.map((cycle, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                <div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {format(parseISO(cycle.startDate), 'MMM d, yyyy')}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {cycle.periodLength} days bleeding
                  </div>
                </div>
                <div className="text-right">
                  {cycle.cycleLength ? (
                    <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {cycle.cycleLength} days
                    </div>
                  ) : (
                    <div className="text-xs font-medium text-rose-500 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 px-2 py-1 rounded-full">
                      Current
                    </div>
                  )}
                  {cycle.cycleLength && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Cycle length
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
