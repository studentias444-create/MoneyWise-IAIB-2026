import { AcademyModule } from '../types/investLab';

export const INVESTLAB_ACADEMY_MODULES: AcademyModule[] = [
  {
    id: 'mod-1',
    number: 1,
    title: 'Stock Market Basics',
    description: 'Understand ownership, exchanges, price movement, and how companies go public.',
    lessons: [
      {
        id: 'm1-l1',
        title: 'What Is a Stock & How Shares Work',
        summary: 'Learn what owning a share actually represents and why share prices move.',
        explanation: [
          'A stock (or share) represents a tiny slice of fractional ownership in a company. If a business divides its ownership into 1,00,000 shares and you hold 100 shares, you own 0.1% of that business.',
          'Share prices fluctuate every market day based on supply and demand—shaped by company earnings, future growth expectations, interest rates, and investor sentiment.',
          'Shareholders can earn returns in two ways: capital appreciation (if the share price rises above your buy price) and dividends (cash shared from profits, though dividends are never guaranteed).',
        ],
        fictionalExample: {
          company: 'Suraj Solar Tech (Fictional)',
          scenario:
            'Suraj Solar Tech has 10,000 shares priced at ₹100 each. After winning a major factory contract, expected profits rise and buyers are willing to pay ₹115 per share. An owner of 10 shares sees their holding value move from ₹1,000 to ₹1,150—while knowing prices can also fall if contracts are delayed.',
        },
        keyTakeaways: [
          'Buying a share makes you a partial owner, not a guaranteed lender.',
          'Share prices move daily based on buyer demand vs seller supply.',
          'Returns are never guaranteed; prices can go below what you paid.',
        ],
        quiz: {
          question: 'What does owning 50 shares of a company represent?',
          options: [
            'A guaranteed fixed interest loan to the company',
            'Fractional ownership in the business and its future profits or losses',
            'A government-insured savings deposit',
          ],
          correctIndex: 1,
          explanation:
            'Shares represent equity ownership in a business. Unlike fixed deposits, neither principal nor returns are guaranteed.',
        },
      },
      {
        id: 'm1-l2',
        title: 'Stock Exchanges & IPO Fundamentals',
        summary: 'How NSE/BSE marketplaces work and what happens during an Initial Public Offering.',
        explanation: [
          'A stock exchange—such as the National Stock Exchange (NSE) or Bombay Stock Exchange (BSE) in India—is a regulated marketplace where buyers and sellers trade listed company shares transparently.',
          'An Initial Public Offering (IPO) is the first time a private company sells shares to the public in the primary market to raise money for expansion, debt repayment, or early investor exits.',
          'After the IPO, shares trade between investors on the secondary market (NSE/BSE), where the company no longer receives cash from each daily trade.',
        ],
        fictionalExample: {
          company: 'Deccan Roasters Ltd. (Fictional)',
          scenario:
            'Deccan Roasters wants ₹50 crore to build a new roasting plant. It launches an IPO to sell new shares directly to investors. Once listed on NSE and BSE, investors trade those shares among themselves on the exchange.',
        },
        keyTakeaways: [
          'Exchanges like NSE and BSE provide transparent price discovery and settlement rules.',
          'IPOs raise capital for the company in the primary market.',
          'Daily share trading happens between investors in the secondary market.',
        ],
        quiz: {
          question: 'When you buy a listed stock on NSE on a normal trading day, who receives your money?',
          options: [
            'The company CEO directly',
            'Another investor or institution selling those shares',
            'The stock exchange keeps it as profit',
          ],
          correctIndex: 1,
          explanation:
            'Secondary market trades happen between buyers and sellers. The company only raises money directly when issuing new shares (such as in an IPO).',
        },
      },
    ],
  },
  {
    id: 'mod-2',
    number: 2,
    title: 'Fundamental Analysis',
    description: 'Read revenue, profit, EPS, P/E ratio, ROE, and debt-to-equity with clarity.',
    lessons: [
      {
        id: 'm2-l1',
        title: 'Revenue, Net Profit & EPS',
        summary: 'Separate total sales from actual earnings left per share.',
        explanation: [
          'Revenue (top line) is the total money a business earns from selling products or services before deducting expenses.',
          'Net Profit (bottom line) is what remains after subtracting raw materials, salaries, rent, interest, and taxes. High revenue means little if costs eat all the profit.',
          'Earnings Per Share (EPS) divides Net Profit by the total number of shares—showing how much profit belongs to each individual share.',
        ],
        fictionalExample: {
          company: 'Kaveri Notebooks Ltd. (Fictional)',
          scenario:
            'Kaveri Notebooks records ₹50 crore in annual revenue and ₹5 crore in net profit across 1 crore shares. Its EPS is ₹5 per share (₹5 crore ÷ 1 crore shares).',
        },
        keyTakeaways: [
          'Revenue measures scale; Net Profit measures actual profitability.',
          'EPS puts company profit on a per-share basis so investors can compare.',
          'Growing revenue with shrinking profit often signals rising costs.',
        ],
        quiz: {
          question: 'If a company earns ₹20 crore net profit and has 2 crore shares, what is its EPS?',
          options: ['₹10 per share', '₹20 per share', '₹40 per share'],
          correctIndex: 0,
          explanation: 'EPS = Net Profit ÷ Total Shares = ₹20 crore ÷ 2 crore = ₹10 per share.',
        },
      },
      {
        id: 'm2-l2',
        title: 'P/E Ratio, ROE & Debt-to-Equity',
        summary: 'Evaluate valuation, capital efficiency, and financial leverage safely.',
        explanation: [
          'The Price-to-Earnings (P/E) ratio divides Share Price by EPS. A P/E of 20 means investors pay ₹20 for every ₹1 of annual earnings. A high P/E can mean high expected growth—or an expensive stock.',
          'Return on Equity (ROE) measures how efficiently a company generates net profit using shareholders’ equity (Net Profit ÷ Shareholders’ Equity).',
          'Debt-to-Equity (D/E) compares borrowed debt to shareholders’ equity. Lower debt generally provides a wider safety buffer during economic slowdowns, though normal levels vary by industry.',
        ],
        fictionalExample: {
          company: 'Narmada Pumps vs. Metro Rails (Fictional)',
          scenario:
            'Narmada Pumps trades at ₹300 with an EPS of ₹15 (P/E = 20), ROE of 22%, and D/E of 0.15. Metro Rails has D/E of 2.4, meaning a larger share of its profits goes toward interest payments if sales dip.',
        },
        keyTakeaways: [
          'Always compare P/E ratios against peers in the same industry and earnings growth.',
          'High ROE shows efficient use of shareholder capital, especially when debt is low.',
          'High Debt-to-Equity increases risk when interest rates rise or revenues fall.',
        ],
        quiz: {
          question: 'A stock trades at ₹240 with an EPS of ₹12. What is its P/E ratio?',
          options: ['12', '20', '28.8'],
          correctIndex: 1,
          explanation: 'P/E Ratio = Share Price ÷ EPS = 240 ÷ 12 = 20.',
        },
      },
    ],
  },
  {
    id: 'mod-3',
    number: 3,
    title: 'Investing Principles',
    description: 'Master compounding, diversification, index funds, mutual funds, and asset allocation.',
    lessons: [
      {
        id: 'm3-l1',
        title: 'Long-Term Investing & Compounding',
        summary: 'See how time and reinvested returns work together over years.',
        explanation: [
          'Long-term investing focuses on owning strong businesses for 5+ years rather than trying to predict daily price swings.',
          'Compounding happens when your returns earn returns of their own over time. Even modest, steady annual growth accelerates noticeably in later years.',
          'Short-term market drops are normal; panic selling locks in temporary losses and interrupts compounding.',
        ],
        fictionalExample: {
          company: 'Ananya’s Student SIP Example (Fictional)',
          scenario:
            'Investing ₹1,000/month at an illustrative 10% annual return grows primarily from contributions in years 1–3, but by year 15 compounded returns make up a substantial share of the total corpus. Note: actual market returns fluctuate year by year and are never fixed.',
        },
        keyTakeaways: [
          'Starting early gives compounding more years to work.',
          'Equity returns are uneven year to year, not a straight line.',
          'Patience and consistent saving matter more than guessing short-term tops.',
        ],
        quiz: {
          question: 'Why does starting to invest earlier make a big difference in compounding?',
          options: [
            'Because exchanges give bonus shares to young investors',
            'Because returns have more years to generate returns on top of past returns',
            'Because stock prices never fall over long periods',
          ],
          correctIndex: 1,
          explanation:
            'Compounding grows exponentially with time as reinvested gains generate additional gains, though market risk still exists.',
        },
      },
      {
        id: 'm3-l2',
        title: 'Diversification, Index Funds & Asset Allocation',
        summary: 'Spread risk across companies, sectors, and asset classes.',
        explanation: [
          'Diversification means spreading investments across different companies and sectors so one struggling business does not derail your entire portfolio.',
          'Mutual Funds pool money from many investors managed by professionals. Index Funds (like a NIFTY 50 index fund) passively track a broad market basket at low cost.',
          'Asset Allocation balances equities (higher growth potential, higher volatility) with safer fixed-income or cash savings (lower volatility) based on your goal timeline.',
        ],
        fictionalExample: {
          company: 'Harish Apparel vs. Broad Basket (Fictional)',
          scenario:
            'An investor putting 100% into Harish Apparel loses 35% when cotton prices surge. Another investor splitting across Healthcare, IT, Banking, and an Index Fund limits the impact of any single sector slump.',
        },
        keyTakeaways: [
          'Never put all savings for a near-term goal into a single stock.',
          'Index funds offer instant broad diversification at low fees.',
          'Match asset allocation to your time horizon—short-term needs belong in cash/savings.',
        ],
        quiz: {
          question: 'Which approach best reduces the risk of one company failing?',
          options: [
            'Putting 100% of your money into your favorite brand',
            'Diversifying across multiple uncorrelated sectors or a broad index fund',
            'Checking stock prices every five minutes',
          ],
          correctIndex: 1,
          explanation:
            'Diversification limits single-company risk, though broad market risk still applies.',
        },
      },
    ],
  },
  {
    id: 'mod-4',
    number: 4,
    title: 'Risk Management',
    description: 'Identify market risk, business risk, volatility, liquidity, inflation, and drawdowns.',
    lessons: [
      {
        id: 'm4-l1',
        title: 'Market Risk, Business Risk & Volatility',
        summary: 'Distinguish broad market swings from company-specific problems.',
        explanation: [
          'Market Risk is the chance that the entire stock market declines due to recessions, interest rate hikes, or global shocks—affecting almost all stocks together.',
          'Business Risk is specific to one company or sector, such as losing a key customer, poor management, or obsolete technology.',
          'Volatility measures how sharply a stock’s price swings up and down. High volatility means wider short-term gains and losses.',
        ],
        fictionalExample: {
          company: 'Vayu Airlines (Fictional)',
          scenario:
            'Even when the overall NIFTY index rises 5%, Vayu Airlines drops 22% due to rising jet fuel costs and grounded planes—a classic example of company and sector business risk.',
        },
        keyTakeaways: [
          'Diversification reduces business risk, not overall market risk.',
          'High volatility requires emotional discipline and longer holding horizons.',
          'Never invest emergency funds or tuition money needed next month in equities.',
        ],
        quiz: {
          question: 'Which risk affects nearly all stocks at once during an economic downturn?',
          options: ['Business risk', 'Market risk', 'Liquidity risk'],
          correctIndex: 1,
          explanation:
            'Market (systematic) risk impacts the broader market simultaneously and cannot be eliminated just by holding more stocks.',
        },
      },
      {
        id: 'm4-l2',
        title: 'Liquidity, Inflation & Drawdowns',
        summary: 'Understand why cash access, purchasing power, and loss math matter.',
        explanation: [
          'Liquidity is how quickly an investment can be sold at a fair price without big discounts. Large-cap stocks are usually liquid; thinly traded small stocks can be hard to exit.',
          'Inflation erodes purchasing power over time: if inflation is 6% and cash earns 3%, real purchasing power shrinks.',
          'Drawdown math is asymmetric: a 50% drop from ₹100 to ₹50 requires a 100% gain (from ₹50 back to ₹100) just to break even!',
        ],
        fictionalExample: {
          company: 'Sagar SmallCap Co. (Fictional)',
          scenario:
            'A ₹1,000 investment in Sagar SmallCap falls 50% to ₹500. Even if it later rises 50%, it only reaches ₹750—still 25% below the starting value.',
        },
        keyTakeaways: [
          'Protect against deep drawdowns by sizing positions prudently.',
          'Check trading volume before buying lesser-known stocks.',
          'Keeping 100% in idle cash carries silent inflation risk over long periods.',
        ],
        quiz: {
          question: 'If a stock drops 50% from ₹200 to ₹100, what percentage gain is needed to return to ₹200?',
          options: ['50%', '75%', '100%'],
          correctIndex: 2,
          explanation: 'Recovering from ₹100 back to ₹200 requires adding ₹100 on a ₹100 base, which is a 100% gain.',
        },
      },
    ],
  },
  {
    id: 'mod-5',
    number: 5,
    title: 'Financial Decision-Making',
    description: 'Master opportunity cost, avoiding emotional trades, and spotting scams.',
    lessons: [
      {
        id: 'm5-l1',
        title: 'Opportunity Cost & Avoiding Emotional Decisions',
        summary: 'Compare alternatives rationally instead of chasing FOMO or panic.',
        explanation: [
          'Opportunity Cost is what you give up when choosing one option over the next best alternative—such as locking cash in a speculative stock instead of paying off high-interest debt.',
          'Emotional biases like FOMO (Fear Of Missing Out) push beginners to buy after prices have already surged, while panic pushes them to sell at market bottoms.',
          'Written checklists and clear financial goals prevent impulsive decisions.',
        ],
        fictionalExample: {
          company: 'HypeCoin / Trendy Motors (Fictional)',
          scenario:
            'After Trendy Motors jumps 40% in two weeks on social media buzz, Rohan buys with his textbook budget out of FOMO. When hype cools and the stock drops 25%, he is forced to sell at a loss to pay college fees.',
        },
        keyTakeaways: [
          'Always ask: "What else could this rupee do—emergency fund, debt payoff, or goal savings?"',
          'Never buy solely because a price recently went up quickly.',
          'Separate short-term spending money from long-term investment capital.',
        ],
        quiz: {
          question: 'What is "opportunity cost" in personal finance?',
          options: [
            'The brokerage fee charged on an order',
            'The value of the next-best alternative you give up when choosing an option',
            'The tax paid on capital gains',
          ],
          correctIndex: 1,
          explanation:
            'Opportunity cost represents the benefit you forego by choosing one financial decision over another.',
        },
      },
      {
        id: 'm5-l2',
        title: 'Recognizing Scams & Misleading Claims',
        summary: 'Spot red flags like guaranteed double-your-money tips and fake groups.',
        explanation: [
          'Any scheme promising "guaranteed 20% monthly returns," "zero risk," or "100% sure-shot intraday tips" is a major red flag. Real stock markets always carry risk.',
          'Watch out for pump-and-dump messages on messaging apps, fake celebrity endorsements, and unregistered tipsters asking for upfront fees or account passwords.',
          'Always verify financial intermediaries through official regulators such as SEBI before trusting any platform or advisor.',
        ],
        fictionalExample: {
          company: 'QuickDouble Tips Channel (Fictional Scam)',
          scenario:
            'A group claims "Send ₹5,000 today, get ₹15,000 guaranteed by Friday using our secret algorithm." In reality, scammers either vanish with the money or manipulate thinly traded penny stocks while victims hold the losses.',
        },
        keyTakeaways: [
          'Guaranteed high returns with zero risk do not exist in regulated equity markets.',
          'Never share OTPs, passwords, or transfer money to personal UPI IDs for "trading pools."',
          'Verify registrations independently on official SEBI / exchange portals.',
        ],
        quiz: {
          question: 'Which statement is the clearest red flag of an investment scam?',
          options: [
            '"Equity investments are subject to market risks."',
            '"Guaranteed 30% monthly profit with zero risk — limited seats!"',
            '"Read the company’s annual report before investing."',
          ],
          correctIndex: 1,
          explanation:
            'No legitimate stock market investment can guarantee high fixed monthly profits with zero risk.',
        },
      },
    ],
  },
];
