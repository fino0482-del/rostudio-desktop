import React from 'react'

export default function Logo({ size = 'default' }) {
  const textClass = size === 'small' ? 'text-lg' : 'text-xl'

  return (
    <div className={`flex items-center gap-2 ${textClass} font-bold`}>
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <span>
        <span className="text-gray-400 font-normal">RO</span>
        <span className="text-white font-bold">STUDIO</span>
      </span>
    </div>
  )
}
