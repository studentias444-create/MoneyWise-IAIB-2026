export type TransactionType = 'income' | 'expense';

export const INCOME_CATEGORIES = [
  'Pocket Money',
  'Gift',
  'Allowance',
  'Other Income',
] as const;

export const EXPENSE_CATEGORIES = [
  'Food & Snacks',
  'Travel',
  'Books & Education',
  'Entertainment',
  'Shopping',
  'Other Expenses',
] as const;

export type IncomeCategory = (typeof INCOME_CATEGORIES)[number];
export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number];
export type Category = IncomeCategory | ExpenseCategory;

export type PageId =
  | 'dashboard'
  | 'transactions'
  | 'goals'
  | 'analytics'
  | 'investlab'
  | 'settings';

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  type: TransactionType;
  category: string;
  amount: number;
  note: string;
  createdAt: number;
  isSample?: boolean;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  targetDate: string; // YYYY-MM-DD
  updatedAt: number;
  isSample?: boolean;
}

export type DateRangePreset = 'all' | 'today' | 'this_week' | 'this_month' | 'custom';

export interface TransactionFilters {
  search: string;
  type: 'all' | TransactionType;
  category: string;
  datePreset: DateRangePreset;
  customFrom: string;
  customTo: string;
}

export interface SmartAlert {
  id: string;
  kind: 'savings' | 'category' | 'trend' | 'encouragement';
  severity: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  message: string;
  actionPage?: PageId;
  actionLabel?: string;
}

export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
  roundedPercentage: number;
  count: number;
  color: string;
}
