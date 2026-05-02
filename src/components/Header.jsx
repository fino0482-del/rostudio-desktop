import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Logo from './Logo'

export default function Header({ onPricingClick }) {
  const navigate = useNavigate()
  const location = useLocation()

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'

  if (isAuthPage) return null

  const scrollToSection = (id) => {
    if (location.pathname !== '/' && location.pathname !== '/home') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#06061a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 hover:opacity-80 transition">
          <Logo />
        </button>

        <nav className="flex items-center gap-8">
          <button
            onClick={() => scrollToSection('features')}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            FAQ
          </button>
          <button
            onClick={onPricingClick}
            className="text-sm text-gray-300 hover:text-white transition"
          >
            Pricing
          </button>
          <button
            onClick={() => navigate('/login')}
            className="text-sm bg-white text-black font-medium px-4 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Get Started
          </button>
        </nav>
      </div>
    </header>
  )
}
