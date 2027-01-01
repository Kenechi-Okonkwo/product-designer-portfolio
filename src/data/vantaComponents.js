// vantaComponents.js — categorized Figma component sets for the Vanta Business Design System section

const base = import.meta.env.BASE_URL
export const vantaComponentImg = filename =>
  `${base}assets/img/VantaBusiness/Components/${encodeURI(filename)}`

export const vantaBrandSwatches = [
  { name: 'Obsidian Ink', hex: '#141820', role: 'Primary cards, ripple hero & high-trust numerals', darkText: false },
  { name: 'Vanta Olive', hex: '#3E5236', role: 'Primary SME actions, active tabs & positive margins', darkText: false },
  { name: 'Alert Coral', hex: '#DF4320', role: 'Pending payments, out-of-stock & error feedback', darkText: false },
  { name: 'Warm Canvas', hex: '#F7F7F5', role: 'Calm operational surfaces & airy data tables', darkText: true },
]

export const vantaComponentCategories = [
  {
    id: 'kpis',
    shortLabel: 'Dashboard & KPIs',
    summary:
      'High-clarity financial summaries separating wallet balance, sales, margins, expenses, and pending collections at a glance.',
    items: [
      {
        file: 'Wallet Component.png',
        title: 'Wallet Balance Header',
        note: 'Two layout iterations pairing masked NGN balances, transaction history triggers, and Transfer / Deposit CTAs.',
        w: 1179,
        h: 323,
        span: 'full',
      },
      {
        file: 'Sales Card.png',
        title: 'Obsidian Sales Summary Card',
        note: 'Compact and expanded revenue cards carrying Vanta’s concentric ripple motif, sale price, and items sold.',
        w: 590,
        h: 591,
      },
      {
        file: 'Sales Cards.png',
        title: 'Profit & Volume KPI Stack',
        note: 'Total Sales, Gross Profit, Net Profit, and Products Sold cards with consistent growth pills.',
        w: 590,
        h: 747,
        tall: true,
      },
      {
        file: 'Sales Insights Card.png',
        title: 'Payment Channel Mix',
        note: 'Share-of-sales rows splitting Transfer (35%), Card (35%), Cash (10%), and Trade Credit (20%).',
        w: 590,
        h: 594,
      },
      {
        file: 'Insights.png',
        title: 'Expenses & Purchases Cards',
        note: 'Color-coded outflow summary blocks separating operating expenses from stock restock purchases.',
        w: 590,
        h: 423,
      },
      {
        file: 'Pending Payments.png',
        title: 'Pending Payments Alerts',
        note: 'Standard vs. high-urgency coral states surfacing unpaid customer balances and payment count.',
        w: 590,
        h: 441,
      },
    ],
  },
  {
    id: 'pos',
    shortLabel: 'POS & Stock',
    summary:
      'Fast counter-ready components for cart building, live percentage or flat discounts, promo badges, and shelf stock updates.',
    items: [
      {
        file: 'Add Discount.png',
        title: 'Discount Calculator Sheet',
        note: 'Three states toggling between Percentage and Flat NGN Amount with live Total vs. Discounted Total calculation.',
        w: 2009,
        h: 836,
        span: 'full',
      },
      {
        file: 'Product List.png',
        title: 'Inventory & Cart Line Items',
        note: 'Seven product row states covering standard stock, promo markdowns, 1 FREE promos, and Out of stock flags.',
        w: 590,
        h: 1098,
        tall: true,
      },
      {
        file: 'Add Quantity.png',
        title: 'Cart Quantity Stepper',
        note: 'Thumb-friendly unit adjustment sheet for rapid multi-item checkout.',
        w: 590,
        h: 554,
      },
      {
        file: 'Update Quantity.png',
        title: 'Restock Quantity Control',
        note: 'Batch stock update widget used when logging incoming supplier deliveries.',
        w: 590,
        h: 554,
      },
      {
        file: 'Dicount Type Selector.png',
        title: 'Discount Mode Switcher',
        note: 'Segmented pill toggling between percentage-off and flat NGN deductions.',
        w: 603,
        h: 246,
      },
      {
        file: 'Running Promo.png',
        title: 'Promo & Markdown Badge',
        note: 'High-visibility yellow Promo pill paired with struck-through original NGN price.',
        w: 177,
        h: 135,
      },
      {
        file: 'Add Discount-1.png',
        title: 'Inline Discount Trigger',
        note: 'Compact action chip attached directly inside the active cart.',
        w: 191,
        h: 60,
      },
    ],
  },
  {
    id: 'payments',
    shortLabel: 'Payments & Credit',
    summary:
      'Every payment rail Nigerian SMEs juggle daily — Cash, Card, Bank Transfer, and due-date Trade Credit with automated reminders.',
    items: [
      {
        file: 'Trade Credit.png',
        title: 'Trade Credit & Due Date',
        note: 'Collapsed and selected states revealing the due date field and automated customer reminder toggle.',
        w: 590,
        h: 615,
      },
      {
        file: 'Cash Payment-1.png',
        title: 'Cash Tender & Change States',
        note: 'Expanded cash entry variants helping counter staff verify amount received without mental math.',
        w: 591,
        h: 915,
        tall: true,
      },
      {
        file: 'Bank Transfer.png',
        title: 'Bank Transfer Option',
        note: 'Unselected and confirmed transfer payment cards for matching incoming alerts.',
        w: 590,
        h: 387,
      },
      {
        file: 'Card Payment.png',
        title: 'Card Payment Option',
        note: 'POS card selection states aligned with cash and transfer rails.',
        w: 590,
        h: 344,
      },
      {
        file: 'Cash Payment.png',
        title: 'Compact Cash Option',
        note: 'Resting and active selector rows for quick cash checkout.',
        w: 590,
        h: 335,
      },
      {
        file: 'Date Picked.png',
        title: 'Selected Due-Date Pill',
        note: 'Compact confirmed date chip used across credit terms and report filters.',
        w: 300,
        h: 138,
      },
    ],
  },
  {
    id: 'customers',
    shortLabel: 'Customers & Nav',
    summary:
      'Progressive customer capture, loyalty tier badges, and focused four-tab mobile navigation keeping core workflows one tap away.',
    items: [
      {
        file: 'Add New Customer.png',
        title: 'Progressive Customer Sheet',
        note: 'Quick name-only capture by default with an expandable Add More Details state for phone and email.',
        w: 1419,
        h: 899,
        span: 'full',
      },
      {
        file: 'Customer Card List.png',
        title: 'Customer Rows & Loyalty Tags',
        note: 'Selectable buyer rows with tier pills (Fresh Face, Blush Babe, Glow Getter, Radiant Royal, Glam Goddess).',
        w: 590,
        h: 930,
        tall: true,
      },
      {
        file: 'Nav.png',
        title: 'Bottom Navigation Bar',
        note: 'All four active tab states: Dashboard, Sales, Inventory, and Reports.',
        w: 650,
        h: 804,
        tall: true,
      },
      {
        file: 'Add Customer Sales.png',
        title: 'Inline Customer Attachment',
        note: 'Empty and attached buyer states shown inside the Make Sales flow.',
        w: 588,
        h: 246,
      },
      {
        file: 'Top Nav.png',
        title: 'Top App Header Bar',
        note: 'Clean header bar housing back navigation, screen title, and contextual actions.',
        w: 590,
        h: 96,
      },
    ],
  },
  {
    id: 'controls',
    shortLabel: 'Controls & Alerts',
    summary:
      'Foundational buttons, form fields, validation checklists, switches, and feedback banners keeping every interaction crisp and predictable.',
    items: [
      {
        file: 'Buttons Primary.png',
        title: 'Primary Action Buttons',
        note: 'Obsidian and olive filled CTA variants with disabled and active press states.',
        w: 590,
        h: 497,
      },
      {
        file: 'Buttons Secondary.png',
        title: 'Secondary Outlined Buttons',
        note: 'Low-emphasis outlined buttons for cancel, filter, and secondary flows.',
        w: 590,
        h: 132,
      },
      {
        file: 'Component 1.png',
        title: 'Success & Error Toast Banners',
        note: 'High-contrast olive confirmation ("Action completed · Got It") and coral error ("Try again") alerts.',
        w: 603,
        h: 309,
      },
      {
        file: 'Popup Alert.png',
        title: 'Confirmation Dialog',
        note: 'Two-action modal alert with distinct destructive/close coral and olive continue controls.',
        w: 480,
        h: 348,
      },
      {
        file: 'Input Form.png',
        title: 'Standard Text Inputs',
        note: 'Default, focused, filled, and helper states across onboarding and product forms.',
        w: 590,
        h: 276,
      },
      {
        file: 'Password Input.png',
        title: 'Password Field States',
        note: 'Masked and revealed password input variants.',
        w: 590,
        h: 276,
      },
      {
        file: 'Password Checker.png',
        title: 'Live Password Checklist',
        note: 'Real-time requirement validation guiding users through sign-up without guesswork.',
        w: 591,
        h: 417,
      },
      {
        file: 'Phone Number.png',
        title: 'Phone Number Input',
        note: 'Localized Nigerian phone input with country code prefix.',
        w: 590,
        h: 276,
      },
      {
        file: 'Gender Selector.png',
        title: 'Segmented Option Selector',
        note: 'Compact binary selector used during profile setup.',
        w: 300,
        h: 138,
      },
      {
        file: 'Switch.png',
        title: 'Settings Switch',
        note: 'On and off toggle states for reminders and notifications.',
        w: 137,
        h: 179,
      },
      {
        file: 'Toggle.png',
        title: 'Preference Toggle',
        note: 'Alternative toggle variant for business preferences.',
        w: 137,
        h: 186,
      },
      {
        file: 'Directional Arrows.png',
        title: 'Directional Icon Primitives',
        note: 'Consistent back, forward, and navigation chevron tokens.',
        w: 230,
        h: 108,
      },
    ],
  },
]

export const totalVantaComponentCount = vantaComponentCategories.reduce(
  (sum, cat) => sum + cat.items.length,
  0
)
