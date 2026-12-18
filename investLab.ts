export type ExchangeCode = 'NSE' | 'BSE';

export type ChartTimeframe = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | '5Y';

export type InvestLabSectionId =
  | 'overview'
  | 'explorer'
  | 'trade'
  | 'portfolio'
  | 'academy'
  | 'risk'
  | 'news';

export type MarketSessionStatus = 'Open' | 'Pre-open' | 'Closed';

export interface MarketIndexQuote {
  id: string;
  name: string;
  symbol: string;
  exchange: ExchangeCode;
  currentValue: number | null;
  previousClose: number | null;
  lastUpdated: string;
  dataLabel: 'Educational Demo Data' | 'Unavailable';
  source: string;
}

export interface PricePoint {
  label: string;
  date: string;
  price: number;
  volume: number;
}

export interface StockFinancialMetrics {
  peRatio: number | null;
  eps: number | null;
  revenueCr: number | null;
  netProfitCr: number | null;
  debtToEquity: number | null;
  roePercent: number | null;
  dividendYieldPercent: number | null;
  source: string;
  reportingPeriod: string;
}

export interface StockCompanyResearch {
  businessModel: string;
  revenueSources: string[];
  majorSegments: string[];
  financialPerformance: string;
  importantRisks: string[];
}

export interface StockInstrument {
  symbol: string;
  companyName: string;
  exchange: ExchangeCode;
  sector: string;
  industry: string;
  description: string;
  marketCapCr: number | null;
  currentPrice: number | null;
  previousClose: number | null;
  high52W: number | null;
  low52W: number | null;
  volume: number | null;
  lastUpdated: string;
  dataSource: string;
  dataLabel: 'Educational Demo Data';
  metrics: StockFinancialMetrics;
  research: StockCompanyResearch;
  history: Record<ChartTimeframe, PricePoint[]>;
}

export type TradeSide = 'BUY' | 'SELL';

export interface SimulatedTrade {
  id: string;
  timestamp: number;
  dateLabel: string;
  symbol: string;
  companyName: string;
  exchange: ExchangeCode;
  sector: string;
  side: TradeSide;
  quantity: number;
  price: number;
  totalValue: number;
  costBasisSold: number;
  realizedPnl: number;
}

export interface VirtualHolding {
  symbol: string;
  companyName: string;
  exchange: ExchangeCode;
  sector: string;
  quantity: number;
  averageBuyPrice: number;
  investedCost: number;
}

export interface SimulatedPortfolioState {
  initialCash: number;
  virtualCash: number;
  realizedPnl: number;
  holdings: Record<string, VirtualHolding>;
  trades: SimulatedTrade[];
}

export interface EnrichedHolding extends VirtualHolding {
  currentPrice: number | null;
  currentMarketValue: number | null;
  unrealizedPnl: number | null;
  unrealizedPnlPercent: number | null;
  portfolioWeightPercent: number;
}

export interface AllocationSlice {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface PortfolioSummary {
  virtualCash: number;
  investedAmount: number;
  currentHoldingsValue: number | null;
  totalPortfolioValue: number | null;
  realizedPnl: number;
  unrealizedPnl: number | null;
  overallReturnPercent: number | null;
  hasUnavailablePrices: boolean;
  enrichedHoldings: EnrichedHolding[];
  stockAllocations: AllocationSlice[];
  sectorAllocations: AllocationSlice[];
}

export interface RiskWarning {
  id: string;
  severity: 'info' | 'warning' | 'danger';
  title: string;
  message: string;
}

export interface RiskAnalysisResult {
  holdingsCount: number;
  sectorsCount: number;
  topStockSymbol: string | null;
  topStockPercent: number;
  topSectorName: string | null;
  topSectorPercent: number;
  cashPercent: number;
  warnings: RiskWarning[];
}

export interface AcademyQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyLesson {
  id: string;
  title: string;
  summary: string;
  explanation: string[];
  fictionalExample: {
    company: string;
    scenario: string;
  };
  keyTakeaways: string[];
  quiz: AcademyQuizQuestion;
}

export interface AcademyModule {
  id: string;
  number: number;
  title: string;
  description: string;
  lessons: AcademyLesson[];
}
