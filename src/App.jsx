import React, { useState } from 'react'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import PricingModal from './components/PricingModal'

export default function App() {
  const [showPricing, setShowPricing] = useState(false)

  return (
    <Router>
      <div className="min-h-screen bg-[#06061a]">
        <Header onPricingClick={() => setShowPricing(true)} />
        <Routes>
          <Route path="/" element={<Home onPricingClick={() => setShowPricing(true)} />} />
          <Route path="/home" element={<Home onPricingClick={() => setShowPricing(true)} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
        {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}
      </div>
    </Router>
  )
}
