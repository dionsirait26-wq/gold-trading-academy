import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePositionRisk,
  calculateHypotheticalPnl,
  calculateSimulationStats,
  isLevelUnlocked,
  isLessonUnlocked,
  analyzeTopicMastery,
  computeRecommendedStartLevel,
  updateLearningStreak,
} from './calculations';
import type { QuizAttempt, SimulatedTrade } from '../types';

test('calculatePositionRisk BUY computes accurate XAUUSD sizing and R:R', () => {
  const res = calculatePositionRisk({
    accountBalance: 10000,
    riskPercent: 1,
    entryPrice: 2350,
    stopLoss: 2340,
    takeProfit: 2380,
    direction: 'BUY',
  });
  assert.equal(res.valid, true);
  assert.equal(res.riskAmountUsd, 100);
  assert.equal(res.stopDistanceUsd, 10);
  assert.equal(res.rewardDistanceUsd, 30);
  assert.equal(res.riskRewardRatio, 3);
  assert.equal(res.positionOunces, 10);
  assert.equal(res.standardLotEquivalent, 0.1);
  assert.equal(res.potentialProfitUsd, 300);
});

test('calculatePositionRisk SELL validates directional SL/TP constraints', () => {
  const bad = calculatePositionRisk({
    accountBalance: 10000,
    riskPercent: 1,
    entryPrice: 2350,
    stopLoss: 2340,
    takeProfit: 2320,
    direction: 'SELL',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.error?.includes('SELL'));

  const ok = calculatePositionRisk({
    accountBalance: 10000,
    riskPercent: 2,
    entryPrice: 2350,
    stopLoss: 2360,
    takeProfit: 2330,
    direction: 'SELL',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.riskAmountUsd, 200);
  assert.equal(ok.riskRewardRatio, 2);
  assert.equal(ok.potentialProfitUsd, 400);
});

test('calculateHypotheticalPnl computes profit and R-multiple accurately', () => {
  const buyWin = calculateHypotheticalPnl('BUY', 2350, 2375, 10, 2340);
  assert.equal(buyWin.pnlUsd, 250);
  assert.equal(buyWin.rMultiple, 2.5);

  const sellLoss = calculateHypotheticalPnl('SELL', 2350, 2355, 10, 2360);
  assert.equal(sellLoss.pnlUsd, -50);
  assert.equal(sellLoss.rMultiple, -0.5);
});

test('calculateSimulationStats tracks win rate, expectancy, and max drawdown', () => {
  const trades: SimulatedTrade[] = [
    {
      id: 't1',
      createdAt: '2026-12-01T10:00:00Z',
      closedAt: '2026-12-01T12:00:00Z',
      symbol: 'XAUUSD',
      direction: 'BUY',
      timeframe: 'H1',
      scenarioName: 'Test',
      entryPrice: 2300,
      stopLoss: 2290,
      takeProfit: 2320,
      exitPrice: 2320,
      riskPercent: 1,
      positionOunces: 10,
      status: 'CLOSED',
      resultPnlUsd: 200,
      rMultiple: 2,
      riskRewardPlanned: 2,
      hypothesis: 'H',
      marketCondition: 'Uptrend',
    },
    {
      id: 't2',
      createdAt: '2026-12-02T10:00:00Z',
      closedAt: '2026-12-02T12:00:00Z',
      symbol: 'XAUUSD',
      direction: 'SELL',
      timeframe: 'H1',
      scenarioName: 'Test',
      entryPrice: 2320,
      stopLoss: 2330,
      takeProfit: 2300,
      exitPrice: 2330,
      riskPercent: 1,
      positionOunces: 10,
      status: 'CLOSED',
      resultPnlUsd: -100,
      rMultiple: -1,
      riskRewardPlanned: 2,
      hypothesis: 'H',
      marketCondition: 'Range',
    },
  ];

  const stats = calculateSimulationStats(trades, 10000);
  assert.equal(stats.totalClosed, 2);
  assert.equal(stats.wins, 1);
  assert.equal(stats.losses, 1);
  assert.equal(stats.winRatePercent, 50);
  assert.equal(stats.totalPnlUsd, 100);
  assert.equal(stats.expectancyUsd, 50);
  assert.ok(stats.maxDrawdownPercent > 0.9 && stats.maxDrawdownPercent < 1.0);
  assert.equal(stats.equityCurve.length, 3);
});

test('progressive unlock gating locks higher levels and sequential lessons', () => {
  assert.equal(isLevelUnlocked(1, []), true);
  assert.equal(isLevelUnlocked(2, []), false);
  assert.equal(isLevelUnlocked(2, [1]), true);

  assert.equal(isLessonUnlocked(1, 1, ['l1-1', 'l1-2'], [], []), true);
  assert.equal(isLessonUnlocked(1, 2, ['l1-1', 'l1-2'], [], []), false);
  assert.equal(isLessonUnlocked(1, 2, ['l1-1', 'l1-2'], ['l1-1'], []), true);
});

test('analyzeTopicMastery identifies strong and weak topics accurately', () => {
  const attempts: QuizAttempt[] = [
    {
      id: 'q1',
      timestamp: '2026-12-01T00:00:00Z',
      kind: 'adaptive',
      scorePercent: 50,
      correctCount: 2,
      totalCount: 4,
      passed: false,
      topicBreakdown: {
        'Candlestick': { correct: 2, total: 2 },
        'Liquidity': { correct: 0, total: 2 },
      },
    },
  ];
  const { strongTopics, weakTopics } = analyzeTopicMastery(attempts);
  assert.equal(strongTopics[0].topic, 'Candlestick');
  assert.equal(weakTopics[0].topic, 'Liquidity');
});

test('diagnostic recommendation and streak logic behave deterministically', () => {
  assert.equal(computeRecommendedStartLevel(90), 4);
  assert.equal(computeRecommendedStartLevel(70), 2);
  assert.equal(computeRecommendedStartLevel(40), 1);

  assert.deepEqual(updateLearningStreak('2026-12-21', 3, '2026-12-22'), {
    streakDays: 4,
    lastActiveDate: '2026-12-22',
  });
  assert.deepEqual(updateLearningStreak('2026-12-19', 5, '2026-12-22'), {
    streakDays: 1,
    lastActiveDate: '2026-12-22',
  });
});
