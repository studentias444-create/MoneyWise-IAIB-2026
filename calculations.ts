import {
  CategoryBreakdownItem,
  SmartAlert,
  SavingsGoal,
  Transaction,
  TransactionFilters,
  TransactionType,
} from '../types/finance';
import {
  addDaysToDateString,
  diffCalendarDays,
  formatMonthLabel,
  formatShortDate,
  getThisMonthRange,
  getThisWeekRange,
  getTodayDateString,
} from './dateHelpers';

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Snacks': '#0F172A',
  Travel: '#059669',
  'Books & Education': '#0284C7',
  Entertainment: '#7C3AED',
  Shopping: '#F59E0B',
  'Other Expenses': '#EF4444',
  'Pocket Money': '#059669',
  Gift: '#0284C7',
  Allowance: '#0F766E',
  'Other Income': '#64748B',
};

const FALLBACK_COLORS = ['#0F172A', '#059669', '#0284C7', '#7C3AED', '#F59E0B', '#EF4444'];

function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatINR(amount: number, showDecimals = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const normalized = Math.abs(safe) < 0.005 ? 0 : safe;
  const absFormatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 2,
  }).format(Math.abs(normalized));
  return normalized < 0 ? `-₹${absFormatted}` : `₹${absFormatted}`;
}

export interface FinancialTotals {
  totalIncome: number;
  totalExpenses: number;
  currentBalance: number;
  incomeCount: number;
  expenseCount: number;
  averageExpense: number;
}

export function calculateTotals(transactions: Transaction[]): FinancialTotals {
  let rawIncome = 0;
  let rawExpenses = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  for (const tx of transactions) {
    if (tx.type === 'income') {
      rawIncome += tx.amount;
      incomeCount += 1;
    } else if (tx.type === 'expense') {
      rawExpenses += tx.amount;
      expenseCount += 1;
    }
  }

  const totalIncome = roundCurrency(rawIncome);
  const totalExpenses = roundCurrency(rawExpenses);
  const currentBalance = roundCurrency(totalIncome - totalExpenses);
  const averageExpense = expenseCount > 0 ? roundCurrency(totalExpenses / expenseCount) : 0;

  return {
    totalIncome,
    totalExpenses,
    currentBalance,
    incomeCount,
    expenseCount,
    averageExpense,
  };
}

export interface SavingsProgressStats {
  hasGoal: boolean;
  currentSavings: number;
  remainingAmount: number;
  progressPercent: number;
  displayProgressPercent: number;
  daysRemaining: number;
  isCompleted: boolean;
  isDeadlineToday: boolean;
  isPastDeadline: boolean;
  dailySavingsRequired: number;
}

export function calculateSavingsProgress(
  currentBalance: number,
  goal: SavingsGoal | null,
  referenceToday = getTodayDateString()
): SavingsProgressStats {
  const currentSavings = roundCurrency(Math.max(currentBalance, 0));

  if (!goal) {
    return {
      hasGoal: false,
      currentSavings,
      remainingAmount: 0,
      progressPercent: 0,
      displayProgressPercent: 0,
      daysRemaining: 0,
      isCompleted: false,
      isDeadlineToday: false,
      isPastDeadline: false,
      dailySavingsRequired: 0,
    };
  }

  const remainingAmount = roundCurrency(Math.max(goal.targetAmount - currentSavings, 0));
  const progressPercent =
    goal.targetAmount > 0 ? Math.min((currentSavings / goal.targetAmount) * 100, 100) : 0;
  const isCompleted = currentSavings >= goal.targetAmount && goal.targetAmount > 0;
  const displayProgressPercent = isCompleted
    ? 100
    : Math.min(Math.round(progressPercent), 99);
  const daysRemaining = diffCalendarDays(referenceToday, goal.targetDate);
  const isDeadlineToday = daysRemaining === 0;
  const isPastDeadline = daysRemaining < 0;
  const dailySavingsRequired =
    !isCompleted && daysRemaining > 0 ? Math.ceil(remainingAmount / daysRemaining) : 0;

  return {
    hasGoal: true,
    currentSavings,
    remainingAmount,
    progressPercent,
    displayProgressPercent,
    daysRemaining,
    isCompleted,
    isDeadlineToday,
    isPastDeadline,
    dailySavingsRequired,
  };
}

export function calculateCategoryBreakdown(
  transactions: Transaction[],
  type: TransactionType = 'expense'
): CategoryBreakdownItem[] {
  const filtered = transactions.filter((t) => t.type === type);
  const total = roundCurrency(filtered.reduce((sum, t) => sum + t.amount, 0));

  const grouped = new Map<string, { amount: number; count: number }>();
  for (const tx of filtered) {
    const prev = grouped.get(tx.category) ?? { amount: 0, count: 0 };
    grouped.set(tx.category, {
      amount: roundCurrency(prev.amount + tx.amount),
      count: prev.count + 1,
    });
  }

  return Array.from(grouped.entries())
    .map(([category, data], index) => {
      const percentage = total > 0 ? (data.amount / total) * 100 : 0;
      return {
        category,
        amount: data.amount,
        percentage,
        roundedPercentage: Math.round(percentage),
        count: data.count,
        color: CATEGORY_COLORS[category] ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length],
      };
    })
    .sort((a, b) => b.amount - a.amount || a.category.localeCompare(b.category));
}

