import { SavingsGoal, Transaction } from '../types/finance';
import { addDaysToDateString, getTodayDateString } from './dateHelpers';

export function buildSampleDataset(): {
  transactions: Transaction[];
  goal: SavingsGoal;
} {
  const today = getTodayDateString();
  const now = Date.now();

  const transactions: Transaction[] = [
    {
      id: 'sample_tx_1',
      date: addDaysToDateString(today, -12),
      type: 'income',
      category: 'Allowance',
      amount: 2500,
      note: 'Demo monthly student allowance',
      createdAt: now - 120000,
      isSample: true,
    },
    {
      id: 'sample_tx_2',
      date: addDaysToDateString(today, -10),
      type: 'expense',
      category: 'Books & Education',
      amount: 650,
      note: 'Demo reference workbook and stationery',
      createdAt: now - 100000,
      isSample: true,
    },
    {
      id: 'sample_tx_3',
      date: addDaysToDateString(today, -8),
      type: 'expense',
      category: 'Travel',
      amount: 320,
      note: 'Demo metro pass recharge',
      createdAt: now - 80000,
      isSample: true,
    },
    {
      id: 'sample_tx_4',
      date: addDaysToDateString(today, -5),
      type: 'income',
      category: 'Pocket Money',
      amount: 1200,
      note: 'Demo weekly pocket money',
      createdAt: now - 50000,
      isSample: true,
    },
    {
      id: 'sample_tx_5',
      date: addDaysToDateString(today, -4),
      type: 'expense',
      category: 'Food & Snacks',
      amount: 420,
      note: 'Demo campus canteen and snacks',
      createdAt: now - 40000,
      isSample: true,
    },
    {
      id: 'sample_tx_6',
      date: addDaysToDateString(today, -2),
      type: 'expense',
      category: 'Entertainment',
      amount: 280,
      note: 'Demo weekend movie ticket',
      createdAt: now - 20000,
      isSample: true,
    },
    {
      id: 'sample_tx_7',
      date: addDaysToDateString(today, -1),
      type: 'income',
      category: 'Gift',
      amount: 800,
      note: 'Demo festival gift',
      createdAt: now - 10000,
      isSample: true,
    },
    {
      id: 'sample_tx_8',
      date: today,
      type: 'expense',
      category: 'Food & Snacks',
      amount: 230,
      note: 'Demo lunch and fresh juice',
      createdAt: now - 5000,
      isSample: true,
    },
  ];

  // Net sample balance = (2500 + 1200 + 800) - (650 + 320 + 420 + 280 + 230) = 4500 - 1900 = 2600
  const goal: SavingsGoal = {
    id: 'sample_goal_1',
    name: 'Buy Study Headphones (Demo)',
    targetAmount: 4000,
    targetDate: addDaysToDateString(today, 20),
    updatedAt: now,
    isSample: true,
  };

  return { transactions, goal };
}
