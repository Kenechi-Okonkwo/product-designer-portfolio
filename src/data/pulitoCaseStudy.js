// pulitoCaseStudy.js — verified screen selections, copy, and links for the Pulito dual-app case study

const base = import.meta.env.BASE_URL
export const pulitoAsset = relativePath =>
  `${base}assets/img/Pulito/${relativePath.split('/').map(encodeURIComponent).join('/')}`

export const pulitoLinks = {
  website: 'https://www.getpulito.com/',
  vendorPlayStore: 'https://play.google.com/store/apps/details?id=com.safeboxx.pulitovendor',
}

export const pulitoMeta = [
  { label: 'Role', value: 'Product Designer (2 Apps)' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Market', value: 'Lagos, Nigeria' },
  { label: 'Status', value: 'Live on App Store & Play Store' },
]

export const consumerHeroScreen = pulitoAsset('Consumer/Home _Dry Cleaning.png')
export const vendorHeroScreen = pulitoAsset('Vendor/New Order.png')

export const consumerGroups = [
  {
    id: 'discover',
    title: 'Discover & Filter Locally',
    summary:
      'Customers switch cleanly between Dry Cleaning and Car Wash services, then sort vetted Lagos providers by proximity, rating, price, or turnaround time.',
    screens: [
      {
        src: pulitoAsset('Consumer/Home _Dry Cleaning.png'),
        label: 'Dry Cleaning Feed',
        caption: 'Vetted laundries upfront with neighborhood, rating, and 48H delivery promise.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Consumer/Home _Car Wash.png'),
        label: 'Car Wash Discovery',
        caption: 'Same marketplace template adapts cleanly to mobile wash and detailing providers.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Consumer/Home _ Search.png'),
        label: 'Smart Filter Sheet',
        caption: 'Bottom-sheet sorting for Recommended, Nearest, Highest Rating, Cheapest, or Fastest.',
        mode: 'sheet',
        backdropSrc: pulitoAsset('Consumer/Home _Dry Cleaning.png'),
      },
    ],
  },
  {
    id: 'book',
    title: 'Build Orders & Lock Clear Pricing',
    summary:
      'Item-level pricing removes the back-and-forth guessing common in informal laundry. Customers schedule pickup and drop-off dates before paying.',
    screens: [
      {
        src: pulitoAsset('Consumer/Vendor Detail _Items Selected.png'),
        label: 'Itemized Catalogue',
        caption: 'Live item count and NGN subtotal pinned to a forest-green action bar.',
        mode: 'scrollable',
      },
      {
        src: pulitoAsset('Consumer/Setup Pickup & Delivery-2.png'),
        label: 'Pickup & Delivery',
        caption: 'Explicit address, date, time, and Instant Pickup toggle for Lagos logistics.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Consumer/Order Summary.png'),
        label: 'Transparent Checkout',
        caption: 'Full breakdown — subtotal, pickup & delivery fee, VAT, and care notes — before payment.',
        mode: 'scrollable',
      },
    ],
  },
  {
    id: 'track',
    title: 'Pay Securely & Track Every Handoff',
    summary:
      'Local payment rails (Paystack and Flutterwave) pair with an 8-stage timeline so customers always know where their clothes are.',
    screens: [
      {
        src: pulitoAsset('Consumer/Select payment method.png'),
        label: 'Local Payment Sheet',
        caption: 'Fast, familiar checkout via Paystack or Flutterwave with exact payable total.',
        mode: 'sheet',
        backdropSrc: pulitoAsset('Consumer/Order Summary.png'),
      },
      {
        src: pulitoAsset('Consumer/Order Status/Order Stutus _Ongoing.png'),
        label: 'Live 8-Stage Timeline',
        caption: 'Every handoff timestamped from Scheduled through Washing and Out for Delivery.',
        mode: 'scrollable',
      },
      {
        src: pulitoAsset('Consumer/Order Status/Order Stutus _Completed.png'),
        label: 'Delivery Confirmation',
        caption: 'Pickup and drop-off proof links paired with a one-tap Received confirmation.',
        mode: 'scrollable',
      },
    ],
  },
]

