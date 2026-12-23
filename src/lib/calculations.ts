import type { AcademyState, QuizAttempt, SimulatedTrade } from '../types';

export interface RiskCalculationInput {
  accountBalance: number;
  riskPercent: number;
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  direction: 'BUY' | 'SELL';
}

export interface RiskCalculationResult {
  valid: boolean;
  error?: string;
  riskAmountUsd: number;
  stopDistanceUsd: number;
  rewardDistanceUsd: number;
  riskRewardRatio: number;
  positionOunces: number;
  standardLotEquivalent: number;
  potentialProfitUsd: number;
}

/**
 * Pure educational XAUUSD position sizing & R:R calculator.
 * For XAUUSD, 1 standard lot = 100 troy ounces ($1 move = $100 per 1.00 lot).
 * Values are strictly hypothetical for paper trading education.
 */
export function calculatePositionRisk(input: RiskCalculationInput): RiskCalculationResult {
  const { accountBalance, riskPercent, entryPrice, stopLoss, takeProfit, direction } = input;

  if (!Number.isFinite(accountBalance) || accountBalance <= 0) {
    return invalidResult('Saldo virtual harus lebih dari $0.');
  }
  if (!Number.isFinite(riskPercent) || riskPercent <= 0 || riskPercent > 10) {
    return invalidResult('Persentase risiko edukasi harus antara 0,1% hingga 10%.');
  }
  if (!Number.isFinite(entryPrice) || !Number.isFinite(stopLoss) || !Number.isFinite(takeProfit)) {
    return invalidResult('Harga entry, stop loss, dan take profit harus berupa angka valid.');
  }
  if (entryPrice <= 0 || stopLoss <= 0 || takeProfit <= 0) {
    return invalidResult('Semua level harga XAUUSD harus lebih dari 0.');
  }

  if (direction === 'BUY') {
    if (stopLoss >= entryPrice) {
      return invalidResult('Untuk posisi BUY, Stop Loss harus lebih rendah dari harga Entry.');
    }
    if (takeProfit <= entryPrice) {
      return invalidResult('Untuk posisi BUY, Take Profit harus lebih tinggi dari harga Entry.');
    }
  } else {
    if (stopLoss <= entryPrice) {
      return invalidResult('Untuk posisi SELL, Stop Loss harus lebih tinggi dari harga Entry.');
    }
    if (takeProfit >= entryPrice) {
      return invalidResult('Untuk posisi SELL, Take Profit harus lebih rendah dari harga Entry.');
    }
  }

  const stopDistanceUsd = Math.abs(entryPrice - stopLoss);
  const rewardDistanceUsd = Math.abs(takeProfit - entryPrice);
  const riskAmountUsd = (accountBalance * riskPercent) / 100;
  const positionOunces = riskAmountUsd / stopDistanceUsd;
  const standardLotEquivalent = positionOunces / 100;
  const riskRewardRatio = rewardDistanceUsd / stopDistanceUsd;
  const potentialProfitUsd = riskAmountUsd * riskRewardRatio;

  return {
    valid: true,
    riskAmountUsd: round2(riskAmountUsd),
    stopDistanceUsd: round2(stopDistanceUsd),
    rewardDistanceUsd: round2(rewardDistanceUsd),
    riskRewardRatio: round2(riskRewardRatio),
    positionOunces: round2(positionOunces),
    standardLotEquivalent: Math.round(standardLotEquivalent * 1000) / 1000,
    potentialProfitUsd: round2(potentialProfitUsd),
  };
}

function invalidResult(error: string): RiskCalculationResult {
  return {
    valid: false,
    error,
    riskAmountUsd: 0,
    stopDistanceUsd: 0,
    rewardDistanceUsd: 0,
    riskRewardRatio: 0,
    positionOunces: 0,
    standardLotEquivalent: 0,
    potentialProfitUsd: 0,
  };
}

