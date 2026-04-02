import { parseISO, differenceInDays, addDays } from 'date-fns';

export interface Cycle {
  startDate: string;
  endDate: string;
  cycleLength?: number;
  periodLength: number;
}

export interface Prediction {
  nextPeriod: Date;
  ovulation: Date;
  fertileStart: Date;
  fertileEnd: Date;
}

export const calculateCycles = (periodDays: string[]): Cycle[] => {
  if (periodDays.length === 0) return [];
  
  const sortedDays = [...periodDays].sort();
  const periods: { startDate: string, endDate: string }[] = [];
  
  let currentPeriod = { startDate: sortedDays[0], endDate: sortedDays[0] };
  
  for (let i = 1; i < sortedDays.length; i++) {
    const day = sortedDays[i];
    const prevDay = sortedDays[i - 1];
    if (differenceInDays(parseISO(day), parseISO(prevDay)) <= 2) {
      currentPeriod.endDate = day;
    } else {
      periods.push(currentPeriod);
      currentPeriod = { startDate: day, endDate: day };
    }
  }
  periods.push(currentPeriod);
  
  const cycles = periods.map((p, i) => {
    let cycleLength = undefined;
    if (i < periods.length - 1) {
      cycleLength = differenceInDays(parseISO(periods[i+1].startDate), parseISO(p.startDate));
    }
    const periodLength = differenceInDays(parseISO(p.endDate), parseISO(p.startDate)) + 1;
    return { ...p, cycleLength, periodLength };
  });
  
  return cycles.reverse(); // most recent first
};

export const getAverages = (cycles: Cycle[], defaultCycleLength: number = 28) => {
  const completedCycles = cycles.filter(c => c.cycleLength);
  const avgCycle = completedCycles.length > 0 
    ? Math.round(completedCycles.reduce((acc, c) => acc + c.cycleLength!, 0) / completedCycles.length)
    : defaultCycleLength;
    
  const avgPeriod = cycles.length > 0
    ? Math.round(cycles.reduce((acc, c) => acc + c.periodLength, 0) / cycles.length)
    : 5;
    
  return { avgCycle, avgPeriod, cycleCount: completedCycles.length };
};

export const generatePredictions = (lastStartDate: string | null, avgCycle: number, count: number = 3): Prediction[] => {
  if (!lastStartDate) return [];
  
  const predictions: Prediction[] = [];
  let currentStart = parseISO(lastStartDate);
  
  for (let i = 0; i < count; i++) {
    const nextPeriod = addDays(currentStart, avgCycle);
    const ovulation = addDays(nextPeriod, -14);
    const fertileStart = addDays(ovulation, -4);
    const fertileEnd = addDays(ovulation, 1);
    
    predictions.push({
      nextPeriod,
      ovulation,
      fertileStart,
      fertileEnd
    });
    
    currentStart = nextPeriod;
  }
  
  return predictions;
};
