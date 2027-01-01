// vantaCaseStudy.js — problem-focused copy, feature flows, and verified screens for Vanta Business

const base = import.meta.env.BASE_URL
export const vantaAsset = relativePath =>
  `${base}assets/img/VantaBusiness/${relativePath.split('/').map(encodeURIComponent).join('/')}`

export const vantaMeta = [
  { label: 'Role', value: 'Product Designer' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Audience', value: 'Retail & Wholesale SMEs' },
  { label: 'Focus', value: 'Sales, Stock & Cash Flow' },
]

export const realWorldProblems = [
  {
    problem: 'End-of-day profit guesswork',
    solution:
      'Owners see revenue, cost of goods sold, expenses, and true net profit separated automatically — no more calculating margins on paper after closing.',
  },
  {
    problem: 'Credit sales slipping through the cracks',
    solution:
      'Repeat customers who buy now and pay later are logged under Trade Credit with a linked profile, exact balance, and clear payment due date.',
  },
  {
    problem: 'Slow, error-prone stock counts',
    solution:
      'Camera barcode scanning, sortable low-stock tables, and batch restock updates keep shelf quantities accurate in minutes instead of hours.',
  },
  {
    problem: 'Scattered transfer confirmations',
    solution:
      'Every incoming bank transfer records sender details, timestamps, and a copyable transaction reference tied directly back to the sale.',
  },
]

export const vantaHeroScreen = vantaAsset('Home-1.png')

export const vantaModules = [
  {
    id: 'sales',
    title: 'Sales & Checkout',
    shortDesc: 'Log multi-item sales, attach customers, and apply discounts without slowing the counter.',
    tag: 'Counter Flow',
    takeaway:
      'During busy hours, every extra tap costs a sale. Staff can attach a returning customer, apply percentage or flat-amount discounts live, and check the final total before taking payment.',
    screens: [
      {
        src: vantaAsset('Make Sales.png'),
        label: 'Fast Sale Entry',
        caption: 'Focused empty state puts customer tagging and discount controls right within thumb reach.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Make Sales-2.png'),
        label: 'Active Cart & Promo',
        caption: 'Inline promo badges, item counts, and deducted discount (−₦5,000) above a pinned Continue CTA.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Add Discount-2.png'),
        label: 'Discount Calculator',
        caption: 'Bottom-sheet toggle between percentage and flat amount with live total preview.',
        mode: 'sheet',
        backdropSrc: vantaAsset('Make Sales-2.png'),
      },
      {
        src: vantaAsset('Add Customer.png'),
        label: 'Customer Directory',
        caption: 'Searchable customer profiles with loyalty tags keep receipts and credit history connected.',
        mode: 'standard',
      },
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory & Restock',
    shortDesc: 'Real-time product counts, categories, and quick camera barcode entry.',
    tag: 'Stock Control',
    takeaway:
      'Spreadsheets quickly drift out of sync with the shelf. The inventory hub surfaces total products, categories, and a live log showing exactly who updated stock or prices and when.',
    screens: [
      {
        src: vantaAsset('Inventory Dashboard.png'),
        label: 'Inventory Hub',
        caption: 'At-a-glance product and category counts paired with a live staff change log.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Create/Create New Product.png'),
        label: 'Barcode-First Entry',
        caption: 'Camera barcode scan cuts manual typing when adding cost price, sale price, and units.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Product List.png'),
        label: 'Sortable Stock Table',
        caption: 'Sortable Product, Quantity, and NGN Price columns help spot running-low items fast.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Create/Update Stock-1.png'),
        label: 'Batch Stock Update',
        caption: 'Update multiple restocked products in one pass whenever a new delivery arrives.',
        mode: 'standard',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments & Credit',
    shortDesc: 'Cash, card, bank transfer matching, and due-date trade credit.',
    tag: 'Cash Flow',
    takeaway:
      'Real retail sales rarely happen through one payment rail. Vanta supports cash, card, transfers, and trade credit with due dates — keeping wallet activity and sales records reconciled.',
    screens: [
      {
        src: vantaAsset('Select Payment Method-3.png'),
        label: 'Checkout & Credit Terms',
        caption: 'Itemized summary paired with Cash, Card, Bank Transfer, and Trade Credit due dates.',
        mode: 'scrollable',
      },
      {
        src: vantaAsset('Transaction History List.png'),
        label: 'Wallet Ledger',
        caption: 'Color-coded inflows (green) and restock outflows (coral) with instant search and filters.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Transaction Detail Credit.png'),
        label: 'Transfer Detail',
        caption: 'Sender bank, copyable transaction ID, issue reporting, and direct Update Sales action.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Deposit Options.png'),
        label: 'Wallet Funding',
        caption: 'Simple top-up choices between bank transfer and card payment.',
        mode: 'standard',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Profit & Reports',
    shortDesc: 'Plain-language revenue, COGS, expense, and payment mix breakdowns.',
    tag: 'Business Insights',
    takeaway:
      'High daily sales do not guarantee profit. Every report breaks down top-line numbers into payment channels, cost of goods sold, and operating expenses so owners know what they actually earned.',
    showPaymentMix: true,
    screens: [
      {
        src: vantaAsset('Sales Dashboard.png'),
        label: 'Sales Overview',
        caption: 'Date-scoped cards uniting Total Sales, Gross Profit, Net Profit, and Units Sold.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Total Sales.png'),
        label: 'Sales Breakdown',
        caption: 'Scrollable split across Transfer, Card, Cash, and Credit above itemized sales receipts.',
        mode: 'scrollable',
      },
      {
        src: vantaAsset('Gross Profit.png'),
        label: 'Gross Profit & Margin',
        caption: 'Revenue vs. cost of goods sold with margin percentage and top-earning products.',
        mode: 'standard',
      },
      {
        src: vantaAsset('Net Profit.png'),
        label: 'Net Profit Clarity',
        caption: 'Factors in operating expenses so owners see real take-home performance.',
        mode: 'standard',
      },
    ],
  },
]

