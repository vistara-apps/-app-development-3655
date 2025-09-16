import React, { useState } from 'react'
import AppShell from './components/AppShell'
import DiscoveryFeed from './components/DiscoveryFeed'
import SessionDetail from './components/SessionDetail'
import CreatorProfile from './components/CreatorProfile'
import LiveSession from './components/LiveSession'
import { SessionProvider } from './contexts/SessionContext'

function App() {
  const [currentView, setCurrentView] = useState('discovery')
  const [selectedSession, setSelectedSession] = useState(null)
  const [selectedCreator, setSelectedCreator] = useState(null)

  const handleViewChange = (view, data) => {
    setCurrentView(view)
    if (view === 'session-detail') {
      setSelectedSession(data)
    } else if (view === 'creator-profile') {
      setSelectedCreator(data)
    } else if (view === 'live-session') {
      setSelectedSession(data)
    }
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'discovery':
        return <DiscoveryFeed onSessionSelect={(session) => handleViewChange('session-detail', session)} />
      case 'session-detail':
        return (
          <SessionDetail 
            session={selectedSession} 
            onBack={() => setCurrentView('discovery')}
            onJoinLive={(session) => handleViewChange('live-session', session)}
            onViewCreator={(creator) => handleViewChange('creator-profile', creator)}
          />
        )
      case 'creator-profile':
        return (
          <CreatorProfile 
            creator={selectedCreator} 
            onBack={() => setCurrentView('discovery')}
            onSessionSelect={(session) => handleViewChange('session-detail', session)}
          />
        )
      case 'live-session':
        return (
          <LiveSession 
            session={selectedSession} 
            onBack={() => setCurrentView('discovery')}
          />
        )
      default:
        return <DiscoveryFeed onSessionSelect={(session) => handleViewChange('session-detail', session)} />
    }
  }

  return (
    <SessionProvider>
      <div className="min-h-screen bg-dark-bg dark">
        <AppShell onNavigate={handleViewChange}>
          {renderCurrentView()}
        </AppShell>
      </div>
    </SessionProvider>
  )
}

export default App