export function calculateHypotheticalPnl(
  direction: 'BUY' | 'SELL',
  entryPrice: number,
  exitPrice: number,
  positionOunces: number,
  stopLoss: number
): { pnlUsd: number; rMultiple: number } {
  const diff = direction === 'BUY' ? exitPrice - entryPrice : entryPrice - exitPrice;
  const pnlUsd = diff * positionOunces;
  const stopDist = Math.abs(entryPrice - stopLoss);
  const rMultiple = stopDist > 0 ? diff / stopDist : 0;
  return {
    pnlUsd: round2(pnlUsd),
    rMultiple: round2(rMultiple),
  };
}

export interface SimulationStats {
  totalClosed: number;
  wins: number;
  losses: number;
  breakeven: number;
  winRatePercent: number;
  totalPnlUsd: number;
  avgWinUsd: number;
  avgLossUsd: number;
  expectancyUsd: number;
  maxDrawdownPercent: number;
  avgRMultiple: number;
  equityCurve: { label: string; balance: number }[];
}

export function calculateSimulationStats(trades: SimulatedTrade[], startingBalance: number): SimulationStats {
  const closed = trades
    .filter((t) => t.status === 'CLOSED' && typeof t.resultPnlUsd === 'number')
    .sort((a, b) => (a.closedAt ?? a.createdAt).localeCompare(b.closedAt ?? b.createdAt));

  let runningBalance = startingBalance;
  let peakBalance = startingBalance;
  let maxDrawdownPercent = 0;
  const equityCurve: { label: string; balance: number }[] = [
    { label: 'Awal', balance: round2(startingBalance) },
  ];

  let wins = 0;
  let losses = 0;
  let breakeven = 0;
  let sumWins = 0;
  let sumLosses = 0;
  let sumR = 0;
  let totalPnlUsd = 0;

  closed.forEach((t, idx) => {
    const pnl = t.resultPnlUsd ?? 0;
    totalPnlUsd += pnl;
    runningBalance += pnl;
    if (runningBalance > peakBalance) {
      peakBalance = runningBalance;
    }
    const dd = peakBalance > 0 ? ((peakBalance - runningBalance) / peakBalance) * 100 : 0;
    if (dd > maxDrawdownPercent) {
      maxDrawdownPercent = dd;
    }
    if (pnl > 0.01) {
      wins++;
      sumWins += pnl;
    } else if (pnl < -0.01) {
      losses++;
      sumLosses += Math.abs(pnl);
    } else {
      breakeven++;
    }
    sumR += t.rMultiple ?? 0;
    equityCurve.push({ label: `T${idx + 1}`, balance: round2(runningBalance) });
  });

  const totalClosed = closed.length;
  const winRate = totalClosed > 0 ? wins / totalClosed : 0;
  const lossRate = totalClosed > 0 ? losses / totalClosed : 0;
  const avgWinUsd = wins > 0 ? sumWins / wins : 0;
  const avgLossUsd = losses > 0 ? sumLosses / losses : 0;
  const expectancyUsd = winRate * avgWinUsd - lossRate * avgLossUsd;
  const avgRMultiple = totalClosed > 0 ? sumR / totalClosed : 0;

  return {
    totalClosed,
    wins,
    losses,
    breakeven,
    winRatePercent: round2(winRate * 100),
    totalPnlUsd: round2(totalPnlUsd),
    avgWinUsd: round2(avgWinUsd),
    avgLossUsd: round2(avgLossUsd),
    expectancyUsd: round2(expectancyUsd),
    maxDrawdownPercent: round2(maxDrawdownPercent),
    avgRMultiple: round2(avgRMultiple),
    equityCurve,
  };
}

export function isLevelUnlocked(levelId: number, passedLevelIds: number[]): boolean {
  if (levelId <= 1) return true;
  return passedLevelIds.includes(levelId - 1);
}

