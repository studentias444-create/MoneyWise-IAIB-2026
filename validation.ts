import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, TransactionType } from '../types/finance';
import { isFutureDate, isValidDateString } from './dateHelpers';

export interface TransactionFormValues {
  date: string;
  type: TransactionType;
  category: string;
  amount: string;
  note: string;
}

export interface TransactionFormErrors {
  date?: string;
  type?: string;
  category?: string;
  amount?: string;
  note?: string;
}

export function getCategoriesForType(type: TransactionType): readonly string[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}

export function validateTransactionInput(
  values: TransactionFormValues,
  referenceToday?: string
): { valid: boolean; errors: TransactionFormErrors; parsedAmount: number } {
  const errors: TransactionFormErrors = {};

  if (!values.date.trim()) {
    errors.date = 'Please select a transaction date.';
  } else if (!isValidDateString(values.date)) {
    errors.date = 'Please enter a valid calendar date.';
  } else if (isFutureDate(values.date, referenceToday)) {
    errors.date = 'Future transaction dates are not allowed.';
  }

  if (values.type !== 'income' && values.type !== 'expense') {
    errors.type = 'Please select Income or Expense.';
  }

  const validCategories = getCategoriesForType(values.type);
  if (!values.category.trim()) {
    errors.category = 'Please choose a category.';
  } else if (!validCategories.includes(values.category)) {
    errors.category = 'Selected category does not match the transaction type.';
  }

  const rawAmount = values.amount.trim();
  const parsedAmount = Number(rawAmount);
  const roundedAmount = Math.round((parsedAmount + Number.EPSILON) * 100) / 100;
  if (!rawAmount) {
    errors.amount = 'Please enter an amount in ₹.';
  } else if (!Number.isFinite(parsedAmount) || Number.isNaN(parsedAmount)) {
    errors.amount = 'Please enter a valid numeric amount.';
  } else if (parsedAmount <= 0 || roundedAmount <= 0) {
    errors.amount = 'Amount must be at least ₹0.01.';
  } else if (roundedAmount > 100000000) {
    errors.amount = 'Amount exceeds the single-entry limit.';
  }

  if (values.note.length > 200) {
    errors.note = 'Note must be 200 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    parsedAmount: Number.isFinite(roundedAmount) ? roundedAmount : 0,
  };
}

export interface SavingsGoalFormValues {
  name: string;
  targetAmount: string;
  targetDate: string;
}

export interface SavingsGoalFormErrors {
  name?: string;
  targetAmount?: string;
  targetDate?: string;
}

export function validateSavingsGoalInput(
  values: SavingsGoalFormValues
): { valid: boolean; errors: SavingsGoalFormErrors; parsedTarget: number } {
  const errors: SavingsGoalFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter a goal name.';
  } else if (trimmedName.length > 80) {
    errors.name = 'Goal name must be 80 characters or fewer.';
  }

  const rawTarget = values.targetAmount.trim();
  const parsedTarget = Number(rawTarget);
  const roundedTarget = Math.round((parsedTarget + Number.EPSILON) * 100) / 100;
  if (!rawTarget) {
    errors.targetAmount = 'Please enter a target amount in ₹.';
  } else if (!Number.isFinite(parsedTarget) || Number.isNaN(parsedTarget)) {
    errors.targetAmount = 'Please enter a valid numeric target.';
  } else if (parsedTarget <= 0 || roundedTarget <= 0) {
    errors.targetAmount = 'Target amount must be at least ₹0.01.';
  } else if (roundedTarget > 1000000000) {
    errors.targetAmount = 'Target amount is too large.';
  }

  if (!values.targetDate.trim()) {
    errors.targetDate = 'Please select a target deadline.';
  } else if (!isValidDateString(values.targetDate)) {
    errors.targetDate = 'Please enter a valid calendar date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    parsedTarget: Number.isFinite(roundedTarget) ? roundedTarget : 0,
  };
}
