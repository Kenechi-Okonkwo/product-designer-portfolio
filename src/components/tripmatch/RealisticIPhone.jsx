import React from 'react'

/**
 * Hardware-detailed titanium iPhone 15 Pro mockup for the TripMatch visual showcase.
 * Renders subtle side buttons, chamfered metallic frame, inner bezel, glass glare sheen,
 * and layered soft shadow tuned for angled / 3D showcase compositions.
 */
function RealisticIPhone({
  src,
  alt,
  className = '',
  glare = true,
  priority = false,
  darkShadow = true,
}) {
  return (
    <div className={`relative select-none ${className}`}>
      {/* Left hardware buttons: Action + Volume Up + Volume Down */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[15%] w-[3px] h-[5.5%] rounded-l-[2px] bg-gradient-to-b from-[#6B7280] via-[#374151] to-[#1F2937]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[24%] w-[3px] h-[9%] rounded-l-[2px] bg-gradient-to-b from-[#6B7280] via-[#374151] to-[#1F2937]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2.5px] top-[35%] w-[3px] h-[9%] rounded-l-[2px] bg-gradient-to-b from-[#6B7280] via-[#374151] to-[#1F2937]"
      />

      {/* Right hardware button: Side / Power */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2.5px] top-[26%] w-[3px] h-[13%] rounded-r-[2px] bg-gradient-to-b from-[#6B7280] via-[#374151] to-[#1F2937]"
      />

      {/* Outer titanium metallic rim */}
      <div
        className={`relative p-[3px] rounded-[34px] bg-gradient-to-br from-[#6A7588] via-[#1C212B] to-[#465063] ${
          darkShadow
            ? 'shadow-[0_32px_68px_rgba(4,12,32,0.55),0_10px_24px_rgba(4,12,32,0.35)]'
            : 'shadow-[0_28px_56px_rgba(14,40,102,0.22),0_8px_20px_rgba(14,40,102,0.12)]'
        }`}
      >
        {/* Inner black glass bezel */}
        <div className="relative rounded-[31px] bg-[#0B0D12] p-[6px] sm:p-[7px] overflow-hidden">
          {/* Active display */}
          <div className="relative aspect-[9/19.5] w-full rounded-[24px] overflow-hidden bg-white">
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              draggable={false}
              className="w-full h-full object-cover object-top block"
            />

            {/* Subtle diagonal glass reflection sheen */}
            {glare && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0.03)_28%,transparent_48%)]"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RealisticIPhone
