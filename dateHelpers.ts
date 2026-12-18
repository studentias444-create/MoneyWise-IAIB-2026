const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function formatLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  return `${year}-${month}-${day}`;
}

export function getTodayDateString(): string {
  return formatLocalDateString(new Date());
}

export function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }

  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function isFutureDate(dateStr: string, referenceToday = getTodayDateString()): boolean {
  if (!isValidDateString(dateStr)) return false;
  return dateStr > referenceToday;
}

export function parseDateParts(dateStr: string): { year: number; month: number; day: number } {
  const [y, m, d] = dateStr.split('-').map(Number);
  return { year: y, month: m, day: d };
}

/**
 * Exact calendar day difference: (toDateStr - fromDateStr) in days.
 * Uses UTC midnight to avoid daylight saving time off-by-one shifts.
 */
export function diffCalendarDays(fromDateStr: string, toDateStr: string): number {
  if (!isValidDateString(fromDateStr) || !isValidDateString(toDateStr)) {
    return 0;
  }
  const from = parseDateParts(fromDateStr);
  const to = parseDateParts(toDateStr);
  const utcFrom = Date.UTC(from.year, from.month - 1, from.day);
  const utcTo = Date.UTC(to.year, to.month - 1, to.day);
  return Math.round((utcTo - utcFrom) / 86400000);
}

export function addDaysToDateString(dateStr: string, days: number): string {
  if (!isValidDateString(dateStr)) {
    return getTodayDateString();
  }
  const { year, month, day } = parseDateParts(dateStr);
  const utcDate = new Date(Date.UTC(year, month - 1, day + days));
  return `${utcDate.getUTCFullYear()}-${pad2(utcDate.getUTCMonth() + 1)}-${pad2(utcDate.getUTCDate())}`;
}

/**
 * "This week" means today and the previous six calendar days (7 days total inclusive).
 */
export function getThisWeekRange(referenceToday = getTodayDateString()): {
  from: string;
  to: string;
} {
  return {
    from: addDaysToDateString(referenceToday, -6),
    to: referenceToday,
  };
}

export function getThisMonthRange(referenceToday = getTodayDateString()): {
  from: string;
  to: string;
} {
  const { year, month } = parseDateParts(referenceToday);
  return {
    from: `${year}-${pad2(month)}-01`,
    to: referenceToday,
  };
}

export function formatDisplayDate(dateStr: string): string {
  if (!isValidDateString(dateStr)) return dateStr;
  const { year, month, day } = parseDateParts(dateStr);
  return `${day} ${MONTH_NAMES[month - 1]} ${year}`;
}

export function formatShortDate(dateStr: string): string {
  if (!isValidDateString(dateStr)) return dateStr;
  const { year, month, day } = parseDateParts(dateStr);
  const date = new Date(year, month - 1, day);
  return `${WEEKDAY_NAMES[date.getDay()]} ${day}`;
}

export function formatMonthLabel(monthKey: string): string {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) return monthKey;
  const [yearStr, monthStr] = monthKey.split('-');
  const monthIdx = Number(monthStr) - 1;
  if (monthIdx < 0 || monthIdx > 11) return monthKey;
  return `${MONTH_NAMES[monthIdx]} ${yearStr.slice(2)}`;
}

export function formatHeaderToday(): string {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
}