export interface DailyFlowPoint {
  date: string;
  label: string;
  income: number;
  expense: number;
}

export interface WeeklySummary {
  days: DailyFlowPoint[];
  thisWeekExpense: number;
  thisWeekIncome: number;
  prevWeekExpense: number;
  weekDeltaPercent: number | null;
}

export function calculateWeeklySpending(
  transactions: Transaction[],
  referenceToday = getTodayDateString()
): WeeklySummary {
  const thisWeekStart = addDaysToDateString(referenceToday, -6);
  const prevWeekStart = addDaysToDateString(referenceToday, -13);
  const prevWeekEnd = addDaysToDateString(referenceToday, -7);

  const dayMap = new Map<string, { income: number; expense: number }>();
  for (let i = -6; i <= 0; i += 1) {
    const dateStr = addDaysToDateString(referenceToday, i);
    dayMap.set(dateStr, { income: 0, expense: 0 });
  }

  let thisWeekExpense = 0;
  let thisWeekIncome = 0;
  let prevWeekExpense = 0;

  for (const tx of transactions) {
    if (tx.date >= thisWeekStart && tx.date <= referenceToday) {
      const bucket = dayMap.get(tx.date);
      if (bucket) {
        if (tx.type === 'income') {
          bucket.income = roundCurrency(bucket.income + tx.amount);
          thisWeekIncome = roundCurrency(thisWeekIncome + tx.amount);
        } else {
          bucket.expense = roundCurrency(bucket.expense + tx.amount);
          thisWeekExpense = roundCurrency(thisWeekExpense + tx.amount);
        }
      }
    } else if (tx.date >= prevWeekStart && tx.date <= prevWeekEnd && tx.type === 'expense') {
      prevWeekExpense = roundCurrency(prevWeekExpense + tx.amount);
    }
  }

  const days: DailyFlowPoint[] = Array.from(dayMap.entries()).map(([date, values]) => ({
    date,
    label: formatShortDate(date),
    income: values.income,
    expense: values.expense,
  }));

  const weekDeltaPercent =
    prevWeekExpense > 0
      ? Math.round(((thisWeekExpense - prevWeekExpense) / prevWeekExpense) * 100)
      : null;

  return {
    days,
    thisWeekExpense,
    thisWeekIncome,
    prevWeekExpense,
    weekDeltaPercent,
  };
}

export interface MonthlyFlowPoint {
  monthKey: string;
  label: string;
  income: number;
  expense: number;
}

export function calculateMonthlyCashFlow(transactions: Transaction[]): MonthlyFlowPoint[] {
  const monthMap = new Map<string, { income: number; expense: number }>();

  for (const tx of transactions) {
    const monthKey = tx.date.slice(0, 7);
    const current = monthMap.get(monthKey) ?? { income: 0, expense: 0 };
    if (tx.type === 'income') {
      current.income += tx.amount;
    } else {
      current.expense += tx.amount;
    }
    monthMap.set(monthKey, current);
  }

  return Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([monthKey, values]) => ({
      monthKey,
      label: formatMonthLabel(monthKey),
      income: values.income,
      expense: values.expense,
    }));
}

export function sortTransactionsNewestFirst(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => {
    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return b.createdAt - a.createdAt;
  });
}

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters,
  referenceToday = getTodayDateString()
): Transaction[] {
  const sorted = sortTransactionsNewestFirst(transactions);
  const query = filters.search.trim().toLowerCase();
  const weekRange = getThisWeekRange(referenceToday);
  const monthRange = getThisMonthRange(referenceToday);

  return sorted.filter((tx) => {
    if (filters.type !== 'all' && tx.type !== filters.type) {
      return false;
    }
    if (filters.category !== 'all' && tx.category !== filters.category) {
      return false;
    }
    if (query) {
      const matchCategory = tx.category.toLowerCase().includes(query);
      const matchNote = tx.note.toLowerCase().includes(query);
      if (!matchCategory && !matchNote) {
        return false;
      }
    }

    if (filters.datePreset === 'today') {
      if (tx.date !== referenceToday) return false;
    } else if (filters.datePreset === 'this_week') {
      if (tx.date < weekRange.from || tx.date > weekRange.to) return false;
    } else if (filters.datePreset === 'this_month') {
      if (tx.date < monthRange.from || tx.date > monthRange.to) return false;
    } else if (filters.datePreset === 'custom') {
      if (filters.customFrom && tx.date < filters.customFrom) return false;
      if (filters.customTo && tx.date > filters.customTo) return false;
    }

    return true;
  });
}

