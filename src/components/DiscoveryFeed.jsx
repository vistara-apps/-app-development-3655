import React, { useState } from 'react'
import { useSession } from '../contexts/SessionContext'
import SessionCard from './SessionCard'
import CategoryFilter from './CategoryFilter'
import { TrendingUp, Clock, Users, Star } from 'lucide-react'

const DiscoveryFeed = ({ onSessionSelect }) => {
  const { sessions, categories } = useSession()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('trending')

  const filteredSessions = sessions.filter(session => {
    if (selectedCategory === 'all') return true
    return session.category === selectedCategory
  })

  const sortedSessions = [...filteredSessions].sort((a, b) => {
    switch (sortBy) {
      case 'trending':
        return b.attendeeCount - a.attendeeCount
      case 'starting-soon':
        return new Date(a.startTime) - new Date(b.startTime)
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      default:
        return 0
    }
  })

  const liveSessions = sessions.filter(session => session.isLive)
  const upcomingSessions = sortedSessions.filter(session => !session.isLive)

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-12">
        <h1 className="text-4xl md:text-5xl font-semibold text-dark-text-primary leading-tight">
          Master new skills through
          <span className="text-accent block">live micro-workshops</span>
        </h1>
        <p className="text-xl text-dark-text-secondary max-w-2xl mx-auto">
          Join expert-led sessions, learn hands-on skills, and connect with creators in real-time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <button className="btn-primary">
            Explore Workshops
          </button>
          <button className="btn-outline">
            Become a Creator
          </button>
        </div>
      </div>

      {/* Live Sessions */}
      {liveSessions.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <h2 className="text-2xl font-semibold text-dark-text-primary">Live Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {liveessions.map(session => (
              <SessionCard
                key={session.sessionId}
                session={session}
                isLive={true}
                onSelect={() => onSessionSelect(session)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Filters and Sort */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <div className="flex items-center space-x-4">
          <span className="text-sm text-dark-text-secondary">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-dark-surface-alt border border-gray-700 rounded-lg px-3 py-2 text-sm text-dark-text-primary focus:outline-none focus:border-accent"
          >
            <option value="trending">Trending</option>
            <option value="starting-soon">Starting Soon</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className="w-5 h-5 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-dark-text-primary">{sessions.length}</div>
          <div className="text-sm text-dark-text-secondary">Active Sessions</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Users className="w-5 h-5 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-dark-text-primary">150+</div>
          <div className="text-sm text-dark-text-secondary">Active Creators</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Clock className="w-5 h-5 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-dark-text-primary">2.5k</div>
          <div className="text-sm text-dark-text-secondary">Hours Streamed</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="flex items-center justify-center mb-2">
            <Star className="w-5 h-5 text-accent" />
          </div>
          <div className="text-2xl font-semibold text-dark-text-primary">4.8</div>
          <div className="text-sm text-dark-text-secondary">Avg Rating</div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-dark-text-primary">Upcoming Workshops</h2>
        {upcomingSessions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingSessions.map(session => (
              <SessionCard
                key={session.sessionId}
                session={session}
                onSelect={() => onSessionSelect(session)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-dark-text-secondary">No workshops found for the selected category.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default DiscoveryFeed