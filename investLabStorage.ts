import { SimulatedPortfolioState, VirtualHolding, SimulatedTrade } from '../types/investLab';
import { createInitialPortfolioState, INITIAL_VIRTUAL_CASH } from './investLabCalculations';

const PORTFOLIO_KEY = 'moneywise_investlab_portfolio_v1';
const WATCHLIST_KEY = 'moneywise_investlab_watchlist_v1';
const ACADEMY_KEY = 'moneywise_investlab_academy_v1';

function isValidHolding(item: unknown): item is VirtualHolding {
  if (!item || typeof item !== 'object') return false;
  const r = item as Record<string, unknown>;
  return (
    typeof r.symbol === 'string' &&
    r.symbol.trim().length > 0 &&
    typeof r.companyName === 'string' &&
    (r.exchange === 'NSE' || r.exchange === 'BSE') &&
    typeof r.sector === 'string' &&
    typeof r.quantity === 'number' &&
    Number.isInteger(r.quantity) &&
    r.quantity > 0 &&
    typeof r.averageBuyPrice === 'number' &&
    Number.isFinite(r.averageBuyPrice) &&
    r.averageBuyPrice > 0 &&
    typeof r.investedCost === 'number' &&
    Number.isFinite(r.investedCost) &&
    r.investedCost > 0
  );
}

function isValidTrade(item: unknown): item is SimulatedTrade {
  if (!item || typeof item !== 'object') return false;
  const r = item as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    typeof r.timestamp === 'number' &&
    typeof r.dateLabel === 'string' &&
    typeof r.symbol === 'string' &&
    typeof r.companyName === 'string' &&
    (r.exchange === 'NSE' || r.exchange === 'BSE') &&
    typeof r.sector === 'string' &&
    (r.side === 'BUY' || r.side === 'SELL') &&
    typeof r.quantity === 'number' &&
    Number.isInteger(r.quantity) &&
    r.quantity > 0 &&
    typeof r.price === 'number' &&
    Number.isFinite(r.price) &&
    r.price > 0 &&
    typeof r.totalValue === 'number' &&
    Number.isFinite(r.totalValue)
  );
}

export function loadPortfolioFromStorage(): {
  data: SimulatedPortfolioState;
  corrupted: boolean;
} {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_KEY);
    if (!raw) return { data: createInitialPortfolioState(), corrupted: false };

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return { data: createInitialPortfolioState(), corrupted: true };
    }

    const r = parsed as Record<string, unknown>;
    if (
      typeof r.virtualCash !== 'number' ||
      !Number.isFinite(r.virtualCash) ||
      r.virtualCash < 0 ||
      typeof r.realizedPnl !== 'number' ||
      !Number.isFinite(r.realizedPnl) ||
      !r.holdings ||
      typeof r.holdings !== 'object' ||
      !Array.isArray(r.trades)
    ) {
      return { data: createInitialPortfolioState(), corrupted: true };
    }

    const cleanHoldings: Record<string, VirtualHolding> = {};
    for (const [sym, val] of Object.entries(r.holdings as Record<string, unknown>)) {
      if (isValidHolding(val)) {
        cleanHoldings[sym] = val;
      }
    }

    const cleanTrades = r.trades.filter(isValidTrade);

    return {
      data: {
        initialCash:
          typeof r.initialCash === 'number' && r.initialCash > 0
            ? r.initialCash
            : INITIAL_VIRTUAL_CASH,
        virtualCash: Math.round(r.virtualCash * 100) / 100,
        realizedPnl: Math.round(r.realizedPnl * 100) / 100,
        holdings: cleanHoldings,
        trades: cleanTrades,
      },
      corrupted: false,
    };
  } catch {
    return { data: createInitialPortfolioState(), corrupted: true };
  }
}

export function savePortfolioToStorage(state: SimulatedPortfolioState): boolean {
  try {
    window.localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function loadWatchlistFromStorage(defaultSymbols: string[] = ['TCS', 'HDFCBANK', 'ITC']): string[] {
  try {
    const raw = window.localStorage.getItem(WATCHLIST_KEY);
    if (!raw) return defaultSymbols;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultSymbols;
    return parsed.filter((s): s is string => typeof s === 'string' && s.trim().length > 0);
  } catch {
    return defaultSymbols;
  }
}

export function saveWatchlistToStorage(symbols: string[]): boolean {
  try {
    window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(symbols));
    return true;
  } catch {
    return false;
  }
}

export function loadCompletedLessonsFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(ACADEMY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((s): s is string => typeof s === 'string' && s.trim().length > 0);
  } catch {
    return [];
  }
}

export function saveCompletedLessonsToStorage(lessonIds: string[]): boolean {
  try {
    window.localStorage.setItem(ACADEMY_KEY, JSON.stringify(lessonIds));
    return true;
  } catch {
    return false;
  }
}
