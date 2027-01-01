import React from 'react'

/**
 * Reusable mobile device frame tuned to Vanta Business's 590x1278 raw UI exports.
 * Modes:
 * - "standard": crisp 9:19.5 frame matching full-height mobile screens
 * - "scrollable": interactive inner scroll for tall dashboard/checkout/breakdown screens
 * - "sheet": bottom-sheet overlay anchored above a dimmed backdrop
 * - "drawer": side navigation drawer anchored left over a dimmed home screen
 */
function VantaPhoneFrame({
  src,
  alt,
  mode = 'standard',
  backdropSrc,
  className = '',
  showScrollCue = true,
}) {
  return (
    <div
      className={`relative rounded-[28px] border-[7px] border-[#111111] bg-[#111111] shadow-[0_18px_40px_rgba(0,0,0,0.16)] overflow-hidden ${className}`}
    >
      <div className="relative aspect-[9/19.5] w-full rounded-[21px] overflow-hidden bg-white">
        {mode === 'standard' && (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover object-top block"
          />
        )}

        {mode === 'scrollable' && (
          <>
            <div
              tabIndex={0}
              role="region"
              aria-label={`${alt} (scrollable preview)`}
              className="w-full h-full overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3E5236] no-scrollbar"
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
            {showScrollCue && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/[0.09] to-transparent flex items-end justify-center pb-1.5"
              >
                <span className="px-2 py-0.5 rounded-full bg-white/95 border border-[#E5E5E5] text-[10px] font-medium text-[#444444] shadow-sm">
                  Scroll preview
                </span>
              </div>
            )}
          </>
        )}

        {mode === 'sheet' && (
          <div className="relative w-full h-full bg-[#F5F5F5]">
            {backdropSrc && (
              <img
                src={backdropSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="w-full h-full object-cover object-top block opacity-60"
              />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-x-0 bottom-0 max-h-[82%] overflow-hidden rounded-t-[16px] shadow-[0_-8px_24px_rgba(0,0,0,0.2)] bg-white">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>
        )}

        {mode === 'drawer' && (
          <div className="relative w-full h-full bg-[#F5F5F5]">
            {backdropSrc && (
              <img
                src={backdropSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="w-full h-full object-cover object-top block opacity-60"
              />
            )}
            <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-y-0 left-0 w-[81.5%] h-full bg-white shadow-[8px_0_28px_rgba(0,0,0,0.25)] overflow-hidden">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-full object-cover object-left-top block"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VantaPhoneFrame
