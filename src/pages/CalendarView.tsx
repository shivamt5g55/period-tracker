import React, { useState } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  parseISO,
  isWithinInterval
} from 'date-fns';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { usePeriodData } from '../hooks/usePeriodData';
import { cn } from '../lib/utils';

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { periodDays, togglePeriodDay, predictions } = usePeriodData();

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center mb-6">
        <button onClick={prevMonth} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <button onClick={nextMonth} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider py-2">
          {format(addDays(startDate, i), 'EEEE').substring(0, 1)}
        </div>
      );
    }
    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        const dateStr = format(cloneDay, 'yyyy-MM-dd');
        
        const isPeriodDay = periodDays.includes(dateStr);
        
        // Check predictions
        let isPredictedPeriod = false;
        let isPredictedOvulation = false;
        let isPredictedFertile = false;
        
        predictions.forEach(p => {
          if (isSameDay(cloneDay, p.nextPeriod)) isPredictedPeriod = true;
          if (isSameDay(cloneDay, p.ovulation)) isPredictedOvulation = true;
          if (isWithinInterval(cloneDay, { start: p.fertileStart, end: p.fertileEnd })) isPredictedFertile = true;
        });

        days.push(
          <div
            key={day.toString()}
            onClick={() => togglePeriodDay(dateStr)}
            className={cn(
              "relative flex items-center justify-center h-12 w-full cursor-pointer transition-all",
              !isSameMonth(day, monthStart) ? "text-slate-300 dark:text-slate-600" : "text-slate-700 dark:text-slate-300",
              isPeriodDay && "bg-rose-500 text-white font-bold rounded-xl shadow-sm shadow-rose-200 dark:shadow-none z-10",
              !isPeriodDay && isPredictedPeriod && "bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 font-semibold rounded-xl border border-rose-200 dark:border-rose-800",
              !isPeriodDay && !isPredictedPeriod && isPredictedOvulation && "bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 font-semibold rounded-xl",
              !isPeriodDay && !isPredictedPeriod && !isPredictedOvulation && isPredictedFertile && "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl",
              !isPeriodDay && !isPredictedPeriod && !isPredictedFertile && "hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            )}
          >
            <span>{formattedDate}</span>
            {isPredictedOvulation && !isPeriodDay && (
              <div className="absolute bottom-1 w-1 h-1 rounded-full bg-purple-500"></div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-1 mb-1" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };

  return (
    <div className="pb-24 animate-in fade-in duration-500">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Calendar</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Tap any date to log your period.</p>
      </header>

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 p-4 sm:p-6 mb-6">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
          <Info className="w-4 h-4 text-slate-400" />
          Legend
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-rose-500"></div>
            <span className="text-slate-600 dark:text-slate-400">Period Logged</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-rose-100 dark:bg-rose-900/40 border border-rose-200 dark:border-rose-800"></div>
            <span className="text-slate-600 dark:text-slate-400">Predicted Period</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-green-50 dark:bg-green-900/20"></div>
            <span className="text-slate-600 dark:text-slate-400">Fertile Window</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-md bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-purple-500"></div>
            </div>
            <span className="text-slate-600 dark:text-slate-400">Ovulation</span>
          </div>
        </div>
      </div>
    </div>
  );
}