// Exact sample breakdown shown inside Total Sales.png
export const paymentMixSample = [
  { label: 'Bank Transfer', percent: 35, amount: '₦100,000', color: '#151922' },
  { label: 'Card', percent: 35, amount: '₦100,000', color: '#3E5236' },
  { label: 'Trade Credit', percent: 20, amount: '₦60,000', color: '#DF4320' },
  { label: 'Cash', percent: 10, amount: '₦40,000', color: '#9BA696' },
]

export const featureHighlights = [
  {
    title: 'Multi-item counter checkout',
    description: 'Build carts quickly with inline promo badges, live item totals, and flat or percentage discounts.',
  },
  {
    title: 'Customer profiles & loyalty tags',
    description: 'Attach repeat buyers to sales so receipts, order history, and unpaid balances stay organized.',
  },
  {
    title: 'Barcode scanning & bulk restock',
    description: 'Scan items with the phone camera or update incoming deliveries across multiple products at once.',
  },
  {
    title: 'Staff stock & price audit log',
    description: 'See exactly who edited inventory counts or updated prices and how recently it happened.',
  },
  {
    title: 'Cash, card, transfer & trade credit',
    description: 'Accept everyday payment methods and set clear payment due dates on credit sales.',
  },
  {
    title: 'In-app wallet & transfer matching',
    description: 'Review inflows and outflows with sender details, copyable references, and quick sales linking.',
  },
  {
    title: 'Gross & net profit breakdowns',
    description: 'Move past raw sales totals to see margins, operating costs, and top-performing products.',
  },
  {
    title: 'Role-aware navigation drawer',
    description: 'Keep daily counter tasks up front while organizing Expenses, Receipts, Invoices, Receivables, and Payables by role.',
  },
]

export const foundationTriad = [
  {
    src: vantaAsset('Flash One.png'),
    label: 'Onboarding Identity',
    caption: 'Concentric ripple motif introduces Vanta’s calm, confident visual language before sign-in.',
    mode: 'standard',
  },
  {
    src: vantaAsset('Home.png'),
    label: 'Full Dashboard Scroll',
    caption: 'Scroll inside to see Sales, Purchases, Expenses, and Pending Payments (10 payments) in one feed.',
    mode: 'scrollable',
  },
  {
    src: vantaAsset('Side Sheet-2.png'),
    label: 'Role-Aware Navigation',
    caption: 'Side drawer highlights the active business, Accountant role, and secondary bookkeeping tools.',
    mode: 'drawer',
    backdropSrc: vantaAsset('Home-1.png'),
  },
]
