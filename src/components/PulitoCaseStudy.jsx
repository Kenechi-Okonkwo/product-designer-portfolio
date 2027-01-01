import React from 'react'
import { HiArrowUpRight } from 'react-icons/hi2'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import PulitoPhoneFrame from './pulito/PulitoPhoneFrame'
import OrderLifecycleBridge from './pulito/OrderLifecycleBridge'
import PulitoAppShowcase from './pulito/PulitoAppShowcase'
import {
  pulitoAsset,
  pulitoLinks,
  pulitoMeta,
  consumerHeroScreen,
  vendorHeroScreen,
  designSystemRows,
} from '../data/pulitoCaseStudy'

function PulitoCaseStudy() {
  return (
    <article className="space-y-14 sm:space-y-20 pb-6">
      {/* Asymmetric Split Dual-App Hero (distinct from Pluritongues' centered gradient hero) */}
      <section className="rounded-[22px] bg-[#F4F5F2] border border-[#E6EAE4] overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 p-6 sm:p-10 lg:p-12 items-center">
          {/* Left column: Identity, narrative, live availability */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3.5">
              <img
                src={pulitoAsset('LOGO1.jpeg')}
                alt="Pulito logo"
                width={52}
                height={52}
                className="w-[52px] h-[52px] rounded-[12px] object-cover shrink-0 ring-1 ring-black/[0.08]"
              />
              <div>
                <p className="text-[16px] font-semibold text-[#111111] leading-tight">Pulito</p>
                <p className="text-[13px] text-[#555555] leading-tight mt-0.5">
                  On-Demand Laundry Marketplace · Lagos
                </p>
              </div>
            </div>

            <h1 className="text-[28px] sm:text-[36px] lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#111111] max-w-[16ch]">
              One laundry order. Two apps built to stay in sync.
            </h1>

            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.65] text-[#444444] max-w-[54ch]">
              Finding a reliable laundry shouldn&apos;t require guesswork or chasing updates on WhatsApp. I designed both sides of Pulito — the Customer app for effortless pickup and clear pricing, and the Vendor app for order triage, fulfillment, and payouts.
            </p>

            {/* Live distribution & links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={pulitoLinks.website}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2E4632] hover:bg-[#233626] text-white text-[13.5px] font-medium whitespace-nowrap"
              >
                <span>Visit getpulito.com</span>
                <HiArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                href={pulitoLinks.vendorPlayStore}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#D9DFD6] hover:border-[#2E4632] text-[#111111] text-[13px] font-medium whitespace-nowrap"
              >
                <FaGooglePlay size={13} aria-hidden="true" className="text-[#2E4632]" />
                <span>Vendor on Google Play</span>
              </a>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFF6D1] border border-[#EBD682] text-[#5C4504] text-[12.5px] font-medium whitespace-nowrap">
                <FaApple size={14} aria-hidden="true" />
                <span>Live on App Store &amp; Play Store</span>
              </span>
            </div>

            {/* Clean metadata bar */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#E0E5DC]">
              {pulitoMeta.map(item => (
                <div key={item.label}>
                  <dt className="text-[11.5px] font-medium text-[#666666] mb-0.5">
                    {item.label}
                  </dt>
                  <dd className="text-[13.5px] font-semibold text-[#111111] leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Dual-App paired phone stage */}
          <div className="lg:col-span-6 flex items-end justify-center gap-4 sm:gap-6 pt-2 lg:pt-4">
            <div className="flex flex-col items-center w-[46%] max-w-[238px]">
              <span className="mb-3 px-3 py-1 rounded-full bg-[#2E4632] text-white text-[11.5px] font-medium whitespace-nowrap">
                Customer App
              </span>
              <PulitoPhoneFrame
                src={consumerHeroScreen}
                alt="Pulito Customer App home discovery screen"
                className="w-full"
              />
            </div>

            <div className="flex flex-col items-center w-[46%] max-w-[238px] mb-5 sm:mb-8">
              <span className="mb-3 px-3 py-1 rounded-full bg-[#FFF3BF] text-[#5E4604] border border-[#EBD682] text-[11.5px] font-medium whitespace-nowrap">
                Vendor App
              </span>
              <PulitoPhoneFrame
                src={vendorHeroScreen}
                alt="Pulito Vendor App incoming order queue"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Two-Sided Problem Framing */}
      <section aria-labelledby="pulito-problem-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2
            id="pulito-problem-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111]"
          >
            Two different jobs hiding inside one service
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#555555]">
            Most local laundry and car wash bookings in Lagos break down in the handoff: unclear garment totals before pickup, no visibility once clothes leave the doorstep, and manual order juggling for shop owners.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#EAEAEA] border border-[#EAEAEA] rounded-[18px] bg-white overflow-hidden">
          <div className="p-6 sm:p-7 space-y-3">
            <h3 className="text-[16px] font-semibold text-[#2E4632]">For Customers</h3>
            <ul className="space-y-2.5 text-[14.5px] leading-[1.55] text-[#444444]">
              <li>Vetted local laundries &amp; car wash providers surfaced by neighborhood, rating, and turnaround speed.</li>
              <li>Upfront NGN item pricing, pickup &amp; delivery fees, and VAT before paying via Paystack or Flutterwave.</li>
              <li>Door-to-door logistics with timestamped status updates instead of chasing messages.</li>
            </ul>
          </div>

          <div className="p-6 sm:p-7 space-y-3">
            <h3 className="text-[16px] font-semibold text-[#8F6B0A]">For Vendors</h3>
            <ul className="space-y-2.5 text-[14.5px] leading-[1.55] text-[#444444]">
              <li>Qualified local demand delivered straight to an actionable Accept / Reject queue.</li>
              <li>Custom service menus, per-item NGN rates, operating hours, and Open/Closed availability toggles.</li>
              <li>Built-in payout ledger tracking pending vs. paid settlements alongside customer reviews.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Shared 8-Stage Order Lifecycle */}
      <OrderLifecycleBridge />

      {/* Interactive Dual-App Perspective Switcher */}
      <PulitoAppShowcase />

      {/* One Brand, Two Densities — Design Comparison Table */}
      <section aria-labelledby="pulito-system-heading" className="space-y-6">
        <div className="max-w-[62ch]">
          <h2
            id="pulito-system-heading"
            className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.2] text-[#111111] mb-2"
          >
            One brand language, tuned for two workflows
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#555555]">
            Both apps share the same visual tokens so riders, operators, and customers immediately trust the product — while layout density adapts to each side&apos;s daily pace.
          </p>
        </div>

        <div className="overflow-x-auto rounded-[18px] border border-[#EAEAEA] bg-white">
          <table className="w-full min-w-[600px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] bg-[#FAFAFA]">
                <th scope="col" className="py-3.5 px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#666666] w-[22%]">
                  Dimension
                </th>
                <th scope="col" className="py-3.5 px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#2E4632] w-[39%]">
                  Customer App
                </th>
                <th scope="col" className="py-3.5 px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8F6B0A] w-[39%]">
                  Vendor App
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {designSystemRows.map(row => (
                <tr key={row.dimension}>
                  <th scope="row" className="py-4 px-5 text-[14px] font-semibold text-[#111111] align-top">
                    {row.dimension}
                  </th>
                  <td className="py-4 px-5 text-[14px] leading-[1.55] text-[#444444] align-top">
                    {row.customer}
                  </td>
                  <td className="py-4 px-5 text-[14px] leading-[1.55] text-[#444444] align-top">
                    {row.vendor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Shipped Closing Band */}
      <section className="rounded-[22px] bg-[#2E4632] text-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
        <div className="max-w-[56ch] space-y-2.5">
          <h2 className="text-[24px] sm:text-[30px] font-semibold tracking-[-0.025em] leading-[1.2]">
            Shipped and serving Lagos
          </h2>
          <p className="text-[15px] leading-[1.6] text-white/[0.86]">
            Designed end-to-end across both consumer and vendor experiences for Safeboxx Technologies Ltd. Pulito is live on the Apple App Store and Google Play Store, powering local laundry and delivery operations across Lagos, Nigeria.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={pulitoLinks.website}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F2C400] hover:bg-[#E0B500] text-[#111111] text-[13.5px] font-semibold whitespace-nowrap"
          >
            <span>getpulito.com</span>
            <HiArrowUpRight size={15} aria-hidden="true" />
          </a>

          <a
            href={pulitoLinks.vendorPlayStore}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.12] hover:bg-white/20 text-white border border-white/20 text-[13.5px] font-medium whitespace-nowrap"
          >
            <FaGooglePlay size={13} aria-hidden="true" />
            <span>Vendor App (Play Store)</span>
          </a>
        </div>
      </section>
    </article>
  )
}

export default PulitoCaseStudy
