import React from 'react'
import { motion } from 'framer-motion'
import { HiHeart, HiOutlineEye } from 'react-icons/hi2'
import { formatCount } from '../utils/caseStudyMeta'

function EngagementBar({ readMinutes, likes, views, liked, onToggleLike, className = '' }) {
  return (
    <div
      className={`flex items-center flex-wrap gap-2 sm:gap-2.5 ${className}`}
      aria-label="Case study engagement"
    >
      {/* Estimated reading time */}
      <span
        title="Estimated reading time"
        className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#EFEFEF] text-[13px] font-medium leading-none text-[#111111] whitespace-nowrap select-none tabular-nums"
      >
        {readMinutes} min read
      </span>

      {/* Interactive like counter */}
      <motion.button
        type="button"
        onClick={onToggleLike}
        aria-pressed={liked}
        aria-label={liked ? `Unlike this case study (${formatCount(likes)} likes)` : `Like this case study (${formatCount(likes)} likes)`}
        title={liked ? 'Unlike case study' : 'Like case study'}
        whileTap={{ scale: 0.94 }}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium leading-none whitespace-nowrap select-none tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-1 ${
          liked
            ? 'bg-[#FDECEF] text-[#BE123C] hover:bg-[#FADBE1]'
            : 'bg-[#EFEFEF] text-[#111111] hover:bg-[#E5E5E5]'
        }`}
      >
        <motion.span
          key={liked ? 'liked' : 'unliked'}
          initial={liked ? { scale: 0.7 } : false}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 20 }}
          className="inline-flex items-center"
        >
          <HiHeart
            size={15}
            aria-hidden="true"
            className={liked ? 'text-[#E11D48]' : 'text-[#969696]'}
          />
        </motion.span>
        <span>{formatCount(likes)}</span>
      </motion.button>

      {/* View counter */}
      <span
        title="Case study views"
        aria-label={`${formatCount(views)} views`}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EFEFEF] text-[13px] font-medium leading-none text-[#111111] whitespace-nowrap select-none tabular-nums"
      >
        <HiOutlineEye size={15} aria-hidden="true" className="text-[#969696]" />
        <span>{formatCount(views)}</span>
      </span>
    </div>
  )
}

export default EngagementBar