export const vendorGroups = [
  {
    id: 'triage',
    title: 'Incoming Queue & Fast Triage',
    summary:
      'Laundry owners act on time-sensitive requests immediately — reviewing item counts, due dates, and payout totals before accepting.',
    screens: [
      {
        src: pulitoAsset('Vendor/New Order.png'),
        label: 'Incoming Orders',
        caption: 'High-contrast Accept and Reject controls right on each order card for rapid triage.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/New Order Details.png'),
        label: 'Order Request Detail',
        caption: 'Itemized garment list, customer name, pickup date, and delivery deadline in one view.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/Out For Pickup Details.png'),
        label: 'Pickup Handoff',
        caption: 'Single primary action (Received) confirms garments arrived safely at the shop.',
        mode: 'standard',
      },
    ],
  },
  {
    id: 'fulfill',
    title: 'Fulfillment & Business Controls',
    summary:
      'Status updates push straight to the customer timeline while availability toggles, turnaround slots, and service menus stay under the owner’s control.',
    screens: [
      {
        src: pulitoAsset('Vendor/Order Ongoing Details.png'),
        label: 'Active Processing',
        caption: 'Focused Order Ready trigger advances the customer status without extra navigation.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/Services _ Vendor.png'),
        label: 'Service Categories',
        caption: 'Structured menus across Wash & Fold, Wash & Iron, Iron Only, and Special Services.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/Items.png'),
        label: 'Per-Item Pricing',
        caption: 'Localized garment list (including Senator Up and Down) with clear editable NGN rates.',
        mode: 'standard',
      },
    ],
  },
  {
    id: 'earn',
    title: 'Availability, Payouts & Reputation',
    summary:
      'Vendors decide when they are open, configure turnaround windows, track pending vs. paid settlements, and build trust through verified reviews.',
    screens: [
      {
        src: pulitoAsset('Vendor/Home _Vendor-1.png'),
        label: 'Operations Hub',
        caption: 'Open/Closed toggle, live wallet balance, and color-coded order status counts.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/Payouts.png'),
        label: 'Payout Ledger',
        caption: 'Clear Pending vs. Paid status indicators with sortable order-level settlements.',
        mode: 'standard',
      },
      {
        src: pulitoAsset('Vendor/Profile Business Operation-1.png'),
        label: 'Hours & Turnaround',
        caption: 'Custom operating windows (e.g., 24h, 48h, 3 days, 1 week) prevent overbooking.',
        mode: 'standard',
      },
    ],
  },
]

export const pairedComparisons = [
  {
    id: 'pair-order',
    title: 'Order Created vs. Incoming Request',
    insight:
      'The customer reviews itemized totals, fees, VAT, and care notes before paying. The vendor sees the exact same order restructured for an instant Accept / Reject decision.',
    customer: {
      src: pulitoAsset('Consumer/Order Summary.png'),
      label: 'Customer · Checkout Summary',
      mode: 'scrollable',
    },
    vendor: {
      src: pulitoAsset('Vendor/New Order Details.png'),
      label: 'Vendor · New Order Details',
      mode: 'standard',
    },
  },
  {
    id: 'pair-catalogue',
    title: 'Browsing Services vs. Managing Menus',
    insight:
      'Consumer cards optimize for fast quantity tapping and a running subtotal; vendor lists optimize for inventory clarity and rapid rate updates.',
    customer: {
      src: pulitoAsset('Consumer/Vendor Detail _Items Selected.png'),
      label: 'Customer · Catalogue Selection',
      mode: 'scrollable',
    },
    vendor: {
      src: pulitoAsset('Vendor/Services _ Vendor.png'),
      label: 'Vendor · Service Management',
      mode: 'standard',
    },
  },
  {
    id: 'pair-progress',
    title: 'Live Tracking vs. Shop Fulfillment',
    insight:
      'One shared state machine powers both screens: when the shop taps Order Ready, the customer’s timeline updates without phone calls or guesswork.',
    customer: {
      src: pulitoAsset('Consumer/Order Status/Order Stutus _Ongoing.png'),
      label: 'Customer · 8-Stage Timeline',
      mode: 'scrollable',
    },
    vendor: {
      src: pulitoAsset('Vendor/Order Ongoing Details.png'),
      label: 'Vendor · Ongoing Order',
      mode: 'standard',
    },
  },
  {
    id: 'pair-reviews',
    title: 'Shared Trust & Reputation',
    insight:
      'Identical rating language on both sides turns reliable turnaround and careful garment handling into measurable repeat demand for local laundries.',
    customer: {
      src: pulitoAsset('Consumer/Vendor Detail _Reviews.png'),
      label: 'Customer · Vendor Reviews',
      mode: 'standard',
    },
    vendor: {
      src: pulitoAsset('Vendor/Reviews.png'),
      label: 'Vendor · Shop Reputation',
      mode: 'standard',
    },
  },
]

