import React from 'react'
import {
  vantaMeta,
  realWorldProblems,
  vantaHeroScreen,
  featureHighlights,
  foundationTriad,
} from '../data/vantaCaseStudy'
import VantaPhoneFrame from './vanta/VantaPhoneFrame'
import VantaModuleWorkbench from './vanta/VantaModuleWorkbench'
import VantaComponentShowcase from './vanta/VantaComponentShowcase'

function VantaCaseStudy() {
  return (
    <article className="space-y-16 sm:space-y-20 pb-6">
      {/* Obsidian Editorial Hero echoing Vanta's concentric ripple motif */}
      <section className="relative rounded-[22px] bg-[#141820] text-white overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 560 560"
          className="pointer-events-none select-none absolute -right-24 -top-24 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] opacity-[0.18]"
        >
          <circle cx="280" cy="280" r="260" fill="none" stroke="#6E8763" strokeWidth="28" />
          <circle cx="280" cy="280" r="196" fill="none" stroke="#6E8763" strokeWidth="28" />
          <circle cx="280" cy="280" r="132" fill="none" stroke="#6E8763" strokeWidth="28" />
          <circle cx="280" cy="280" r="68" fill="none" stroke="#6E8763" strokeWidth="28" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-7 sm:p-10 lg:p-12 xl:p-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap gap-2">
              {['FINTECH', 'B2B SME', 'MOBILE APP'].map(tag => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-[6px] bg-white/10 text-[11px] font-semibold tracking-[0.06em] uppercase text-white/90"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-[30px] sm:text-[40px] lg:text-[46px] font-semibold tracking-[-0.03em] leading-[1.08] max-w-[16ch]">
              Clarity for everyday SME cash flow, stock, and credit.
            </h1>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.65] text-white/80 max-w-[56ch]">
              Running a busy shop means juggling cash, transfers, credit customers, and restocks at the same time. Vanta Business brings sales logging, barcode inventory, payment tracking, and real profit numbers into one calm mobile experience.
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-white/15">
              {vantaMeta.map(item => (
                <div key={item.label}>
                  <dt className="text-[11.5px] font-medium text-[#A9BAA2] mb-0.5">
                    {item.label}
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-white leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <VantaPhoneFrame
              src={vantaHeroScreen}
              alt="Vanta Business dashboard showing wallet balance, quick actions, and sales summary"
              className="w-[228px] sm:w-[258px] lg:w-[266px]"
            />
          </div>
        </div>
      </section>

      {/* Real-World Problems → Product Solutions */}
      <section aria-labelledby="vanta-problem-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2
            id="vanta-problem-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111]"
          >
            Built around the friction shop owners face daily
          </h2>
          <p className="text-[15px] leading-[1.68] text-[#444444]">
            Most small retail and wholesale businesses run on paper notebooks, phone calculator math, and banking alerts. That works at low volume, then turns into missing stock, forgotten debts, and unclear margins.
          </p>
          <p className="text-[15px] leading-[1.68] text-[#555555]">
            Vanta was designed so counter staff can move fast during rush hour while business owners still get trustworthy cash flow and inventory answers at closing time.
          </p>
        </div>

        <div className="lg:col-span-7 border-t border-[#EAEAEA] divide-y divide-[#EAEAEA]">
          {realWorldProblems.map(item => (
            <div key={item.problem} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5">
              <h3 className="sm:col-span-5 text-[15px] font-semibold leading-snug text-[#111111]">
                {item.problem}
              </h3>
              <p className="sm:col-span-7 text-[14.5px] leading-[1.6] text-[#555555]">
                {item.solution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Feature Workbench */}
      <VantaModuleWorkbench />

      {/* Feature Highlights Overview */}
      <section aria-labelledby="vanta-features-heading" className="space-y-6">
        <div className="max-w-[60ch]">
          <h2
            id="vanta-features-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
          >
            Key capabilities across the app
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#555555]">
            Every feature earns its place by cutting manual bookkeeping work or surfacing clearer numbers before a decision is made.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#EAEAEA]">
          {featureHighlights.map((item, idx) => (
            <div
              key={item.title}
              className={`py-5 border-b border-[#EAEAEA] ${
                idx % 2 === 0 ? 'md:pr-8 lg:pr-12' : 'md:pl-8 lg:pl-12 md:border-l'
              }`}
            >
              <h3 className="text-[15.5px] font-semibold text-[#111111] mb-1">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.58] text-[#555555]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture & Onboarding Foundation Triad */}
      <section aria-labelledby="vanta-foundation-heading" className="space-y-6">
        <div className="max-w-[64ch]">
          <h2
            id="vanta-foundation-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
          >
            Navigation tuned for speed and focus
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#555555]">
            Four bottom tabs keep everyday work (Dashboard, Sales, Inventory, and Reports) within thumb reach, while deeper accounting tools (Expenses, Receipts, Invoices, Receivables, and Payables) stay organized in the role-aware drawer.
          </p>
        </div>

        <div className="rounded-[20px] bg-[#F7F7F5] border border-[#EAEAEA] px-5 sm:px-8 lg:px-10 py-9 sm:py-11">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10 justify-items-center">
            {foundationTriad.map(item => (
              <figure
                key={item.label}
                className="w-full max-w-[260px] flex flex-col items-center text-center"
              >
                <VantaPhoneFrame
                  src={item.src}
                  alt={item.label}
                  mode={item.mode}
                  backdropSrc={item.backdropSrc}
                  className="w-full mb-4"
                />
                <figcaption className="space-y-1">
                  <p className="text-[14px] font-semibold text-[#111111]">
                    {item.label}
                  </p>
                  <p className="text-[13px] leading-[1.5] text-[#555555]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Visual & Component System Library */}
      <VantaComponentShowcase />

      {/* Closing Takeaway */}
      <section className="rounded-[22px] bg-[#EFF3EC] border border-[#D8E2D2] p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-[60ch] space-y-2">
          <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] leading-[1.24] text-[#111111]">
            Operational clarity without the spreadsheet fatigue
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#3F4A3B]">
            By unifying sales logging, barcode stock updates, bank transfer matching, credit due dates, and profit visibility in one interface, Vanta gives small business teams the same confidence bigger retailers rely on.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {['Sales POS', 'Barcode Stock', 'Trade Credit', 'Profit Clarity'].map(pill => (
            <span
              key={pill}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#D2DEC9] text-[12.5px] font-semibold text-[#2E4228] whitespace-nowrap"
            >
              {pill}
            </span>
          ))}
        </div>
      </section>
    </article>
  )
}

export default VantaCaseStudy
