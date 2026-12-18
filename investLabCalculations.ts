import {
  AllocationSlice,
  MarketSessionStatus,
  PortfolioSummary,
  RiskAnalysisResult,
  RiskWarning,
  SimulatedPortfolioState,
  SimulatedTrade,
  StockInstrument,
} from '../types/investLab';
import { getTodayDateString } from './dateHelpers';

export const INITIAL_VIRTUAL_CASH = 100000; // ₹1,00,000

const ALLOCATION_PALETTE = [
  '#0F172A',
  '#059669',
  '#0284C7',
  '#7C3AED',
  '#F59E0B',
  '#E11D48',
  '#0D9488',
  '#475569',
];

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function createInitialPortfolioState(): SimulatedPortfolioState {
  return {
    initialCash: INITIAL_VIRTUAL_CASH,
    virtualCash: INITIAL_VIRTUAL_CASH,
    realizedPnl: 0,
    holdings: {},
    trades: [],
  };
}

/**
 * Determines NSE/BSE regular session schedule in IST (Asia/Kolkata).
 * Clearly labeled in UI as a schedule-based indicator alongside Demo mode.
 */
export function getIndianMarketSessionStatus(now = new Date()): {
  status: MarketSessionStatus;
  istTimeLabel: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = hour * 60 + minute;

    const istTimeLabel = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} IST`;
    const isWeekend = weekday === 'Sat' || weekday === 'Sun';

    if (isWeekend) {
      return { status: 'Closed', istTimeLabel };
    }
    if (totalMinutes >= 9 * 60 && totalMinutes < 9 * 60 + 15) {
      return { status: 'Pre-open', istTimeLabel };
    }
    if (totalMinutes >= 9 * 60 + 15 && totalMinutes <= 15 * 60 + 30) {
      return { status: 'Open', istTimeLabel };
    }
    return { status: 'Closed', istTimeLabel };
  } catch {
    return { status: 'Closed', istTimeLabel: 'IST' };
  }
}

export interface TradeExecutionResult {
  ok: boolean;
  error?: string;
  nextState?: SimulatedPortfolioState;
  trade?: SimulatedTrade;
}

export function validateOrderQuantity(rawQuantity: string | number): {
  valid: boolean;
  quantity: number;
  error?: string;
} {
  const num = typeof rawQuantity === 'number' ? rawQuantity : Number(String(rawQuantity).trim());
  if (!Number.isFinite(num) || Number.isNaN(num)) {
    return { valid: false, quantity: 0, error: 'Please enter a valid share quantity.' };
  }
  if (num <= 0) {
    return { valid: false, quantity: 0, error: 'Quantity must be greater than 0.' };
  }
  if (!Number.isInteger(num)) {
    return { valid: false, quantity: 0, error: 'Share quantity must be a whole number.' };
  }
  if (num > 1000000) {
    return { valid: false, quantity: 0, error: 'Quantity exceeds simulation order limit.' };
  }
  return { valid: true, quantity: num };
}

export function executeBuyOrder(
  portfolio: SimulatedPortfolioState,
  stock: StockInstrument | null,
  rawQuantity: string | number,
  effectivePrice: number | null,
  tradeId: string,
  timestamp = Date.now()
): TradeExecutionResult {
  if (!stock) {
    return { ok: false, error: 'Please select a valid stock to buy.' };
  }
  if (
    effectivePrice === null ||
    !Number.isFinite(effectivePrice) ||
    effectivePrice <= 0
  ) {
    return {
      ok: false,
      error: 'Market price is currently unavailable. Cannot execute simulated purchase.',
    };
  }

  const qtyCheck = validateOrderQuantity(rawQuantity);
  if (!qtyCheck.valid) {
    return { ok: false, error: qtyCheck.error };
  }
  const quantity = qtyCheck.quantity;
  const totalCost = roundMoney(quantity * effectivePrice);

  if (totalCost > portfolio.virtualCash) {
    return {
      ok: false,
      error: `Insufficient virtual cash. Order costs ₹${totalCost.toLocaleString('en-IN')}, but only ₹${portfolio.virtualCash.toLocaleString('en-IN')} is available.`,
    };
  }

  const existing = portfolio.holdings[stock.symbol];
  const nextQty = (existing?.quantity ?? 0) + quantity;
  const nextInvestedCost = roundMoney((existing?.investedCost ?? 0) + totalCost);
  const nextAvgPrice = roundMoney(nextInvestedCost / nextQty);

  const trade: SimulatedTrade = {
    id: tradeId,
    timestamp,
    dateLabel: getTodayDateString(),
    symbol: stock.symbol,
    companyName: stock.companyName,
    exchange: stock.exchange,
    sector: stock.sector,
    side: 'BUY',
    quantity,
    price: effectivePrice,
    totalValue: totalCost,
    costBasisSold: 0,
    realizedPnl: 0,
  };

  const nextState: SimulatedPortfolioState = {
    ...portfolio,
    virtualCash: roundMoney(portfolio.virtualCash - totalCost),
    holdings: {
      ...portfolio.holdings,
      [stock.symbol]: {
        symbol: stock.symbol,
        companyName: stock.companyName,
        exchange: stock.exchange,
        sector: stock.sector,
        quantity: nextQty,
        averageBuyPrice: nextAvgPrice,
        investedCost: nextInvestedCost,
      },
    },
    trades: [trade, ...portfolio.trades],
  };

  return { ok: true, nextState, trade };
}

export function executeSellOrder(
  portfolio: SimulatedPortfolioState,
  stock: StockInstrument | null,
  rawQuantity: string | number,
  effectivePrice: number | null,
  tradeId: string,
  timestamp = Date.now()
): TradeExecutionResult {
  if (!stock) {
    return { ok: false, error: 'Please select an owned stock to sell.' };
  }
  const existing = portfolio.holdings[stock.symbol];
  if (!existing || existing.quantity <= 0) {
    return {
      ok: false,
      error: `You do not own any shares of ${stock.symbol}.`,
    };
  }
  if (
    effectivePrice === null ||
    !Number.isFinite(effectivePrice) ||
    effectivePrice <= 0
  ) {
    return {
      ok: false,
      error: 'Market price is currently unavailable. Cannot execute simulated sale.',
    };
  }

  const qtyCheck = validateOrderQuantity(rawQuantity);
  if (!qtyCheck.valid) {
    return { ok: false, error: qtyCheck.error };
  }
  const quantity = qtyCheck.quantity;

  if (quantity > existing.quantity) {
    return {
      ok: false,
      error: `Cannot sell ${quantity} shares. You only own ${existing.quantity} shares of ${stock.symbol}.`,
    };
  }

  const saleProceeds = roundMoney(quantity * effectivePrice);
  const costBasisSold =
    quantity === existing.quantity
      ? existing.investedCost
      : roundMoney(quantity * existing.averageBuyPrice);
  const realizedPnl = roundMoney(saleProceeds - costBasisSold);

  const remainingQty = existing.quantity - quantity;
  const nextHoldings = { ...portfolio.holdings };
  if (remainingQty <= 0) {
    delete nextHoldings[stock.symbol];
  } else {
    const remainingCost = roundMoney(Math.max(existing.investedCost - costBasisSold, 0));
    nextHoldings[stock.symbol] = {
      ...existing,
      quantity: remainingQty,
      investedCost: remainingCost,
      averageBuyPrice: roundMoney(remainingCost / remainingQty),
    };
  }

  const trade: SimulatedTrade = {
    id: tradeId,
    timestamp,
    dateLabel: getTodayDateString(),
    symbol: stock.symbol,
    companyName: stock.companyName,
    exchange: stock.exchange,
    sector: stock.sector,
    side: 'SELL',
    quantity,
    price: effectivePrice,
    totalValue: saleProceeds,
    costBasisSold,
    realizedPnl,
  };

  const nextState: SimulatedPortfolioState = {
    ...portfolio,
    virtualCash: roundMoney(portfolio.virtualCash + saleProceeds),
    realizedPnl: roundMoney(portfolio.realizedPnl + realizedPnl),
    holdings: nextHoldings,
    trades: [trade, ...portfolio.trades],
  };

  return { ok: true, nextState, trade };
}

export function computePortfolioSummary(
  portfolio: SimulatedPortfolioState,
  priceMap: Record<string, number | null>
): PortfolioSummary {
  const holdingsList = Object.values(portfolio.holdings);
  let investedAmount = 0;
  let currentHoldingsValueSum = 0;
  let hasUnavailablePrices = false;

  const preliminary = holdingsList.map((holding) => {
    investedAmount = roundMoney(investedAmount + holding.investedCost);
    const price = priceMap[holding.symbol] ?? null;
    if (price === null || !Number.isFinite(price) || price <= 0) {
      hasUnavailablePrices = true;
      return {
        ...holding,
        currentPrice: null,
        currentMarketValue: null,
        unrealizedPnl: null,
        unrealizedPnlPercent: null,
        portfolioWeightPercent: 0,
      };
    }

    const currentMarketValue = roundMoney(holding.quantity * price);
    currentHoldingsValueSum = roundMoney(currentHoldingsValueSum + currentMarketValue);
    const unrealizedPnl = roundMoney(currentMarketValue - holding.investedCost);
    const unrealizedPnlPercent =
      holding.investedCost > 0
        ? Math.round((unrealizedPnl / holding.investedCost) * 10000) / 100
        : 0;

    return {
      ...holding,
      currentPrice: price,
      currentMarketValue,
      unrealizedPnl,
      unrealizedPnlPercent,
      portfolioWeightPercent: 0,
    };
  });

  const currentHoldingsValue = hasUnavailablePrices ? null : currentHoldingsValueSum;
  const totalPortfolioValue =
    currentHoldingsValue !== null
      ? roundMoney(portfolio.virtualCash + currentHoldingsValue)
      : null;
  const unrealizedPnl =
    currentHoldingsValue !== null
      ? roundMoney(currentHoldingsValue - investedAmount)
      : null;
  const overallReturnPercent =
    totalPortfolioValue !== null && portfolio.initialCash > 0
      ? Math.round(((totalPortfolioValue - portfolio.initialCash) / portfolio.initialCash) * 10000) / 100
      : null;

  const enrichedHoldings = preliminary
    .map((h) => ({
      ...h,
      portfolioWeightPercent:
        currentHoldingsValue !== null &&
        currentHoldingsValue > 0 &&
        h.currentMarketValue !== null
          ? Math.round((h.currentMarketValue / currentHoldingsValue) * 1000) / 10
          : 0,
    }))
    .sort((a, b) => (b.currentMarketValue ?? b.investedCost) - (a.currentMarketValue ?? a.investedCost));

  const stockAllocations: AllocationSlice[] =
    currentHoldingsValue !== null && currentHoldingsValue > 0
      ? enrichedHoldings.map((h, idx) => ({
          name: h.symbol,
          value: h.currentMarketValue ?? 0,
          percentage: Math.round(((h.currentMarketValue ?? 0) / currentHoldingsValue) * 1000) / 10,
          color: ALLOCATION_PALETTE[idx % ALLOCATION_PALETTE.length],
        }))
      : [];

  const sectorTotals = new Map<string, number>();
  if (currentHoldingsValue !== null && currentHoldingsValue > 0) {
    for (const h of enrichedHoldings) {
      const prev = sectorTotals.get(h.sector) ?? 0;
      sectorTotals.set(h.sector, roundMoney(prev + (h.currentMarketValue ?? 0)));
    }
  }

  const sectorAllocations: AllocationSlice[] =
    currentHoldingsValue !== null && currentHoldingsValue > 0
      ? Array.from(sectorTotals.entries())
          .sort((a, b) => b[1] - a[1])
          .map(([sector, value], idx) => ({
            name: sector,
            value,
            percentage: Math.round((value / currentHoldingsValue) * 1000) / 10,
            color: ALLOCATION_PALETTE[idx % ALLOCATION_PALETTE.length],
          }))
      : [];

  return {
    virtualCash: portfolio.virtualCash,
    investedAmount,
    currentHoldingsValue,
    totalPortfolioValue,
    realizedPnl: portfolio.realizedPnl,
    unrealizedPnl,
    overallReturnPercent,
    hasUnavailablePrices,
    enrichedHoldings,
    stockAllocations,
    sectorAllocations,
  };
}

export function analyzePortfolioRisk(summary: PortfolioSummary): RiskAnalysisResult {
  const holdingsCount = summary.enrichedHoldings.length;
  const sectorsCount = summary.sectorAllocations.length;
  const topStock = summary.stockAllocations[0] ?? null;
  const topSector = summary.sectorAllocations[0] ?? null;

  const totalVal = summary.totalPortfolioValue;
  const cashPercent =
    totalVal !== null && totalVal > 0
      ? Math.round((summary.virtualCash / totalVal) * 1000) / 10
      : 100;

  const warnings: RiskWarning[] = [];

  if (holdingsCount === 0) {
    warnings.push({
      id: 'risk-no-holdings',
      severity: 'info',
      title: 'No Equity Exposure Yet',
      message:
        'Your simulated portfolio is currently 100% virtual cash. Use Paper Trading to practice position sizing and observe how diversification affects risk.',
    });
  } else {
    if (holdingsCount === 1 || (topStock && topStock.percentage >= 50)) {
      warnings.push({
        id: 'risk-single-stock',
        severity: 'danger',
        title: 'Single-Company Concentration',
        message:
          holdingsCount === 1
            ? `Your portfolio is heavily concentrated in one company (${topStock?.name ?? '1 holding'}, 100% of invested holdings).`
            : `Your portfolio is heavily concentrated in one company: ${topStock?.name} represents ${topStock?.percentage}% of your equity holdings.`,
      });
    } else if (topStock && topStock.percentage >= 35) {
      warnings.push({
        id: 'risk-elevated-stock',
        severity: 'warning',
        title: 'Elevated Single-Stock Weight',
        message: `${topStock.name} accounts for ${topStock.percentage}% of your holdings. Company-specific surprises can strongly swing your simulated portfolio.`,
      });
    }

    if (sectorsCount === 1 || (topSector && topSector.percentage >= 60)) {
      warnings.push({
        id: 'risk-single-sector',
        severity: 'warning',
        title: 'Sector Concentration',
        message:
          sectorsCount === 1
            ? `Your holdings are concentrated in one sector (${topSector?.name ?? 'single sector'}). Industry downturns affect all positions together.`
            : `Your holdings are concentrated in one sector: ${topSector?.name} makes up ${topSector?.percentage}% of your equity allocation.`,
      });
    }

    if (holdingsCount >= 3 && sectorsCount >= 3 && topStock && topStock.percentage < 45) {
      warnings.push({
        id: 'risk-spread',
        severity: 'info',
        title: 'Multi-Sector Spread Observed',
        message: `You currently hold ${holdingsCount} companies across ${sectorsCount} sectors. Diversification lowers single-company risk, though broad market risk still remains.`,
      });
    }
  }

  warnings.push({
    id: 'risk-disclaimer',
    severity: 'info',
    title: 'Educational Reminder',
    message:
      'Past performance does not guarantee future results. Simulated gains or losses do not represent real-money investment advice or guaranteed outcomes.',
  });

  return {
    holdingsCount,
    sectorsCount,
    topStockSymbol: topStock?.name ?? null,
    topStockPercent: topStock?.percentage ?? 0,
    topSectorName: topSector?.name ?? null,
    topSectorPercent: topSector?.percentage ?? 0,
    cashPercent,
    warnings,
  };
}
