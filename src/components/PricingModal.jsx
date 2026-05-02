import React, { useState } from 'react'
import { X, Check, Clock } from 'lucide-react'

export default function PricingModal({ onClose }) {
  const [isAnnual, setIsAnnual] = useState(true)

  const plusPrice = isAnnual ? '11.99' : '14.99'
  const billingText = isAnnual ? '/ month, billed annually' : '/ month'

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl mx-4">
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-gray-400 hover:text-white transition"
        >
          <X size={24} />
        </button>

        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-1.5 rounded-full text-sm transition ${
              !isAnnual ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-1.5 rounded-full text-sm transition flex items-center gap-1.5 ${
              isAnnual ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
            }`}
          >
            Annual
            <span className="bg-purple-600 text-white text-xs px-1.5 py-0.5 rounded-full">
              -20%
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Free Plan */}
          <div className="bg-white rounded-2xl p-6 text-black">
            <h3 className="text-lg font-semibold mb-1">Free</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-gray-500">/ month</span>
            </div>

            <div className="space-y-3 mb-8">
              <Feature text="AI script generation" />
              <Feature text="Real-time Studio sync" />
              <Feature text="Script reading and editing" />
              <Feature text="Limited daily usage" />
            </div>

            <button className="w-full py-3 rounded-lg bg-gray-100 text-black font-medium hover:bg-gray-200 transition">
              Get Started
            </button>
          </div>

          {/* Plus Plan */}
          <div className="bg-gradient-to-b from-[#1a1a3e] to-[#0f0f23] border border-purple-500/30 rounded-2xl p-6 text-white relative">
            <div className="absolute top-4 right-4">
              <span className="bg-purple-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase">
                Best Value
              </span>
            </div>

            <h3 className="text-lg font-semibold mb-1 text-purple-300">Rostudio Plus</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold">${plusPrice}</span>
              <span className="text-gray-400 text-sm">{billingText}</span>
            </div>

            <div className="space-y-3 mb-8">
              <FeaturePurple text="Everything in Free, plus:" />
              <FeaturePurple text="20x more daily usage" />
              <FeaturePurple text="Advanced model for complex tasks" />
              <FeaturePurple text="Planning mode — map out full systems" />
              <FeaturePurple text="Priority rate limits" />
              <FeaturePurple text="AI asset generation (3D, UI, audio)" coming />
            </div>

            <button className="w-full py-3 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Feature({ text }) {
  return (
    <div className="flex items-center gap-2.5">
      <Check size={16} className="text-gray-700 flex-shrink-0" />
      <span className="text-sm text-gray-700">{text}</span>
    </div>
  )
}

function FeaturePurple({ text, coming }) {
  return (
    <div className="flex items-center gap-2.5">
      <Check size={16} className="text-purple-400 flex-shrink-0" />
      <span className="text-sm text-gray-300">{text}</span>
      {coming && <Clock size={12} className="text-gray-500" />}
    </div>
  )
}
