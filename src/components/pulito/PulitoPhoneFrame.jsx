import React from 'react'

/**
 * Reusable mobile device frame tailored to Pulito's raw UI exports.
 * Supports:
 * - "standard": crisp 9:19.5 phone frame matching standard 563x1218 exports
 * - "scrollable": lets readers scroll tall checkout / 8-stage timeline screens inside the phone
 * - "sheet": displays a bottom-sheet export anchored cleanly over a dimmed backdrop screen
 */
function PulitoPhoneFrame({
  src,
  alt,
  mode = 'standard',
  backdropSrc,
  className = '',
  showScrollCue = true,
}) {
  return (
    <div
      className={`relative rounded-[28px] border-[7px] border-[#111111] bg-[#111111] shadow-[0_18px_40px_rgba(17,17,17,0.14)] overflow-hidden ${className}`}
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
              className="w-full h-full overflow-y-auto overscroll-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E4632] no-scrollbar"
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
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/[0.08] to-transparent flex items-end justify-center pb-1.5"
              >
                <span className="px-2 py-0.5 rounded-full bg-white/95 border border-[#E5E5E5] text-[10px] font-medium text-[#555555] shadow-sm">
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
                className="w-full h-full object-cover object-top block opacity-55"
              />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-black/35"
            />
            <div className="absolute inset-x-0 bottom-0 max-h-[82%] overflow-hidden rounded-t-[16px] shadow-[0_-8px_24px_rgba(0,0,0,0.18)] bg-white">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PulitoPhoneFrame
