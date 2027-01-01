import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

const base = import.meta.env.BASE_URL
const ptImg = filename => `${base}assets/img/PT/${encodeURI(filename)}`
const EASE_OUT = [0.23, 1, 0.32, 1]

const chapters = [
  { id: 'pt-overview', num: '01', label: 'Overview' },
  { id: 'pt-competitors', num: '02', label: 'Landscape' },
  { id: 'pt-goals', num: '03', label: 'Pillars' },
  { id: 'pt-product', num: '04', label: 'The Product' },
  { id: 'pt-impact', num: '05', label: 'Impact' },
]

const metadata = [
  { label: 'Role', value: 'Product Designer (End-to-End)' },
  { label: 'Timeline', value: 'Aug 2023 — Present' },
  { label: 'Platform', value: 'iOS & Android' },
  { label: 'Scope', value: 'UX Strategy, Mobile UI, Design System' },
]

const competitorBuckets = [
  {
    tier: 'Bucket 01',
    title: 'Global Generalists',
    players: ['Duolingo', 'Mondly', 'Babbel'],
    strength: 'Massive global reach and polished gamified habit loops.',
    gap: 'Architected around European grammar. Fails tonal structure where the same word at a different pitch changes meaning — treating Igbo like "Spanish with different words."',
  },
  {
    tier: 'Bucket 02',
    title: 'Dedicated African Apps',
    players: ['NKENNE', 'LangaApp'],
    strength: '150k+ community across 14 African languages, accredited educators, offline mode, and 1-on-1 tutoring (LiiVE).',
    gap: 'Still relies heavily on flashcard-and-lesson formats with community grafted on top rather than immersive narrative learning.',
  },
  {
    tier: 'Bucket 03',
    title: 'Web-First & Niche',
    players: ['Ubuntu Talks', 'Zivo', 'Genii Games'],
    strength: 'Paid 1-on-1 tutoring across 14 languages or niche game-based language introductions.',
    gap: 'Fragmented ecosystems, often dated interfaces, and rarely built mobile-first for daily micro-sessions.',
  },
]

const pillars = [
  {
    num: '01',
    title: 'Multi-Sensory Learning',
    summary: 'Stories & tone over flashcards',
    body: 'Audio, video, and imagery woven directly into interactive activities and stories so learners absorb language the way it is lived — spoken with rhythm and grounded in context.',
  },
  {
    num: '02',
    title: 'Community & Language Partners',
    summary: 'Social connection over solo streaks',
    body: 'Direct conversation with peers and native speakers plus celebratory progress-sharing, turning study into visible human connection rather than an isolated grind against a leaderboard.',
  },
  {
    num: '03',
    title: 'Dedicated Native Tutors',
    summary: 'Cultural fluency over textbook drills',
    body: 'Experienced native instructors who guide learners past self-paced limits, passing on the cultural nuance and tonal intuition that come from living inside a language.',
  },
]

const tutorScreens = [
  {
    file: "Teacher's Profile One.png",
    tag: '01 · Intro & Languages',
    title: 'Meet the tutor before booking',
    caption: 'A short intro video and explicit Native vs. Spoken badges let learners hear accent and dialect authenticity immediately.',
  },
  {
    file: "Teacher's Profile Two.png",
    tag: '02 · Story & Packages',
    title: 'Context paired with structured lessons',
    caption: 'Location, teaching philosophy, and CEFR-style A1–A2 conversational packages sit right beneath the fold with a sticky Book CTA.',
  },
  {
    file: "Teacher's Profile Three.png",
    tag: '03 · Live Availability',
    title: 'Zero guesswork on time slots',
    caption: 'Interactive date picking surfaces real tutor windows (morning & afternoon slots) before entering checkout.',
  },
  {
    file: "Teacher's Profile Four.png",
    tag: '04 · Verified Reviews',
    title: 'Trust backed by repeat learners',
    caption: 'Reviews highlight lesson counts (e.g., 20 Lessons) alongside ratings so learners can gauge long-term tutor retention.',
  },
]

