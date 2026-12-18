import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  SavingsGoal,
  Transaction,
} from '../types/finance';
import { isFutureDate, isValidDateString } from './dateHelpers';

const TRANSACTIONS_KEY = 'moneywise_transactions_v1';
const GOAL_KEY = 'moneywise_savings_goal_v1';

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `mw_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function isValidTransactionRecord(item: unknown): item is Transaction {
  if (!item || typeof item !== 'object') return false;
  const record = item as Record<string, unknown>;

  if (typeof record.id !== 'string' || !record.id.trim()) return false;
  if (
    typeof record.date !== 'string' ||
    !isValidDateString(record.date) ||
    isFutureDate(record.date)
  ) {
    return false;
  }
  if (record.type !== 'income' && record.type !== 'expense') return false;

  const validCats: readonly string[] =
    record.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  if (typeof record.category !== 'string' || !validCats.includes(record.category)) {
    return false;
  }

  if (
    typeof record.amount !== 'number' ||
    !Number.isFinite(record.amount) ||
    record.amount <= 0 ||
    record.amount > 100000000
  ) {
    return false;
  }

  return true;
}

function isValidSavingsGoalRecord(item: unknown): item is SavingsGoal {
  if (!item || typeof item !== 'object') return false;
  const record = item as Record<string, unknown>;

  if (typeof record.id !== 'string' || !record.id.trim()) return false;
  if (typeof record.name !== 'string' || !record.name.trim()) return false;
  if (
    typeof record.targetAmount !== 'number' ||
    !Number.isFinite(record.targetAmount) ||
    record.targetAmount <= 0
  ) {
    return false;
  }
  if (typeof record.targetDate !== 'string' || !isValidDateString(record.targetDate)) {
    return false;
  }
  return true;
}

export function loadTransactionsFromStorage(): {
  data: Transaction[];
  corrupted: boolean;
} {
  try {
    const raw = window.localStorage.getItem(TRANSACTIONS_KEY);
    if (!raw) return { data: [], corrupted: false };

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { data: [], corrupted: true };
    }

    const sanitized: Transaction[] = [];
    for (const item of parsed) {
      if (isValidTransactionRecord(item)) {
        sanitized.push({
          id: item.id,
          date: item.date,
          type: item.type,
          category: item.category,
          amount: Math.round(item.amount * 100) / 100,
          note: typeof item.note === 'string' ? item.note : '',
          createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
          isSample: Boolean(item.isSample),
        });
      }
    }

    return {
      data: sanitized,
      corrupted: sanitized.length !== parsed.length,
    };
  } catch {
    return { data: [], corrupted: true };
  }
}

export function saveTransactionsToStorage(transactions: Transaction[]): boolean {
  try {
    window.localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    return true;
  } catch {
    return false;
  }
}

export function loadSavingsGoalFromStorage(): {
  data: SavingsGoal | null;
  corrupted: boolean;
} {
  try {
    const raw = window.localStorage.getItem(GOAL_KEY);
    if (!raw) return { data: null, corrupted: false };

    const parsed: unknown = JSON.parse(raw);
    if (parsed === null) return { data: null, corrupted: false };

    if (!isValidSavingsGoalRecord(parsed)) {
      return { data: null, corrupted: true };
    }

    return {
      data: {
        id: parsed.id,
        name: parsed.name.trim(),
        targetAmount: Math.round(parsed.targetAmount * 100) / 100,
        targetDate: parsed.targetDate,
        updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
        isSample: Boolean(parsed.isSample),
      },
      corrupted: false,
    };
  } catch {
    return { data: null, corrupted: true };
  }
}

export function saveSavingsGoalToStorage(goal: SavingsGoal | null): boolean {
  try {
    if (!goal) {
      window.localStorage.removeItem(GOAL_KEY);
    } else {
      window.localStorage.setItem(GOAL_KEY, JSON.stringify(goal));
    }
    return true;
  } catch {
    return false;
  }
}

export function clearAllStorage(): boolean {
  try {
    window.localStorage.removeItem(TRANSACTIONS_KEY);
    window.localStorage.removeItem(GOAL_KEY);
    return true;
  } catch {
    return false;
  }
}
