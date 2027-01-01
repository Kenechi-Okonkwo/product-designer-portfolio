// tripMatchCaseStudy.js: verified screen assets and flow groupings for TripMatch showcase

const base = import.meta.env.BASE_URL
export const tmAsset = relativePath =>
  `${base}assets/img/TripMatch/${relativePath.split('/').map(encodeURIComponent).join('/')}`

export const tmMeta = [
  { label: 'Role', value: 'UI/UX Designer' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Focus', value: 'Ride & Coach Comparison' },
  { label: 'Motion', value: 'Interactive Prototype' },
]

export const tmProviders = [
  'Bolt',
  'Uber',
  'InDrive',
  'Lagride',
  'GIGM',
  'GUO Transport',
  'Chisco',
  'ABC Transport',
  'Peace Mass',
  'Cabify',
  'Lyft',
]

export const tmHeroScreens = {
  left: tmAsset('Home-1.png'),
  center: tmAsset('Result.png'),
  right: tmAsset('Result-2.png'),
}

export const tmSkewedBandScreens = [
  {
    src: tmAsset('Home.png'),
    alt: 'TripMatch road, air, and water search home screen',
    label: 'Pick Your Mode',
    angleClass: 'lg:-rotate-[5deg] lg:translate-y-4',
  },
  {
    src: tmAsset('Result-1.png'),
    alt: 'TripMatch ride comparison results sorted by cheapest and quickest',
    label: 'Compare Fares',
    angleClass: 'lg:rotate-[2.5deg] lg:-translate-y-3',
  },
  {
    src: tmAsset('Result-2.png'),
    alt: 'TripMatch selected UberX option with Book On Uber CTA',
    label: 'One-Tap Handoff',
    angleClass: 'lg:-rotate-[2.5deg] lg:translate-y-3',
  },
  {
    src: tmAsset('Result-3.png'),
    alt: 'TripMatch account linking prompt for live price accuracy',
    label: 'Link Accounts',
    angleClass: 'lg:rotate-[5deg] lg:-translate-y-4',
  },
]

export const tmDeckFlows = [
  {
    id: 'city',
    label: 'City Rides',
    headline: 'Spot the cheapest or fastest ride in Lagos.',
    caption: 'Live autocomplete feeds straight into a map route and side-by-side fares across Bolt, Uber, and InDrive.',
    screens: [
      { src: tmAsset('Home-5.png'), alt: 'Location autocomplete for Ikeja and Victoria Island', title: 'Smart Search' },
      { src: tmAsset('Result.png'), alt: 'Route map with 36-minute ETA and fare cards', title: 'Route & Fares' },
      { src: tmAsset('Result-2.png'), alt: 'Selected UberX card with direct booking button', title: 'Book Direct' },
    ],
  },
  {
    id: 'interstate',
    label: 'Interstate Coaches',
    headline: 'One search for buses, vans, and private cars.',
    caption: 'Compare departure times, cabin tiers, and prices across GIGM, GUO, Chisco, ABC, and PMT.',
    screens: [
      { src: tmAsset('Home-1.png'), alt: 'Filled trip search form ready to compare', title: 'Trip Setup' },
      { src: tmAsset('Result-5.png'), alt: 'Interstate coach comparison across GIGM, GUO, and Chisco', title: 'Coach Fares' },
      { src: tmAsset('Filter-1.png'), alt: 'Transport type and provider filter switches', title: 'Filter Fleet' },
    ],
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    headline: 'Instant entry with clear provider coverage.',
    caption: 'A deep navy splash opens onto the multi-provider welcome grid and clean Google or Apple sign-in sheet.',
    screens: [
      { src: tmAsset('SignUp/Splash.png'), alt: 'TripMatch deep navy splash screen', title: 'Splash' },
      { src: tmAsset('SignUp/Welcome Page.png'), alt: 'TripMatch welcome screen displaying connected ride providers', title: 'Welcome' },
      { src: tmAsset('SignUp/Sign In.png'), alt: 'Sign in bottom sheet with Google and Apple options', title: 'Quick Sign In' },
    ],
  },
]

export const tmWallTopRow = [
  { src: tmAsset('SignUp/Splash.png'), alt: 'TripMatch splash screen' },
  { src: tmAsset('SignUp/Welcome Page.png'), alt: 'TripMatch welcome page' },
  { src: tmAsset('Home.png'), alt: 'TripMatch home search' },
  { src: tmAsset('Home-2.png'), alt: 'TripMatch saved pickup suggestions' },
  { src: tmAsset('Home-4.png'), alt: 'TripMatch destination search' },
  { src: tmAsset('Result.png'), alt: 'TripMatch Lagos route map and results' },
  { src: tmAsset('Result-1.png'), alt: 'TripMatch sorted ride list' },
  { src: tmAsset('Result-2.png'), alt: 'TripMatch UberX selected' },
]

export const tmWallBottomRow = [
  { src: tmAsset('Result-3.png'), alt: 'TripMatch account link card' },
  { src: tmAsset('Result-4.png'), alt: 'TripMatch interstate route map' },
  { src: tmAsset('Result-5.png'), alt: 'TripMatch coach provider comparison' },
  { src: tmAsset('Filter.png'), alt: 'TripMatch ride type filters' },
  { src: tmAsset('Filter-1.png'), alt: 'TripMatch coach provider filters' },
  { src: tmAsset('Home-1.png'), alt: 'TripMatch prefilled route search' },
  { src: tmAsset('SignUp/Sign In.png'), alt: 'TripMatch sign in sheet' },
  { src: tmAsset('SignUp/Sign Up.png'), alt: 'TripMatch sign up sheet' },
]
