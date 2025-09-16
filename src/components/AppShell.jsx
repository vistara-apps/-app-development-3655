import React, { useState } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Search, Menu, X, Zap, User, Calendar, Settings } from 'lucide-react'

const AppShell = ({ children, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="bg-dark-surface border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-8 h-8 bg-accent rounded-lg">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-dark-text-primary">SkillBounce</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('discovery')}
                className="text-dark-text-secondary hover:text-dark-text-primary transition-colors"
              >
                Discover
              </button>
              <button className="text-dark-text-secondary hover:text-dark-text-primary transition-colors">
                Host Workshop
              </button>
              <button className="text-dark-text-secondary hover:text-dark-text-primary transition-colors">
                My Sessions
              </button>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search workshops..."
                  className="bg-dark-surface-alt border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-dark-text-primary placeholder-gray-400 focus:outline-none focus:border-accent"
                />
              </div>
              <ConnectButton />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-dark-text-secondary hover:text-dark-text-primary"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-dark-surface border-t border-gray-800">
            <div className="px-4 py-3 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search workshops..."
                  className="w-full bg-dark-surface-alt border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-dark-text-primary placeholder-gray-400 focus:outline-none focus:border-accent"
                />
              </div>
              <nav className="space-y-2">
                <button 
                  onClick={() => {
                    onNavigate('discovery')
                    setIsMobileMenuOpen(false)
                  }}
                  className="block w-full text-left px-3 py-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  Discover
                </button>
                <button className="block w-full text-left px-3 py-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
                  Host Workshop
                </button>
                <button className="block w-full text-left px-3 py-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
                  My Sessions
                </button>
              </nav>
              <div className="pt-3 border-t border-gray-700">
                <ConnectButton />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-dark-surface border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center justify-center w-6 h-6 bg-accent rounded">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-dark-text-primary">SkillBounce</span>
              </div>
              <p className="text-dark-text-secondary text-sm">
                Master new skills through live, interactive micro-workshops.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-3">Platform</h3>
              <ul className="space-y-2 text-sm text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Discover</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Host Workshop</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-dark-text-primary mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-dark-text-secondary">
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-dark-text-primary transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-dark-text-secondary">
            © 2024 SkillBounce. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AppShell