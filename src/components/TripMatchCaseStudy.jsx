import React from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import {
  tmMeta,
  tmProviders,
  tmHeroScreens,
  tmSkewedBandScreens,
  tmWallTopRow,
  tmWallBottomRow,
} from '../data/tripMatchCaseStudy'
import RealisticIPhone from './tripmatch/RealisticIPhone'
import TripMatchDeck from './tripmatch/TripMatchDeck'

const EASE_OUT = [0.23, 1, 0.32, 1]

function RouteGraphicSvg({ reduceMotion }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 680"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none select-none absolute inset-0 w-full h-full opacity-55"
    >
      {/* Subtle tilted coordinate grid */}
      <g stroke="#3E6CE8" strokeOpacity="0.14" strokeWidth="1">
        <path d="M-60 120 L1260 20" />
        <path d="M-60 280 L1260 180" />
        <path d="M-60 440 L1260 340" />
        <path d="M-60 600 L1260 500" />
        <path d="M180 -40 L80 720" />
        <path d="M460 -40 L360 720" />
        <path d="M740 -40 L640 720" />
        <path d="M1020 -40 L920 720" />
      </g>

      {/* Primary sweeping route arc */}
      <motion.path
        d="M -40 520 C 180 490, 260 190, 520 220 C 760 245, 840 510, 1240 160"
        stroke="url(#tmRouteGrad)"
        strokeWidth="3.5"
        strokeDasharray="10 10"
        strokeLinecap="round"
        initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0, opacity: 0 }}
        animate={reduceMotion ? { pathLength: 1 } : { pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE_OUT }}
      />

      {/* Secondary express arc */}
      <motion.path
        d="M -20 180 C 260 60, 440 480, 760 360 C 980 280, 1060 360, 1240 310"
        stroke="#6AA6FF"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeDasharray="6 8"
        strokeLinecap="round"
        initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 0.25, ease: EASE_OUT }}
      />

      {/* Glowing route waypoint nodes */}
      {[
        { cx: 215, cy: 365 },
        { cx: 520, cy: 220 },
        { cx: 950, cy: 390 },
      ].map((pt, i) => (
        <g key={i}>
          {!reduceMotion && (
            <motion.circle
              cx={pt.cx}
              cy={pt.cy}
              r="10"
              stroke="#6AA6FF"
              strokeWidth="2"
              initial={{ scale: 0.7, opacity: 0.7 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: i * 0.65,
                ease: 'easeOut',
              }}
              style={{ transformOrigin: `${pt.cx}px ${pt.cy}px` }}
            />
          )}
          <circle cx={pt.cx} cy={pt.cy} r="5.5" fill="#6AA6FF" />
          <circle cx={pt.cx} cy={pt.cy} r="2.5" fill="#FFFFFF" />
        </g>
      ))}

      <defs>
        <linearGradient id="tmRouteGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6AA6FF" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#6AA6FF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function TripMatchCaseStudy() {
  const reduceMotion = useReducedMotion()

  // Subtle interactive pointer tilt across the hero 3D stage
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 })
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6])
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4])

  const handlePointerMove = e => {
    if (reduceMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <article className="space-y-16 sm:space-y-24 pb-8">
      {/* 1. ANGLED 3-PHONE HERO SHOWCASE WITH ROUTE MOTION GRAPHICS */}
      <section
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative rounded-[26px] bg-gradient-to-br from-[#071436] via-[#0D2561] to-[#1D4ED8] text-white overflow-hidden"
      >
        <RouteGraphicSvg reduceMotion={reduceMotion} />

        <div className="relative z-10 px-6 sm:px-10 lg:px-12 pt-10 sm:pt-14 pb-8">
          <div className="max-w-[740px] mx-auto text-center space-y-5 mb-10 sm:mb-14">
            <motion.div
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#CFE0FF]"
            >
              <span>Travel &amp; Mobility · Visual Showcase</span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="text-[32px] sm:text-[46px] lg:text-[56px] font-semibold tracking-[-0.035em] leading-[1.06]"
            >
              Every ride and coach, compared in seconds.
            </motion.h1>

            <motion.p
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="text-[15.5px] sm:text-[17.5px] leading-[1.6] text-white/80 max-w-[56ch] mx-auto"
            >
              TripMatch pulls Bolt, Uber, InDrive, Lagride, and Nigerian interstate coaches into one fast mobile flow. Move your cursor across the stage or explore the angled deck below.
            </motion.p>
          </div>

          {/* 3-Phone Angled Interactive Fan */}
          <div className="flex justify-center" style={{ perspective: '1400px' }}>
            <motion.div
              style={
                reduceMotion
                  ? undefined
                  : { rotateX: stageRotateX, rotateY: stageRotateY, transformStyle: 'preserve-3d' }
              }
              className="relative flex items-end justify-center w-full max-w-[820px] h-[380px] sm:h-[490px] lg:h-[540px]"
            >
              {/* Left angled iPhone */}
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: 40, y: 36, rotateZ: -4 }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1, x: -135, rotateZ: -6 }
                    : { opacity: 1, x: -15, rotateZ: -10, rotateY: 16, skewY: 2 }
                }
                transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT }}
                whileHover={reduceMotion ? undefined : { y: -14, rotateZ: -7, scale: 1.03 }}
                className="relative z-10 w-[160px] sm:w-[215px] lg:w-[235px] -mr-10 sm:-mr-12 mb-5 sm:mb-8"
              >
                <RealisticIPhone
                  src={tmHeroScreens.left}
                  alt="TripMatch filled ride search screen"
                  priority
                />
              </motion.div>

              {/* Lead center iPhone */}
              <motion.div
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 42, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                whileHover={reduceMotion ? undefined : { y: -12, scale: 1.02 }}
                className="relative z-20 w-[186px] sm:w-[248px] lg:w-[272px] shrink-0"
              >
                <RealisticIPhone
                  src={tmHeroScreens.center}
                  alt="TripMatch Lagos route map and fare comparison results"
                  priority
                />
              </motion.div>

              {/* Right angled iPhone */}
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: -40, y: 36, rotateZ: 4 }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1, x: 135, rotateZ: 6 }
                    : { opacity: 1, x: 15, rotateZ: 10, rotateY: -16, skewY: -2 }
                }
                transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                whileHover={reduceMotion ? undefined : { y: -14, rotateZ: 7, scale: 1.03 }}
                className="relative z-10 w-[160px] sm:w-[215px] lg:w-[235px] -ml-10 sm:-ml-12 mb-5 sm:mb-8"
              >
                <RealisticIPhone
                  src={tmHeroScreens.right}
                  alt="TripMatch selected UberX option ready to book"
                  priority
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Metadata strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[760px] mx-auto mt-10 pt-6 border-t border-white/15 text-center">
            {tmMeta.map(item => (
              <div key={item.label}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#A8C6FF] mb-0.5">
                  {item.label}
                </dt>
                <dd className="text-[13.5px] font-semibold text-white">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Continuous GPU Provider Ticker */}
        <div
          aria-label="Supported ride and coach providers"
          className="relative z-10 border-t border-white/10 bg-black/20 py-3.5 overflow-hidden"
        >
          <div className="tm-ticker flex w-max items-center gap-8 text-[13px] font-semibold tracking-[0.04em] uppercase text-white/75">
            {[...tmProviders, ...tmProviders].map((name, i) => (
              <span key={`${name}-${i}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{name}</span>
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6AA6FF]" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SKEWED ELECTRIC-BLUE Showcase Ribbon */}
      <section className="relative py-4 sm:py-8">
        <div className="relative overflow-hidden rounded-[26px] bg-[#2364EA] text-white px-6 sm:px-10 lg:px-12 py-12 sm:py-16">
          {/* Diagonal graphic slash backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 top-1/2 -translate-y-1/2 h-[68%] bg-[#1B53C8] -skew-y-3 opacity-80"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-[52ch] space-y-2">
              <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.03em] leading-[1.12]">
                Designed to move as fast as the trip
              </h2>
              <p className="text-[15px] leading-[1.6] text-white/85">
                Hover any angled screen to bring it upright. Each step cuts decision fatigue between opening the app and confirming a ride.
              </p>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-center justify-items-center py-4">
            {tmSkewedBandScreens.map(screen => (
              <figure
                key={screen.label}
                className={`group w-full max-w-[215px] flex flex-col items-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${screen.angleClass} hover:rotate-0 hover:translate-y-[-10px] hover:scale-[1.03]`}
              >
                <RealisticIPhone
                  src={screen.src}
                  alt={screen.alt}
                  className="w-full mb-4"
                />
                <figcaption className="px-3 py-1 rounded-full bg-white/15 text-[12px] font-semibold text-white whitespace-nowrap">
                  {screen.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D PERSPECTIVE DECK */}
      <TripMatchDeck />

      {/* 4. COUNTER-SCROLLING DIAGONAL ISOMETRIC WALL */}
      <section aria-labelledby="tm-wall-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="max-w-[58ch] space-y-1.5">
            <h2
              id="tm-wall-heading"
              className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.18] text-[#09183D]"
            >
              Full screen wall in motion
            </h2>
            <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#555555]">
              All 16 showcase screens arranged on a tilted canvas. Hover the wall to pause the glide and inspect details.
            </p>
          </div>
        </div>

        <div className="relative rounded-[26px] bg-[#0B1222] overflow-hidden py-14 sm:py-20 group">
          {/* Top and bottom vignette fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-20 bg-gradient-to-r from-[#0B1222] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-20 bg-gradient-to-l from-[#0B1222] to-transparent"
          />

          {/* Skewed multi-row track */}
          <div className="space-y-7 -skew-y-3 rotate-[-1deg] scale-[1.06]">
            {/* Row 1 gliding left */}
            <div className="tm-marquee-left flex w-max gap-5 sm:gap-7 group-hover:[animation-play-state:paused]">
              {[...tmWallTopRow, ...tmWallTopRow].map((screen, idx) => (
                <div key={`top-${idx}`} className="w-[148px] sm:w-[178px] shrink-0">
                  <RealisticIPhone
                    src={screen.src}
                    alt={screen.alt}
                    glare={false}
                  />
                </div>
              ))}
            </div>

            {/* Row 2 gliding right */}
            <div className="tm-marquee-right flex w-max gap-5 sm:gap-7 group-hover:[animation-play-state:paused]">
              {[...tmWallBottomRow, ...tmWallBottomRow].map((screen, idx) => (
                <div key={`bot-${idx}`} className="w-[148px] sm:w-[178px] shrink-0">
                  <RealisticIPhone
                    src={screen.src}
                    alt={screen.alt}
                    glare={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MINIMAL ROUTE CLOSING BAND */}
      <section className="rounded-[24px] bg-[#09183D] text-white px-7 sm:px-10 lg:px-12 py-10 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-[48ch] space-y-2">
          <h2 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2]">
            Less app switching. Better routes.
          </h2>
          <p className="text-[15px] leading-[1.6] text-white/75">
            From daily city hops to interstate coaches, TripMatch turns fragmented price checks into one clear decision.
          </p>
        </div>

        {/* Crisp route milestone line */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {['Search', 'Compare', 'Book'].map((step, i) => (
            <React.Fragment key={step}>
              <div className="flex items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-full ${
                    i === 2 ? 'bg-[#22C55E]' : 'bg-[#6AA6FF]'
                  }`}
                  aria-hidden="true"
                />
                <span className="text-[14px] font-semibold whitespace-nowrap">{step}</span>
              </div>
              {i < 2 && (
                <span
                  aria-hidden="true"
                  className="w-8 sm:w-12 border-t-2 border-dashed border-white/30"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>
    </article>
  )
}

export default TripMatchCaseStudy