const bookingSteps = [
  {
    file: 'Select Lesson Package-1.png',
    step: 'Step 01',
    title: 'Choose a package & bundle discount',
    caption: 'Language tabs (Yoruba, Pidgin English) and clear 15% bundle savings nudge learners toward consistent 10-lesson streaks.',
  },
  {
    file: 'Date & Time Selected.png',
    step: 'Step 02',
    title: 'Pick multiple session dates at once',
    caption: 'A clean calendar tracker (5/5 selected) lets learners schedule a full series of sessions in one sitting without repeating flows.',
  },
  {
    file: 'Booking Confirmation-1.png',
    step: 'Step 03',
    title: 'Review every slot & discount upfront',
    caption: 'Line-by-line dates, times, tutor details, and transparent pricing eliminate checkout surprises.',
  },
  {
    file: 'Make Payment-1.png',
    step: 'Step 04',
    title: 'Flexible global & wallet checkout',
    caption: 'Supports Pluritongues Wallet balance, Square, and PayPal with upfront USD conversion clarity for diaspora and local learners alike.',
  },
  {
    file: 'Reciept-1.png',
    step: 'Step 05',
    title: 'Instant shareable receipt',
    caption: 'Transaction ID, scheduled dates, and one-tap Share Receipt provide closure and easy recordkeeping.',
  },
]

const brandSwatches = [
  { name: 'Pluritongues Blue', hex: '#169FED', role: 'Primary brand & interactive CTAs', darkText: false },
  { name: 'Deep Ocean', hex: '#127FBE', role: 'Hero stages & classroom accents', darkText: false },
  { name: 'Midnight Ink', hex: '#111111', role: 'Primary typography & hierarchy', darkText: false },
  { name: 'Soft Canvas', hex: '#F4F7FA', role: 'Card surfaces & airy readability', darkText: true },
]

function FramedPhone({ filename, alt, className = '' }) {
  return (
    <div
      className={`aspect-[375/812] rounded-[32px] border-[7px] border-[#111111] bg-[#111111] shadow-[0_20px_48px_rgba(15,23,42,0.16)] ring-1 ring-black/10 overflow-hidden ${className}`}
    >
      <img
        src={ptImg(filename)}
        alt={alt}
        width={375}
        height={812}
        className="w-full h-full object-cover object-top block rounded-[24px] bg-white"
        loading="lazy"
      />
    </div>
  )
}

function RawPhone({ filename, alt, className = '' }) {
  return (
    <div className={`aspect-[674/1404] ${className}`}>
      <img
        src={ptImg(filename)}
        alt={alt}
        width={674}
        height={1404}
        className="w-full h-full object-contain block drop-shadow-[0_22px_40px_rgba(15,23,42,0.22)]"
        loading="lazy"
      />
    </div>
  )
}

function SectionHeading({ tag, title, lead }) {
  return (
    <div className="max-w-[740px]">
      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0E6BA8] mb-2.5">
        {tag}
      </span>
      <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-3.5">
        {title}
      </h2>
      {lead && (
        <p className="text-[15.5px] leading-[1.72] text-[#555555]">
          {lead}
        </p>
      )}
    </div>
  )
}