export const orderLifecycle = [
  {
    id: 'scheduled',
    label: 'Scheduled',
    owner: 'Customer',
    customerSees: 'Order confirmation logged with exact pickup date, time, care note, and NGN receipt.',
    vendorSees: 'Order awaits confirmation once queued into the shop’s incoming request list.',
  },
  {
    id: 'accepted',
    label: 'Accepted',
    owner: 'Vendor',
    customerSees: 'Status flips from waiting to Order Accepted, reassuring the customer a shop committed.',
    vendorSees: 'Owner taps Accept after checking garment count and promised delivery date.',
  },
  {
    id: 'picked-up',
    label: 'Picked Up',
    owner: 'Rider',
    customerSees: 'Timestamped pickup milestone with a View Details link for handover accountability.',
    vendorSees: 'Order moves into Out for Pickup so the shop can expect incoming garments.',
  },
  {
    id: 'at-vendor',
    label: 'At Vendor',
    owner: 'Vendor',
    customerSees: 'Delivered to Vendor confirms garments safely reached the chosen laundry.',
    vendorSees: 'Shop taps Received to verify item count and transition the ticket to active work.',
  },
  {
    id: 'washing',
    label: 'Washing',
    owner: 'Vendor',
    customerSees: 'Clear in-progress indicator so customers know cleaning is underway without calling.',
    vendorSees: 'Ticket lives in the Ongoing queue with special fabric notes prominently attached.',
  },
  {
    id: 'ready',
    label: 'Ready',
    owner: 'Vendor',
    customerSees: 'Garments are cleaned, packed, and waiting for rider dispatch back to the doorstep.',
    vendorSees: 'Owner taps Order Ready — completing shop work and alerting logistics.',
  },
  {
    id: 'out-delivery',
    label: 'Out for Delivery',
    owner: 'Rider',
    customerSees: 'Return leg is live, letting the customer plan to receive clean items on time.',
    vendorSees: 'Ticket shifts out of active bench work into Out for Delivery tracking.',
  },
  {
    id: 'delivered',
    label: 'Delivered',
    owner: 'Customer',
    customerSees: 'One-tap Received confirmation closes the loop and unlocks vendor rating.',
    vendorSees: 'Order moves to Completed and queues the corresponding payout ledger entry.',
  },
]

export const designSystemRows = [
  {
    dimension: 'Primary Job',
    customer: 'Find a trusted laundry fast and pay with confidence.',
    vendor: 'Triage incoming orders, fulfill on time, and track payouts.',
  },
  {
    dimension: 'Bottom Navigation',
    customer: 'Explore · Orders · Profile',
    vendor: 'Orders · Services · Payouts · Profile',
  },
  {
    dimension: 'Density & Hierarchy',
    customer: 'Airy discovery cards, generous whitespace, calm progressive checkout.',
    vendor: 'Scannable queues, tabular NGN figures, single-tap status CTAs.',
  },
  {
    dimension: 'Shared Color Tokens',
    customer: 'Deep forest green (#2E4632) for committed actions; golden yellow (#F2C400) for active tabs & trust cues.',
    vendor: 'Exact same token system so operators and riders share a recognizable brand language.',
  },
  {
    dimension: 'Localization',
    customer: 'Lagos addresses, Paystack & Flutterwave checkout, NGN totals with 7.5% VAT clarity.',
    vendor: 'Local garment presets (e.g., Senator Up and Down), NGN payout ledger, 24h–1wk turnaround slots.',
  },
]