export function isLessonUnlocked(
  lessonLevelId: number,
  lessonOrder: number,
  levelLessonIdsOrdered: string[],
  completedLessonIds: string[],
  passedLevelIds: number[]
): boolean {
  if (!isLevelUnlocked(lessonLevelId, passedLevelIds)) {
    return false;
  }
  if (lessonOrder <= 1) return true;
  const prevLessonId = levelLessonIdsOrdered[lessonOrder - 2];
  return prevLessonId ? completedLessonIds.includes(prevLessonId) : true;
}

export interface TopicMastery {
  topic: string;
  correct: number;
  total: number;
  accuracyPercent: number;
  status: 'kuat' | 'sedang' | 'lemah';
}

export function analyzeTopicMastery(attempts: QuizAttempt[]): {
  strongTopics: TopicMastery[];
  weakTopics: TopicMastery[];
  allTopics: TopicMastery[];
} {
  const agg = new Map<string, { correct: number; total: number }>();
  for (const attempt of attempts) {
    for (const [topic, stat] of Object.entries(attempt.topicBreakdown)) {
      const prev = agg.get(topic) ?? { correct: 0, total: 0 };
      agg.set(topic, {
        correct: prev.correct + stat.correct,
        total: prev.total + stat.total,
      });
    }
  }

  const allTopics: TopicMastery[] = Array.from(agg.entries())
    .map(([topic, stat]) => {
      const accuracyPercent = stat.total > 0 ? round2((stat.correct / stat.total) * 100) : 0;
      const status: TopicMastery['status'] =
        accuracyPercent >= 80 ? 'kuat' : accuracyPercent >= 60 ? 'sedang' : 'lemah';
      return { topic, correct: stat.correct, total: stat.total, accuracyPercent, status };
    })
    .sort((a, b) => a.accuracyPercent - b.accuracyPercent);

  const weakTopics = allTopics.filter((t) => t.accuracyPercent < 70);
  const strongTopics = allTopics
    .filter((t) => t.accuracyPercent >= 80)
    .sort((a, b) => b.accuracyPercent - a.accuracyPercent);

  return { strongTopics, weakTopics, allTopics };
}

export function computeRecommendedStartLevel(scorePercent: number): number {
  if (scorePercent >= 85) return 4;
  if (scorePercent >= 65) return 2;
  return 1;
}

export function updateLearningStreak(
  lastActiveIso: string,
  currentStreak: number,
  todayIso: string
): { streakDays: number; lastActiveDate: string } {
  const lastDay = lastActiveIso.slice(0, 10);
  const todayDay = todayIso.slice(0, 10);
  if (lastDay === todayDay) {
    return { streakDays: Math.max(1, currentStreak), lastActiveDate: todayDay };
  }
  const dLast = Date.parse(`${lastDay}T00:00:00Z`);
  const dToday = Date.parse(`${todayDay}T00:00:00Z`);
  const diffDays = Math.round((dToday - dLast) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { streakDays: currentStreak + 1, lastActiveDate: todayDay };
  }
  return { streakDays: 1, lastActiveDate: todayDay };
}

export function calculateOverallProgress(state: AcademyState, totalLessonsCount: number): number {
  const lessonWeight = 0.6;
  const quizWeight = 0.25;
  const practiceWeight = 0.15;

  const lessonRatio = totalLessonsCount > 0 ? Math.min(1, state.completedLessonIds.length / totalLessonsCount) : 0;
  const levelQuizRatio = Math.min(1, state.passedLevelIds.length / 7);
  const practiceRatio = Math.min(
    1,
    (state.trades.filter((t) => t.status === 'CLOSED').length +
      state.journalEntries.length +
      state.completedChartExercises.length) /
      8
  );

  return Math.round((lessonRatio * lessonWeight + levelQuizRatio * quizWeight + practiceRatio * practiceWeight) * 100);
}

export function formatUsd(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return `${sign}$${Math.abs(amount).toLocaleString('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatPrice(price: number): string {
  return price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