function PluritonguesCaseStudy({ scrollContainerRef }) {
  const [activeTutorIdx, setActiveTutorIdx] = useState(0)
  const [activeBookingIdx, setActiveBookingIdx] = useState(0)

  const scrollToSection = id => {
    const container = scrollContainerRef?.current
    const target = document.getElementById(id)
    if (!target) return
    if (container) {
      const top = target.offsetTop - 76
      container.scrollTo({ top, behavior: 'smooth' })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleTutorKeyDown = e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveTutorIdx(p => (p + 1) % tutorScreens.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveTutorIdx(p => (p - 1 + tutorScreens.length) % tutorScreens.length)
    }
  }

  const handleBookingKeyDown = e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveBookingIdx(p => (p + 1) % bookingSteps.length)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveBookingIdx(p => (p - 1 + bookingSteps.length) % bookingSteps.length)
    }
  }

  return (
    <div className="relative">
      {/* Sticky Chapter Jump Nav (Drew Hansen + Evan Yudistira pattern) */}
      <div className="sticky top-0 z-20 -mx-5 sm:-mx-8 lg:-mx-12 xl:-mx-16 px-5 sm:px-8 lg:px-12 xl:px-16 py-3 bg-white border-b border-[#EAEAEA] mb-8">
        <nav aria-label="Case study chapters" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {chapters.map(ch => (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              className="pressable whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12.5px] font-medium text-[#555555] hover:text-[#111111] hover:bg-[#F4F4F5]"
            >
              <span className="text-[11px] font-semibold text-[#0E6BA8] tabular-nums">{ch.num}</span>
              <span>{ch.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <article className="space-y-16 sm:space-y-20 pb-8">
        {/* ─── HERO STAGE & UPFRONT IMPACT ───────────────────────────────────── */}
        <section className="space-y-8">
          {/* Brand-tinted 3-screen hero stage */}
          <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#0B5D92] via-[#127FBE] to-[#169FED] text-white px-6 sm:px-10 pt-8 sm:pt-11 pb-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_55%)]"
            />

            <div className="relative z-10 max-w-[720px] mx-auto text-center mb-8 sm:mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-xs mb-5">
                <img
                  src={ptImg('pt logo.png')}
                  alt="Pluritongues logo"
                  className="w-5 h-5 rounded-[5px]"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white">
                  Pluritongues · Mobile Case Study
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.14] mb-4">
                Making African language learning feel alive, social, and deeply human
              </h1>

              <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-white/85 max-w-[600px] mx-auto">
                Designing a mobile-first platform that unites multi-sensory practice, community partners, and native tutors — built from Enugu for learners on the continent and across the diaspora.
              </p>
            </div>

            {/* 3-screen hero fan */}
            <div className="relative z-10 max-w-[780px] mx-auto grid grid-cols-3 items-end gap-3 sm:gap-6 px-2 sm:px-6 -mb-14 sm:-mb-20">
              <div className="translate-y-4 sm:translate-y-6 opacity-95">
                <RawPhone filename="Teacher's Profile One.png" alt="Pluritongues tutor profile screen" />
              </div>
              <div className="relative z-10">
                <RawPhone filename="Home Screen One.png" alt="Pluritongues home discovery screen" />
              </div>
              <div className="translate-y-4 sm:translate-y-6 opacity-95">
                <RawPhone filename="Home Screen Two.png" alt="Pluritongues lesson packages screen" />
              </div>
            </div>
          </div>

          {/* 4-column Metadata Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 rounded-[18px] bg-[#F7F7F7] border border-[#EAEAEA]">
            {metadata.map(item => (
              <div key={item.label}>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] mb-1">
                  {item.label}
                </span>
                <span className="text-[13.5px] sm:text-[14px] font-medium text-[#111111]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Upfront TL;DR + Asymmetric KPI Spotlight (Evan Yudistira pattern) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#EAEAEA] rounded-[20px] p-6 sm:p-7 flex flex-col justify-center">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#127FBE] mb-2">
                TL;DR
              </span>
              <p className="text-[15.5px] leading-[1.7] text-[#333333]">
                Most mainstream language apps bolt African languages onto European flashcard templates — missing tonal pitch, cultural context, and real human conversation. As Product Designer at Pluritongues, I owned the end-to-end mobile UX across <strong className="font-semibold text-[#111111]">interactive learning, tutor discovery, multi-session booking, and direct messaging</strong>, pairing a scalable multi-dialect design system with measurable gains in retention and engagement.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              <div className="col-span-2 rounded-[20px] bg-[#111111] text-white p-5 sm:p-6 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[32px] sm:text-[38px] font-semibold tracking-[-0.03em] leading-none text-[#58C4FF]">
                    +25–40%
                  </div>
                  <p className="text-[13.5px] text-white/75 mt-2">
                    Lift in user engagement across activities, partner matching &amp; tutors
                  </p>
                </div>
              </div>
              <div className="rounded-[18px] bg-[#F4F8FB] border border-[#DCEBF7] p-4 sm:p-5">
                <div className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#0E6BA8]">
                  20%+
                </div>
                <p className="text-[12.5px] leading-snug text-[#555555] mt-1">
                  Reduction in user churn via smoother onboarding &amp; booking UX
                </p>
              </div>
              <div className="rounded-[18px] bg-[#F7F7F7] border border-[#EAEAEA] p-4 sm:p-5">
                <div className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#111111]">
                  428
                </div>
                <p className="text-[12.5px] leading-snug text-[#555555] mt-1">
                  African languages classified as endangered by UNESCO
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 01 OVERVIEW & PROBLEM CONTEXT ────────────────────────────────── */}
        <section id="pt-overview" className="space-y-8 scroll-mt-20">
          <SectionHeading
            tag="01 · Context & Problem"
            title="Speaker count alone doesn't guarantee a language survives"
            lead="As the product designer on Pluritongues, I approached this project with a simple belief: language ability isn't fixed by age or background — it's learnable, given the right approach. Rather than treating African language learning as a checklist of vocabulary drills, the product needed to lower the barrier to entry and make languages feel lived rather than abstracted."
          />

          {/* Pull-Quote Box (Amy La pattern) */}
          <blockquote className="rounded-[20px] bg-[#F7F7F7] border border-[#EAEAEA] px-7 sm:px-10 py-8 text-center">
            <p className="text-[21px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.32] text-[#111111] max-w-[680px] mx-auto">
              &ldquo;We understand that language is the fundamental aspect of human identity.&rdquo;
            </p>
          </blockquote>

          {/* Dual Audience Problem Cards (Nicole Roberts parallel framing) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[20px] bg-white border border-[#EAEAEA] p-6 sm:p-7">
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#EAF6FE] text-[#0E6BA8] text-[11px] font-semibold uppercase tracking-[0.06em] mb-3.5">
                On the Continent
              </span>
              <h3 className="text-[18px] font-semibold text-[#111111] mb-2.5">
                Everyday erosion hidden behind big numbers
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Africa holds roughly a third of the world&apos;s languages, yet UNESCO classifies nearly 428 as endangered. Colonial-era policy, urban migration, and shifting generational priorities are eroding even widely-spoken languages — including <strong className="font-medium text-[#111111]">Igbo</strong>, my own mother tongue, spoken by tens of millions.
              </p>
            </div>

            <div className="rounded-[20px] bg-white border border-[#EAEAEA] p-6 sm:p-7">
              <span className="inline-block px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[#333333] text-[11px] font-semibold uppercase tracking-[0.06em] mb-3.5">
                In the Diaspora
              </span>
              <h3 className="text-[18px] font-semibold text-[#111111] mb-2.5">
                Distance without a structured path back
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Children of immigrants often understand a heritage language passively by the second generation, with no structured, engaging path to fluency — only academic disconnection or unsustainable phone calls home. Designing from Enugu for a global audience meant building a genuine entry point locally and a reconnection bridge abroad.
              </p>
            </div>
          </div>

          {/* Cultural editorial imagery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {['PT Headline img-01.png', 'PT Headline img-02.png'].map((img, i) => (
              <figure key={img} className="rounded-[20px] overflow-hidden border border-[#EAEAEA] bg-[#F7F7F7]">
                <img
                  src={ptImg(img)}
                  alt={`Pluritongues cultural identity visual ${i + 1}`}
                  className="w-full h-[260px] sm:h-[300px] object-cover"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* ─── 02 COMPETITIVE LANDSCAPE ─────────────────────────────────────── */}
        <section id="pt-competitors" className="space-y-8 scroll-mt-20">
          <SectionHeading
            tag="02 · Competitive Landscape"
            title="Honest benchmarking revealed where existing apps stall"
            lead="African language learning isn't an empty market — there are real, well-loved players. Rather than pretending we were inventing a category, I mapped competitors into three buckets to pinpoint where a genuinely defensible UX wedge exists."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {competitorBuckets.map(bucket => (
              <div
                key={bucket.title}
                className="rounded-[20px] bg-white border border-[#EAEAEA] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                    {bucket.tier}
                  </span>
                  <h3 className="text-[17px] font-semibold text-[#111111] mb-3">{bucket.title}</h3>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {bucket.players.map(p => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-full bg-[#F7F7F7] border border-[#EAEAEA] text-[12px] font-medium text-[#444444]"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3 text-[13.5px] leading-[1.65]">
                    <div>
                      <span className="font-semibold text-[#111111] block mb-0.5">What works</span>
                      <p className="text-[#555555]">{bucket.strength}</p>
                    </div>
                    <div className="pt-2 border-t border-[#F0F0F0]">
                      <span className="font-semibold text-[#B42318] block mb-0.5">Where it falls short</span>
                      <p className="text-[#555555]">{bucket.gap}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Strategic Wedge Callout */}
          <div className="rounded-[20px] bg-[#EEF7FE] border border-[#C6E5FB] p-6 sm:p-8">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6BA8] mb-2">
              Strategic Takeaway · Pluritongues&apos; Defensible Wedge
            </span>
            <p className="text-[15.5px] leading-[1.72] text-[#1A3548]">
              NKENNE already proves demand for community plus tutors. That meant our differentiation couldn&apos;t simply be &ldquo;we also have a community.&rdquo; <strong className="font-semibold text-[#0B3B5C]">Community and tutors are table stakes now — the quality and texture of the experience is the fight.</strong> Pluritongues wins by pairing frictionless tutor booking and direct conversation with multi-sensory, narrative-driven learning tailored to tonal pitch and cultural specificity instead of a flattened pan-African template.
            </p>
          </div>
        </section>

        {/* ─── 03 DESIGN GOALS & THREE PILLARS ──────────────────────────────── */}
        <section id="pt-goals" className="space-y-8 scroll-mt-20">
          <SectionHeading
            tag="03 · Design Goals & Product Pillars"
            title="Every screen had to pass one test: does this make someone want to come back tomorrow?"
            lead="These three pillars didn't come from an abstract brief — they came from watching learners (myself included) abandon apps the moment language study starts feeling like homework."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pillars.map(pillar => (
              <div
                key={pillar.num}
                className="rounded-[20px] bg-[#F7F7F7] border border-[#EAEAEA] p-6 sm:p-7"
              >
                <span className="text-[12px] font-semibold text-[#127FBE] block mb-3">{pillar.num}</span>
                <h3 className="text-[18px] font-semibold text-[#111111] mb-1">{pillar.title}</h3>
                <p className="text-[13px] font-medium text-[#127FBE] mb-3">{pillar.summary}</p>
                <p className="text-[14px] leading-[1.68] text-[#555555]">{pillar.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 04 THE PRODUCT — END-TO-END MOBILE WALKTHROUGH ───────────────── */}
        <section id="pt-product" className="space-y-16 scroll-mt-20">
          <SectionHeading
            tag="04 · The Product Walkthrough"
            title="Turning three pillars into a calm, confident mobile experience"
            lead="Below is how those principles translated into core flows — from daily discovery and native tutor profiles to transparent multi-session booking, messaging, and live classroom scheduling."
          />

          {/* FLOW 1: HOME & DAILY DISCOVERY */}
          <div className="space-y-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                Flow 01 · Home &amp; Discovery
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111111] mb-2">
                A structured home screen bridging interactive play, tutors, and schedules
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Rather than burying human tutors behind nested menus, the Home hub surfaces three high-intent actions in clear visual rhythm: a daily <strong className="font-medium text-[#111111]">Interactive Activities</strong> card, quick language filtering (<strong className="font-medium text-[#111111]">Igbo, Yoruba, Swahili, Fula</strong>) over native tutor cards, and direct entry to upcoming lesson packages and schedules.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#EDF5FB] border border-[#DCEBF7] px-5 sm:px-8 py-9 sm:py-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 items-start max-w-[860px] mx-auto">
                {[
                  {
                    file: 'Home Screen One.png',
                    title: 'Activities & Native Speakers',
                    desc: 'Jump straight into interactive drills or filter tutors by dialect.',
                  },
                  {
                    file: 'Home Screen Two.png',
                    title: 'Structured Lesson Packages',
                    desc: 'Transparent A1–A2 syllabus previews, pricing, and 30-min durations.',
                  },
                  {
                    file: 'Home Screen Three.png',
                    title: 'Schedules & Quick Re-entry',
                    desc: 'One-tap access to upcoming sessions without leaving Home.',
                  },
                ].map(item => (
                  <div key={item.file} className="flex flex-col items-center text-center">
                    <div className="w-[215px] sm:w-full max-w-[245px] mb-4">
                      <RawPhone filename={item.file} alt={item.title} />
                    </div>
                    <h4 className="text-[14px] font-semibold text-[#111111]">{item.title}</h4>
                    <p className="text-[12.5px] leading-relaxed text-[#555555] mt-1 max-w-[220px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FLOW 2: TUTOR PROFILE — INTERACTIVE 4-STEP STAGE */}
          <div className="space-y-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                Flow 02 · Tutor Discovery &amp; Trust
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111111] mb-2">
                Building cultural confidence before the very first booking
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Choosing a heritage language tutor is personal — learners want to hear pronunciation, understand background, and verify availability before committing. The profile layers video introduction, native language tags, package details, live availability windows, and student reviews while keeping <strong className="font-medium text-[#111111]">Message</strong> and <strong className="font-medium text-[#111111]">Book A Lesson</strong> pinned at the bottom.
              </p>
            </div>

            <div
              onKeyDown={handleTutorKeyDown}
              className="rounded-[24px] bg-[#F5F7F9] border border-[#EAEAEA] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left interactive selector */}
                <div className="lg:col-span-6 space-y-2.5">
                  {tutorScreens.map((screen, idx) => {
                    const isActive = idx === activeTutorIdx
                    return (
                      <button
                        key={screen.file}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveTutorIdx(idx)}
                        className={`pressable w-full text-left p-4 sm:p-5 rounded-[16px] border ${
                          isActive
                            ? 'bg-white border-[#0E6BA8] shadow-[0_6px_20px_rgba(14,107,168,0.08)]'
                            : 'bg-transparent border-transparent hover:bg-white/75 hover:border-[#DCE3EA]'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.08em] block mb-1 ${
                            isActive ? 'text-[#0E6BA8]' : 'text-[#666666]'
                          }`}
                        >
                          {screen.tag}
                        </span>
                        <h4 className="text-[15.5px] font-semibold text-[#111111] mb-1">
                          {screen.title}
                        </h4>
                        <p className="text-[13.5px] leading-relaxed text-[#555555]">
                          {screen.caption}
                        </p>
                      </button>
                    )
                  })}
                </div>

                {/* Right animated phone stage */}
                <div className="lg:col-span-6 flex flex-col items-center">
                  <div className="w-[235px] sm:w-[265px] aspect-[674/1404] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={tutorScreens[activeTutorIdx].file}
                        initial={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                        exit={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                        transition={{ duration: 0.18, ease: EASE_OUT }}
                        className="w-full"
                      >
                        <RawPhone
                          filename={tutorScreens[activeTutorIdx].file}
                          alt={tutorScreens[activeTutorIdx].title}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Prev / Next arrows */}
                  <div className="flex items-center gap-3 mt-4" aria-live="polite">
                    <button
                      type="button"
                      onClick={() => setActiveTutorIdx(p => (p - 1 + tutorScreens.length) % tutorScreens.length)}
                      aria-label="Previous tutor screen"
                      className="pressable w-9 h-9 rounded-full bg-white border border-[#DCE3EA] hover:border-[#111111] text-[#333333] flex items-center justify-center"
                    >
                      <HiChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <span className="text-[12.5px] font-medium text-[#555555] tabular-nums min-w-[3.2ch] text-center">
                      {activeTutorIdx + 1} / {tutorScreens.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTutorIdx(p => (p + 1) % tutorScreens.length)}
                      aria-label="Next tutor screen"
                      className="pressable w-9 h-9 rounded-full bg-white border border-[#DCE3EA] hover:border-[#111111] text-[#333333] flex items-center justify-center"
                    >
                      <HiChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 3: MULTI-SESSION BOOKING & CHECKOUT STEPPER */}
          <div className="space-y-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                Flow 03 · Multi-Session Booking &amp; Checkout
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111111] mb-2">
                Removing friction from recurring bookings and cross-border payments
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Sustaining fluency requires more than a one-off trial. I designed a linear 5-step booking funnel that pairs <strong className="font-medium text-[#111111]">15% multi-lesson bundle incentives</strong> with multi-date calendar selection, line-by-line confirmation, global payment rails (<strong className="font-medium text-[#111111]">Wallet, Square, PayPal</strong>), and an instant shareable receipt.
              </p>
            </div>

            <div
              onKeyDown={handleBookingKeyDown}
              className="rounded-[24px] bg-[#F5F7F9] border border-[#EAEAEA] p-6 sm:p-9"
            >
              {/* Step tabs */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {bookingSteps.map((s, idx) => {
                  const isActive = idx === activeBookingIdx
                  return (
                    <button
                      key={s.file}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveBookingIdx(idx)}
                      className={`pressable px-3.5 py-1.5 rounded-full text-[12.5px] font-medium tabular-nums ${
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'bg-white border border-[#DCE3EA] text-[#555555] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {s.step}
                    </button>
                  )
                })}
              </div>

              {/* Centered interactive stage + caption (Amy La pattern) */}
              <div className="flex flex-col items-center">
                <div className="flex items-center justify-center gap-4 sm:gap-8 w-full">
                  <button
                    type="button"
                    onClick={() => setActiveBookingIdx(p => (p - 1 + bookingSteps.length) % bookingSteps.length)}
                    aria-label="Previous booking step"
                    className="pressable w-10 h-10 rounded-full bg-white border border-[#DCE3EA] hover:border-[#111111] text-[#333333] flex items-center justify-center shrink-0"
                  >
                    <HiChevronLeft size={18} aria-hidden="true" />
                  </button>

                  <div className="w-[225px] sm:w-[255px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={bookingSteps[activeBookingIdx].file}
                        initial={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                        exit={{ opacity: 0, filter: 'blur(3px)', scale: 0.985 }}
                        transition={{ duration: 0.18, ease: EASE_OUT }}
                      >
                        <FramedPhone
                          filename={bookingSteps[activeBookingIdx].file}
                          alt={bookingSteps[activeBookingIdx].title}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveBookingIdx(p => (p + 1) % bookingSteps.length)}
                    aria-label="Next booking step"
                    className="pressable w-10 h-10 rounded-full bg-white border border-[#DCE3EA] hover:border-[#111111] text-[#333333] flex items-center justify-center shrink-0"
                  >
                    <HiChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>

                <div className="text-center max-w-[460px] mt-6 min-h-[88px]" aria-live="polite">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6BA8] tabular-nums">
                    {bookingSteps[activeBookingIdx].step} of 05
                  </span>
                  <h4 className="text-[17px] font-semibold text-[#111111] mt-1 mb-1.5">
                    {bookingSteps[activeBookingIdx].title}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-[#555555]">
                    {bookingSteps[activeBookingIdx].caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FLOW 4: DIRECT MESSAGING & HUMAN CONNECTION */}
          <div className="space-y-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                Flow 04 · Community &amp; Direct Messaging
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111111] mb-2">
                Lowering booking hesitation through warm, low-pressure conversation
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                First-time heritage learners often feel self-conscious about their starting level. Giving them a clear prompt to message a tutor beforehand — and letting tutors reach out proactively when schedules don&apos;t align — bridges the gap between browsing and committing to a real conversation.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#F5F7F9] border border-[#EAEAEA] px-5 sm:px-8 py-9 sm:py-11">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 items-start max-w-[840px] mx-auto">
                {[
                  {
                    file: 'Message & Notification.png',
                    title: 'Unified Notifications',
                    desc: 'Onboarding nudges, tips, and session alerts in one clean feed.',
                  },
                  {
                    file: 'Message & Notification-2.png',
                    title: 'Active Tutor Threads',
                    desc: 'Unread indicators keep learner-tutor conversations easy to resume.',
                  },
                  {
                    file: 'Message Open-2.png',
                    title: 'Proactive Tutor Follow-Up',
                    desc: 'Tutors can offer custom time slots directly inside chat.',
                  },
                ].map(item => (
                  <div key={item.file} className="flex flex-col items-center text-center">
                    <div className="w-[210px] sm:w-full max-w-[232px] mb-4">
                      <FramedPhone filename={item.file} alt={item.title} />
                    </div>
                    <h4 className="text-[14px] font-semibold text-[#111111]">{item.title}</h4>
                    <p className="text-[12.5px] leading-relaxed text-[#555555] mt-1 max-w-[220px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FLOW 5: SCHEDULE, CLASSROOM ENTRY & COMPLETION LOOP */}
          <div className="space-y-6">
            <div className="max-w-[700px]">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666] block mb-1.5">
                Flow 05 · Schedule &amp; Post-Lesson Loop
              </span>
              <h3 className="text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111111] mb-2">
                Clear session states from countdown to completed review
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Once booked, the Schedule view removes anxiety around what happens next: color-coded status pills (<strong className="font-medium text-[#111111]">In Progress, Completed</strong>), a 30-minute pre-lesson countdown, one-tap <strong className="font-medium text-[#111111]">Enter Classroom</strong> and <strong className="font-medium text-[#111111]">Message</strong> actions, and a completed history that loops feedback right back into tutor ratings.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#F5F7F9] border border-[#EAEAEA] px-5 sm:px-8 py-9 sm:py-11">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 items-start max-w-[840px] mx-auto">
                {[
                  {
                    file: 'Schedule Detail-1.png',
                    title: 'Pre-Class Countdown',
                    desc: '30-minute reminder paired with quick Message and Enter Classroom actions.',
                  },
                  {
                    file: 'Schedule-3.png',
                    title: 'Completed Lesson Log',
                    desc: 'Visible track record of finished Igbo & Yoruba sessions reinforces momentum.',
                  },
                  {
                    file: 'Profile_ Settings.png',
                    title: 'Calm Account Controls',
                    desc: 'Clean grouped settings for notifications, cache, and account preferences.',
                  },
                ].map(item => (
                  <div key={item.file} className="flex flex-col items-center text-center">
                    <div className="w-[210px] sm:w-full max-w-[232px] mb-4">
                      <FramedPhone filename={item.file} alt={item.title} />
                    </div>
                    <h4 className="text-[14px] font-semibold text-[#111111]">{item.title}</h4>
                    <p className="text-[12.5px] leading-relaxed text-[#555555] mt-1 max-w-[220px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BRAND & DESIGN SYSTEM FOUNDATIONS */}
          <div className="rounded-[24px] bg-white border border-[#EAEAEA] p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-[580px]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#127FBE] block mb-1.5">
                  Visual &amp; Component System
                </span>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111111] mb-1.5">
                  Built to scale across dialects without losing warmth
                </h3>
                <p className="text-[14px] leading-relaxed text-[#555555]">
                  Anchored around a confident, approachable blue (<strong className="font-medium text-[#111111]">#169FED</strong>) with cultural motifs and modular language pills, card templates, and booking components so new African languages can ship rapidly without redesigning core screens.
                </p>
              </div>
              <img
                src={ptImg('pt logo.png')}
                alt="Pluritongues brand mark"
                className="w-16 h-16 rounded-[16px] shadow-sm shrink-0"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {brandSwatches.map(swatch => (
                <div
                  key={swatch.hex}
                  className="rounded-[16px] border border-[#EAEAEA] overflow-hidden"
                >
                  <div
                    style={{ backgroundColor: swatch.hex }}
                    className={`h-20 p-3 flex items-end ${swatch.darkText ? 'text-[#111111]' : 'text-white'}`}
                  >
                    <span className="text-[12px] font-semibold tracking-wide">{swatch.hex}</span>
                  </div>
                  <div className="p-3 bg-white">
                    <div className="text-[13px] font-semibold text-[#111111]">{swatch.name}</div>
                    <div className="text-[11.5px] text-[#666666] mt-0.5 leading-snug">{swatch.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 05 IMPACT & REFLECTION ───────────────────────────────────────── */}
        <section id="pt-impact" className="space-y-8 scroll-mt-20">
          <SectionHeading
            tag="05 · Outcomes & Reflection"
            title="Measurable retention gains — and what designing this taught me"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                metric: '25–40%',
                label: 'Engagement Increase',
                detail: 'Driven by Interactive Learning Activities, Language Partner Matching, and Tutor Engagement Systems.',
              },
              {
                metric: '20%+',
                label: 'User Churn Reduction',
                detail: 'Achieved by streamlining onboarding flows, content interaction patterns, and booking clarity.',
              },
              {
                metric: 'Multi-Dialect',
                label: 'Scalable Design System',
                detail: 'Reusable components supporting expansion across Igbo, Yoruba, Swahili, Wolof, Fula, and more.',
              },
            ].map(card => (
              <div
                key={card.label}
                className="rounded-[20px] bg-[#111111] text-white p-6 sm:p-7"
              >
                <div className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#58C4FF] mb-1">
                  {card.metric}
                </div>
                <div className="text-[15px] font-semibold text-white mb-2">{card.label}</div>
                <p className="text-[13.5px] leading-relaxed text-white/70">{card.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-[20px] bg-[#F7F7F7] border border-[#EAEAEA] p-6 sm:p-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6BA8] block mb-2">
                Reflection 01
              </span>
              <h3 className="text-[17px] font-semibold text-[#111111] mb-2">
                Personal stake makes design decisions sharper
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                If I&apos;m honest, Pluritongues was as much about closing a gap I feel in my own relationship with Igbo as it was a product brief. Holding every flow to the standard of cultural fluency — not just grammar drills — kept the interface intentional rather than generic.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#F7F7F7] border border-[#EAEAEA] p-6 sm:p-7">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6BA8] block mb-2">
                Reflection 02
              </span>
              <h3 className="text-[17px] font-semibold text-[#111111] mb-2">
                Human connection removes the steepest barrier to starting
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-[#555555]">
                Pairing self-paced interactive stories with warm tutor intro videos, pre-booking chat, and clear scheduling gave both continent and diaspora learners confidence to show up for their next session — and keep coming back.
              </p>
            </div>
          </div>
        </section>
      </article>
    </div>
  )
}

export default PluritonguesCaseStudy
