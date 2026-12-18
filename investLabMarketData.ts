import {
  ChartTimeframe,
  MarketIndexQuote,
  PricePoint,
  StockInstrument,
} from '../types/investLab';

const DEMO_SOURCE = 'MoneyWise Educational Demo Dataset (Simulated Reference Data)';
const DEMO_UPDATED = 'Demo Snapshot · FY2025-26 Illustrative';

function buildSeries(
  basePrice: number,
  currentPrice: number,
  points: number,
  baseVolume: number,
  seed: number,
  labels: string[]
): PricePoint[] {
  const result: PricePoint[] = [];
  for (let i = 0; i < points; i += 1) {
    const t = points <= 1 ? 1 : i / (points - 1);
    const wave =
      Math.sin((i + 1) * 1.3 + seed) * 0.018 +
      Math.cos((i + 2) * 0.7 + seed * 1.7) * 0.011;
    const interpolated = basePrice + (currentPrice - basePrice) * t;
    const rawPrice = i === points - 1 ? currentPrice : interpolated * (1 + wave);
    const price = Math.max(1, Math.round(rawPrice * 100) / 100);
    const volFactor = 0.75 + Math.abs(Math.sin(i * 1.9 + seed)) * 0.7;
    const volume = Math.round(baseVolume * volFactor);
    const label = labels[i] ?? `P${i + 1}`;
    result.push({
      label,
      date: label,
      price,
      volume,
    });
  }
  return result;
}

function buildAllTimeframes(
  currentPrice: number,
  prevClose: number,
  baseVolume: number,
  seed: number
): Record<ChartTimeframe, PricePoint[]> {
  return {
    '1D': buildSeries(
      prevClose,
      currentPrice,
      8,
      Math.round(baseVolume / 8),
      seed + 1,
      ['09:15', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '15:30']
    ),
    '1W': buildSeries(
      Math.round(currentPrice * 0.975 * 100) / 100,
      currentPrice,
      7,
      baseVolume,
      seed + 2,
      ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Latest']
    ),
    '1M': buildSeries(
      Math.round(currentPrice * 0.94 * 100) / 100,
      currentPrice,
      10,
      baseVolume,
      seed + 3,
      ['W1 Mon', 'W1 Thu', 'W2 Mon', 'W2 Thu', 'W3 Mon', 'W3 Thu', 'W4 Mon', 'W4 Wed', 'W4 Fri', 'Latest']
    ),
    '3M': buildSeries(
      Math.round(currentPrice * 0.9 * 100) / 100,
      currentPrice,
      9,
      baseVolume,
      seed + 4,
      ['M-3', 'M-3 Mid', 'M-2', 'M-2 Mid', 'M-1', 'M-1 Mid', 'Cur W1', 'Cur W2', 'Latest']
    ),
    '6M': buildSeries(
      Math.round(currentPrice * 0.86 * 100) / 100,
      currentPrice,
      7,
      baseVolume,
      seed + 5,
      ['6M Ago', '5M Ago', '4M Ago', '3M Ago', '2M Ago', '1M Ago', 'Latest']
    ),
    '1Y': buildSeries(
      Math.round(currentPrice * 0.81 * 100) / 100,
      currentPrice,
      12,
      baseVolume,
      seed + 6,
      ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12']
    ),
    '5Y': buildSeries(
      Math.round(currentPrice * 0.52 * 100) / 100,
      currentPrice,
      6,
      baseVolume,
      seed + 7,
      ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Latest']
    ),
  };
}

export const DEMO_MARKET_INDICES: MarketIndexQuote[] = [
  {
    id: 'nifty50',
    name: 'NIFTY 50',
    symbol: 'NIFTY 50',
    exchange: 'NSE',
    currentValue: 24385.4,
    previousClose: 24261.15,
    lastUpdated: DEMO_UPDATED,
    dataLabel: 'Educational Demo Data',
    source: DEMO_SOURCE,
  },
  {
    id: 'sensex',
    name: 'SENSEX',
    symbol: 'SENSEX',
    exchange: 'BSE',
    currentValue: 80142.65,
    previousClose: 79798.3,
    lastUpdated: DEMO_UPDATED,
    dataLabel: 'Educational Demo Data',
    source: DEMO_SOURCE,
  },
];

