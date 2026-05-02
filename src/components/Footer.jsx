import React from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  const navigate = useNavigate()

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button onClick={() => navigate('/')} className="hover:opacity-80 transition">
          <Logo size="small" />
        </button>

        <nav className="flex items-center gap-6">
          <a
            href="https://create.roblox.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Plugin
          </a>
          <button
            onClick={() => scrollToSection('features')}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            FAQ
          </button>
          <button
            onClick={() => navigate('/terms')}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Terms
          </button>
          <button
            onClick={() => navigate('/privacy')}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            Privacy
          </button>
        </nav>

        <span className="text-sm text-gray-500">
          &copy; 2026 Onbaby LLC
        </span>
      </div>
    </footer>
  )
}