export function generateSmartAlerts(
  transactions: Transaction[],
  goal: SavingsGoal | null,
  referenceToday = getTodayDateString()
): SmartAlert[] {
  const totals = calculateTotals(transactions);
  const savings = calculateSavingsProgress(totals.currentBalance, goal, referenceToday);
  const categoryBreakdown = calculateCategoryBreakdown(transactions, 'expense');
  const weekly = calculateWeeklySpending(transactions, referenceToday);
  const alerts: SmartAlert[] = [];

  // ALERT 1 (Mandatory): Daily Savings Recommendation
  if (!goal) {
    alerts.push({
      id: 'savings-no-goal',
      kind: 'savings',
      severity: 'info',
      title: 'Set a Savings Goal',
      message:
        'Create a savings target with a deadline to get a personalized daily savings recommendation.',
      actionPage: 'goals',
      actionLabel: 'Create Goal',
    });
  } else if (savings.isCompleted) {
    alerts.push({
      id: 'savings-completed',
      kind: 'savings',
      severity: 'success',
      title: 'Goal Achieved',
      message: `Congratulations! You've reached your savings goal for "${goal.name}" (${formatINR(goal.targetAmount)}).`,
      actionPage: 'goals',
      actionLabel: 'View Goal',
    });
  } else if (savings.isPastDeadline) {
    alerts.push({
      id: 'savings-past-deadline',
      kind: 'savings',
      severity: 'danger',
      title: 'Goal Deadline Passed',
      message: `The target date for "${goal.name}" has passed with ${formatINR(savings.remainingAmount)} remaining. Set a new deadline to calculate your daily savings plan.`,
      actionPage: 'goals',
      actionLabel: 'Update Deadline',
    });
  } else if (savings.isDeadlineToday) {
    alerts.push({
      id: 'savings-deadline-today',
      kind: 'savings',
      severity: 'warning',
      title: 'Target Date Is Today',
      message: `Today is your deadline for "${goal.name}". You need ${formatINR(savings.remainingAmount)} today to reach your target.`,
      actionPage: 'goals',
      actionLabel: 'Review Goal',
    });
  } else {
    const dayWord = savings.daysRemaining === 1 ? 'day' : 'days';
    alerts.push({
      id: 'savings-daily-plan',
      kind: 'savings',
      severity: 'info',
      title: 'Daily Savings Plan',
      message: `Save ${formatINR(savings.dailySavingsRequired)} a day to reach your "${goal.name}" goal in ${savings.daysRemaining} ${dayWord}.`,
      actionPage: 'goals',
      actionLabel: 'Adjust Goal',
    });
  }

  // ALERT 2 (Mandatory): Category Spending Insight
  if (totals.totalExpenses <= 0 || categoryBreakdown.length === 0) {
    alerts.push({
      id: 'category-no-expenses',
      kind: 'category',
      severity: 'info',
      title: 'Category Spending Insight',
      message: 'No expenses recorded yet. Add an expense entry to see where your money goes.',
      actionPage: 'transactions',
      actionLabel: 'Add Expense',
    });
  } else {
    const top = categoryBreakdown[0];
    const isHighConcentration = top.roundedPercentage >= 45 && totals.expenseCount >= 2;
    alerts.push({
      id: 'category-top-spend',
      kind: 'category',
      severity: isHighConcentration ? 'warning' : 'info',
      title: isHighConcentration ? 'High Category Concentration' : 'Top Spending Category',
      message: `${top.category} makes up ${top.roundedPercentage}% of your total spending (${formatINR(top.amount)} out of ${formatINR(totals.totalExpenses)}).`,
      actionPage: 'analytics',
      actionLabel: 'View Breakdown',
    });
  }

  // Additional Dynamic Insight 3: 7-day spending trend (real data only)
  if (weekly.prevWeekExpense > 0 && weekly.weekDeltaPercent !== null) {
    if (weekly.weekDeltaPercent > 10) {
      alerts.push({
        id: 'trend-increase',
        kind: 'trend',
        severity: 'warning',
        title: 'Weekly Spending Up',
        message: `You spent ${formatINR(weekly.thisWeekExpense)} in the last 7 days, which is ${weekly.weekDeltaPercent}% higher than the previous 7 days (${formatINR(weekly.prevWeekExpense)}).`,
      });
    } else if (weekly.weekDeltaPercent < -5) {
      alerts.push({
        id: 'trend-decrease',
        kind: 'trend',
        severity: 'success',
        title: 'Weekly Spending Down',
        message: `Great discipline — spending over the last 7 days (${formatINR(weekly.thisWeekExpense)}) dropped ${Math.abs(weekly.weekDeltaPercent)}% compared to the prior 7 days.`,
      });
    }
  } else if (totals.currentBalance < 0) {
    alerts.push({
      id: 'balance-negative',
      kind: 'trend',
      severity: 'danger',
      title: 'Expenses Exceed Income',
      message: `Your expenses exceed your recorded income by ${formatINR(Math.abs(totals.currentBalance))}. Goal savings remain at ₹0 until your balance is positive.`,
    });
  } else if (goal && !savings.isCompleted && savings.progressPercent >= 50) {
    alerts.push({
      id: 'encouragement-halfway',
      kind: 'encouragement',
      severity: 'success',
      title: 'Strong Savings Momentum',
      message: `You are ${Math.round(savings.progressPercent)}% of the way to "${goal.name}" with ${formatINR(savings.currentSavings)} saved so far.`,
    });
  }

  return alerts;
}