export const DEMO_STOCK_INSTRUMENTS: StockInstrument[] = [
  {
    symbol: 'TCS',
    companyName: 'Tata Consultancy Services Ltd.',
    exchange: 'NSE',
    sector: 'Information Technology',
    industry: 'IT Services & Consulting',
    description:
      'Global IT services, consulting, and enterprise digital transformation provider serving banking, retail, manufacturing, and telecom clients.',
    marketCapCr: 1428500,
    currentPrice: 3948.5,
    previousClose: 3892.0,
    high52W: 4592.25,
    low52W: 3591.5,
    volume: 2145800,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 29.4,
      eps: 134.3,
      revenueCr: 252400,
      netProfitCr: 48620,
      debtToEquity: 0.09,
      roePercent: 51.2,
      dividendYieldPercent: 1.45,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Long-term multi-year enterprise IT outsourcing, cloud migration, and managed services contracts billed via time-and-material and fixed-price models.',
      revenueSources: ['BFSI Technology Services', 'Consumer & Retail Platforms', 'Life Sciences & Healthcare IT'],
      majorSegments: ['Banking & Financial Services', 'Manufacturing & Hi-Tech', 'Communications & Media'],
      financialPerformance:
        'Steady operating margins with strong free cash flow generation and consistent dividend payouts in the illustrative dataset.',
      importantRisks: [
        'Slowdown in North American and European enterprise IT budgets',
        'Foreign exchange currency volatility (USD/EUR vs INR)',
        'Rapid shifts in AI automation pricing models',
      ],
    },
    history: buildAllTimeframes(3948.5, 3892.0, 2145800, 1),
  },
  {
    symbol: 'HDFCBANK',
    companyName: 'HDFC Bank Ltd.',
    exchange: 'NSE',
    sector: 'Banking & Finance',
    industry: 'Private Sector Banking',
    description:
      'One of India’s largest private sector banks offering retail banking, corporate lending, treasury services, and digital payments.',
    marketCapCr: 1312400,
    currentPrice: 1724.2,
    previousClose: 1708.5,
    high52W: 1880.0,
    low52W: 1426.8,
    volume: 14230400,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 19.6,
      eps: 87.97,
      revenueCr: 289500,
      netProfitCr: 66920,
      debtToEquity: null,
      roePercent: 16.4,
      dividendYieldPercent: 1.13,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Earns Net Interest Income (spread between deposit rates and loan yields) plus fee income from cards, payments, and wealth distribution.',
      revenueSources: ['Retail & Mortgage Lending', 'Corporate & MSME Loans', 'Transaction & Card Fees'],
      majorSegments: ['Retail Banking', 'Wholesale Banking', 'Treasury Operations'],
      financialPerformance:
        'Note: Debt-to-equity is marked unavailable because standard D/E ratios are not meaningful for deposit-taking banks.',
      importantRisks: [
        'Rising deposit competition compressing Net Interest Margins',
        'Credit cycle deterioration in unsecured retail lending',
        'Regulatory changes in liquidity and reserve requirements',
      ],
    },
    history: buildAllTimeframes(1724.2, 1708.5, 14230400, 2),
  },
  {
    symbol: 'RELIANCE',
    companyName: 'Reliance Industries Ltd.',
    exchange: 'BSE',
    sector: 'Energy & Conglomerate',
    industry: 'Oil-to-Chemicals, Retail & Telecom',
    description:
      'Diversified Indian conglomerate operating across refining & petrochemicals, digital telecom services, and organized omnichannel retail.',
    marketCapCr: 1864000,
    currentPrice: 1378.4,
    previousClose: 1391.2,
    high52W: 1608.8,
    low52W: 1217.0,
    volume: 9842100,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 26.8,
      eps: 51.43,
      revenueCr: 942000,
      netProfitCr: 69550,
      debtToEquity: 0.42,
      roePercent: 9.6,
      dividendYieldPercent: 0.38,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Combines cash-generative refining/petrochemical assets with consumer-facing telecom subscriptions and nationwide retail stores.',
      revenueSources: ['Oil-to-Chemicals (O2C)', 'Digital Telecom Subscriptions', 'Organized Retail'],
      majorSegments: ['Energy & Refining', 'Digital Services', 'Consumer Retail'],
      financialPerformance:
        'Large capital expenditure in green energy and 5G network expansion balanced by consumer business cash flows.',
      importantRisks: [
        'Global crude oil and refining margin fluctuations',
        'High ongoing capital expenditure in new energy projects',
        'Intense price competition in telecom and grocery retail',
      ],
    },
    history: buildAllTimeframes(1378.4, 1391.2, 9842100, 3),
  },
  {
    symbol: 'INFY',
    companyName: 'Infosys Ltd.',
    exchange: 'NSE',
    sector: 'Information Technology',
    industry: 'IT Services & Consulting',
    description:
      'Enterprise technology services company providing cloud, data analytics, and software engineering to global corporations.',
    marketCapCr: 768400,
    currentPrice: 1852.75,
    previousClose: 1829.1,
    high52W: 2006.45,
    low52W: 1358.35,
    volume: 6120500,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 27.5,
      eps: 67.37,
      revenueCr: 159800,
      netProfitCr: 27940,
      debtToEquity: 0.11,
      roePercent: 31.8,
      dividendYieldPercent: 2.05,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Delivers software engineering, cloud modernization, and AI-assisted enterprise workflows globally with an asset-light balance sheet.',
      revenueSources: ['Digital Transformation Projects', 'Core Application Maintenance', 'Enterprise Platforms'],
      majorSegments: ['Financial Services', 'Retail & CPG', 'Energy & Utilities'],
      financialPerformance:
        'Strong return on equity with minimal financial leverage and regular dividend distributions.',
      importantRisks: [
        'Client concentration and discretionary IT spend delays',
        'Talent attrition and wage inflation pressures',
        'Cross-currency exchange rate swings',
      ],
    },
    history: buildAllTimeframes(1852.75, 1829.1, 6120500, 4),
  },
  {
    symbol: 'ITC',
    companyName: 'ITC Ltd.',
    exchange: 'BSE',
    sector: 'Consumer Goods',
    industry: 'FMCG & Agribusiness',
    description:
      'Diversified fast-moving consumer goods company with packaged foods, personal care, paperboards, agribusiness, and legacy consumer categories.',
    marketCapCr: 589200,
    currentPrice: 472.6,
    previousClose: 468.9,
    high52W: 528.5,
    low52W: 399.35,
    volume: 11840000,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 28.1,
      eps: 16.82,
      revenueCr: 74200,
      netProfitCr: 20960,
      debtToEquity: 0.01,
      roePercent: 28.4,
      dividendYieldPercent: 2.91,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Uses high-margin cash flows from established categories to scale branded packaged foods, stationery, and personal care products.',
      revenueSources: ['Branded Packaged Foods', 'FMCG Personal Care', 'Paperboards & Agribusiness'],
      majorSegments: ['FMCG Products', 'Agribusiness', 'Paperboards & Packaging'],
      financialPerformance:
        'Virtually debt-free balance sheet with high dividend payout ratio and steady cash generation.',
      importantRisks: [
        'Excise duty and regulatory taxation changes',
        'Agricultural commodity price inflation impacting food margins',
        'Rural consumer demand slowdowns',
      ],
    },
    history: buildAllTimeframes(472.6, 468.9, 11840000, 5),
  },
  {
    symbol: 'SUNPHARMA',
    companyName: 'Sun Pharmaceutical Industries Ltd.',
    exchange: 'NSE',
    sector: 'Healthcare & Pharma',
    industry: 'Pharmaceuticals',
    description:
      'Specialty and generic pharmaceutical manufacturer operating across chronic therapies, dermatology, and global regulated markets.',
    marketCapCr: 438900,
    currentPrice: 1829.0,
    previousClose: 1844.5,
    high52W: 1960.35,
    low52W: 1377.2,
    volume: 1984300,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 39.2,
      eps: 46.66,
      revenueCr: 52100,
      netProfitCr: 11190,
      debtToEquity: 0.05,
      roePercent: 16.9,
      dividendYieldPercent: 0.74,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Manufactures branded domestic chronic medicines alongside high-margin specialty drugs in the US and emerging markets.',
      revenueSources: ['India Branded Formulations', 'Global Specialty Portfolio', 'US Generic Medicines'],
      majorSegments: ['Chronic Therapies', 'Specialty Dermatology', 'Active Pharmaceutical Ingredients'],
      financialPerformance:
        'Specialty portfolio expansion has supported operating margins and R&D reinvestment.',
      importantRisks: [
        'Regulatory plant inspections (USFDA / CDSCO compliance)',
        'Patent expiries and generic price erosion in export markets',
        'High R&D outlays without guaranteed clinical outcomes',
      ],
    },
    history: buildAllTimeframes(1829.0, 1844.5, 1984300, 6),
  },
  {
    symbol: 'MARUTI',
    companyName: 'Maruti Suzuki India Ltd.',
    exchange: 'NSE',
    sector: 'Automobile',
    industry: 'Passenger Vehicles',
    description:
      'India’s largest passenger vehicle manufacturer producing hatchbacks, sedans, SUVs, CNG, and hybrid/EV mobility platforms.',
    marketCapCr: 376500,
    currentPrice: 11975.0,
    previousClose: 12110.0,
    high52W: 13680.0,
    low52W: 10725.0,
    volume: 412500,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 26.2,
      eps: 457.06,
      revenueCr: 148600,
      netProfitCr: 14370,
      debtToEquity: 0.02,
      roePercent: 16.1,
      dividendYieldPercent: 1.04,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'High-volume domestic manufacturing and nationwide dealer service network spanning entry-level cars to SUVs and exports.',
      revenueSources: ['Domestic Passenger Vehicles', 'Export Vehicle Shipments', 'Spare Parts & Service'],
      majorSegments: ['Compact & Entry Cars', 'Utility Vehicles (SUV/MPV)', 'Exports'],
      financialPerformance:
        'Higher SUV mix improves average realization per vehicle despite cyclical auto demand.',
      importantRisks: [
        'Steel, aluminum, and semiconductor input cost spikes',
        'Rapid electric vehicle transition requiring heavy R&D capex',
        'Interest rate hikes increasing auto loan EMIs for buyers',
      ],
    },
    history: buildAllTimeframes(11975.0, 12110.0, 412500, 7),
  },
  {
    symbol: 'ZOMATO',
    companyName: 'Eternal Ltd. (Zomato)',
    exchange: 'BSE',
    sector: 'Consumer Tech',
    industry: 'Food Delivery & Quick Commerce',
    description:
      'Consumer internet platform operating online food delivery, quick-commerce dark stores, and B2B restaurant supply chains.',
    marketCapCr: 234800,
    currentPrice: 248.4,
    previousClose: 241.15,
    high52W: 304.7,
    low52W: 158.2,
    volume: 38450000,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 165.6,
      eps: 1.5,
      revenueCr: 19400,
      netProfitCr: 1320,
      debtToEquity: 0.04,
      roePercent: 6.2,
      dividendYieldPercent: null,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Earns marketplace commissions, delivery fees, and advertising revenue across food orders and rapid grocery fulfillment.',
      revenueSources: ['Food Delivery Marketplace', 'Quick Commerce Fulfillment', 'Restaurant Supply (Hyperpure)'],
      majorSegments: ['Food Delivery', 'Quick Commerce', 'Going-Out & Events'],
      financialPerformance:
        'High-growth consumer tech profile with elevated P/E multiple; dividend yield is unavailable as earnings are reinvested.',
      importantRisks: [
        'Aggressive dark-store expansion burning near-term cash',
        'Intense quick-commerce discount competition',
        'High valuation sensitivity to growth deceleration',
      ],
    },
    history: buildAllTimeframes(248.4, 241.15, 38450000, 8),
  },
  {
    symbol: 'ICICIBANK',
    companyName: 'ICICI Bank Ltd.',
    exchange: 'NSE',
    sector: 'Banking & Finance',
    industry: 'Private Sector Banking',
    description:
      'Leading private bank offering retail loans, SME credit, corporate banking, and digital wealth services across India.',
    marketCapCr: 924500,
    currentPrice: 1312.8,
    previousClose: 1299.4,
    high52W: 1362.35,
    low52W: 1048.1,
    volume: 10920000,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 19.8,
      eps: 66.3,
      revenueCr: 192400,
      netProfitCr: 46720,
      debtToEquity: null,
      roePercent: 18.2,
      dividendYieldPercent: 0.76,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Balances low-cost current and savings account deposits with diversified retail, SME, and corporate loan books.',
      revenueSources: ['Net Interest Income', 'Digital Banking & Card Fees', 'Treasury Income'],
      majorSegments: ['Retail Banking', 'Corporate Banking', 'Treasury'],
      financialPerformance:
        'Consistent asset quality metrics and ROE in the illustrative dataset; D/E is not applicable to banking entities.',
      importantRisks: [
        'Macroeconomic slowdown increasing non-performing assets (NPAs)',
        'Tight systemic liquidity pushing up funding costs',
        'Operational cybersecurity risks in digital banking',
      ],
    },
    history: buildAllTimeframes(1312.8, 1299.4, 10920000, 9),
  },
  {
    symbol: 'LT',
    companyName: 'Larsen & Toubro Ltd.',
    exchange: 'BSE',
    sector: 'Infrastructure',
    industry: 'Engineering & Construction',
    description:
      'Multinational EPC conglomerate executing heavy infrastructure, power transmission, defense engineering, and technology projects.',
    marketCapCr: 498200,
    currentPrice: 3624.0,
    previousClose: 3658.75,
    high52W: 3963.5,
    low52W: 3175.0,
    volume: 1742000,
    lastUpdated: DEMO_UPDATED,
    dataSource: DEMO_SOURCE,
    dataLabel: 'Educational Demo Data',
    metrics: {
      peRatio: 34.8,
      eps: 104.14,
      revenueCr: 238500,
      netProfitCr: 14310,
      debtToEquity: 1.18,
      roePercent: 15.6,
      dividendYieldPercent: 0.77,
      source: DEMO_SOURCE,
      reportingPeriod: 'FY2025-26 Illustrative',
    },
    research: {
      businessModel:
        'Bids for large multi-year government and private infrastructure contracts alongside subsidiary IT engineering services.',
      revenueSources: ['Infrastructure Projects', 'Energy & Hydrocarbon EPC', 'Hi-Tech Manufacturing & Defense'],
      majorSegments: ['Infrastructure', 'Energy Projects', 'IT & Technology Services'],
      financialPerformance:
        'Order book visibility drives multi-year revenue recognition with project-linked working capital needs.',
      importantRisks: [
        'Raw material cost overruns on fixed-price construction contracts',
        'Delays in government land acquisition or client payments',
        'Higher project financing debt during interest rate cycles',
      ],
    },
    history: buildAllTimeframes(3624.0, 3658.75, 1742000, 10),
  },
];
