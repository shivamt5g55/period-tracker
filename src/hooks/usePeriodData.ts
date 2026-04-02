import { useState, useEffect, useMemo } from 'react';
import { calculateCycles, getAverages, generatePredictions } from '../lib/periodUtils';
import { addDays, format, parseISO } from 'date-fns';

export function usePeriodData() {
  const [periodDays, setPeriodDays] = useState<string[]>(() => {
    const saved = localStorage.getItem('periodDays');
    return saved ? JSON.parse(saved) : [];
  });

  const [defaultPeriodLength, setDefaultPeriodLength] = useState<number>(() => {
    const saved = localStorage.getItem('defaultPeriodLength');
    return saved ? parseInt(saved, 10) : 5;
  });

  const [defaultCycleLength, setDefaultCycleLength] = useState<number>(() => {
    const saved = localStorage.getItem('defaultCycleLength');
    return saved ? parseInt(saved, 10) : 28;
  });

  useEffect(() => {
    localStorage.setItem('periodDays', JSON.stringify(periodDays));
  }, [periodDays]);

  useEffect(() => {
    localStorage.setItem('defaultPeriodLength', defaultPeriodLength.toString());
  }, [defaultPeriodLength]);

  useEffect(() => {
    localStorage.setItem('defaultCycleLength', defaultCycleLength.toString());
  }, [defaultCycleLength]);

  const togglePeriodDay = (dateStr: string) => {
    setPeriodDays(prev => {
      if (prev.includes(dateStr)) {
        return prev.filter(d => d !== dateStr);
      } else {
        return [...prev, dateStr];
      }
    });
  };

  const addPeriodDate = (dateStr: string) => {
    setPeriodDays(prev => {
      if (!prev.includes(dateStr)) {
        return [...prev, dateStr];
      }
      return prev;
    });
  };

  const addPeriodStartDate = (dateStr: string) => {
    const newDays: string[] = [];
    for(let i = 0; i < defaultPeriodLength; i++) {
        newDays.push(format(addDays(parseISO(dateStr), i), 'yyyy-MM-dd'));
    }
    setPeriodDays(prev => Array.from(new Set([...prev, ...newDays])));
  };

  const clearAllData = () => {
    setPeriodDays([]);
  };

  const cycles = useMemo(() => calculateCycles(periodDays), [periodDays]);
  const { avgCycle, avgPeriod, cycleCount } = useMemo(() => getAverages(cycles, defaultCycleLength), [cycles, defaultCycleLength]);
  
  const lastStartDate = cycles.length > 0 ? cycles[0].startDate : null;
  const predictions = useMemo(() => generatePredictions(lastStartDate, avgCycle, 6), [lastStartDate, avgCycle]);

  return { 
    periodDays, 
    togglePeriodDay, 
    addPeriodDate, 
    addPeriodStartDate,
    clearAllData,
    cycles, 
    avgCycle, 
    avgPeriod, 
    cycleCount,
    lastStartDate,
    predictions,
    defaultPeriodLength,
    setDefaultPeriodLength,
    defaultCycleLength,
    setDefaultCycleLength
  };
}
