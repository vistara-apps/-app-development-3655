import React, { createContext, useContext, useState, useEffect } from 'react'

const SessionContext = createContext()

export const useSession = () => {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState([])
  const [categories, setCategories] = useState([])
  const [creators, setCreators] = useState([])
  const [bookings, setBookings] = useState([])

  // Mock data initialization
  useEffect(() => {
    // Initialize mock categories
    setCategories([
      { categoryId: 1, name: 'Programming' },
      { categoryId: 2, name: 'Design' },
      { categoryId: 3, name: 'Business' },
      { categoryId: 4, name: 'Crafts' },
      { categoryId: 5, name: 'Music' },
      { categoryId: 6, name: 'Cooking' },
    ])

    // Initialize mock creators
    setCreators([
      {
        userId: 1,
        username: 'sarah_dev',
        email: 'sarah@example.com',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b787?w=100&h=100&fit=crop&crop=face',
        bio: 'Full-stack developer with 8 years experience. Love teaching React patterns and clean code.',
        isCreator: true,
        rating: 4.9,
        totalSessions: 45,
        followers: 1200
      },
      {
        userId: 2,
        username: 'mike_design',
        email: 'mike@example.com',
        profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        bio: 'UI/UX designer specializing in micro-interactions and design systems.',
        isCreator: true,
        rating: 4.8,
        totalSessions: 32,
        followers: 890
      },
      {
        userId: 3,
        username: 'alex_craft',
        email: 'alex@example.com',
        profilePictureUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        bio: 'Leatherworking artisan with 15 years of experience. Traditional techniques meet modern design.',
        isCreator: true,
        rating: 4.9,
        totalSessions: 28,
        followers: 650
      }
    ])

    // Initialize mock sessions
    setSessions([
      {
        sessionId: 1,
        creatorId: 1,
        title: 'Advanced React Hooks Patterns',
        description: 'Learn custom hooks, useCallback optimization, and complex state management patterns that will make your React code cleaner and more performant.',
        startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
        durationMinutes: 45,
        price: 15,
        category: 'Programming',
        streamUrl: 'https://example.com/stream1',
        isLive: false,
        attendeeCount: 23,
        maxAttendees: 50,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop'
      },
      {
        sessionId: 2,
        creatorId: 2,
        title: 'Micro-Interactions in Figma',
        description: 'Master the art of creating delightful micro-interactions that enhance user experience. Hands-on workshop with real examples.',
        startTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
        durationMinutes: 60,
        price: 20,
        category: 'Design',
        streamUrl: 'https://example.com/stream2',
        isLive: false,
        attendeeCount: 18,
        maxAttendees: 30,
        thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop'
      },
      {
        sessionId: 3,
        creatorId: 3,
        title: 'Hand-Stitching Leather Wallets',
        description: 'Traditional saddle stitching techniques for creating durable leather goods. Perfect for beginners and intermediate crafters.',
        startTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), // 6 hours from now
        durationMinutes: 90,
        price: 25,
        category: 'Crafts',
        streamUrl: 'https://example.com/stream3',
        isLive: false,
        attendeeCount: 12,
        maxAttendees: 20,
        thumbnail: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=225&fit=crop'
      },
      {
        sessionId: 4,
        creatorId: 1,
        title: 'Python for Data Visualization',
        description: 'LIVE NOW: Create stunning charts and interactive dashboards using matplotlib, seaborn, and plotly.',
        startTime: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // Started 10 minutes ago
        durationMinutes: 60,
        price: 18,
        category: 'Programming',
        streamUrl: 'https://example.com/stream4',
        isLive: true,
        attendeeCount: 35,
        maxAttendees: 40,
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop'
      },
      {
        sessionId: 5,
        creatorId: 2,
        title: 'Logo Design in 30 Minutes',
        description: 'Rapid logo design process from concept to completion. Learn the techniques pros use for quick client work.',
        startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
        durationMinutes: 30,
        price: 12,
        category: 'Design',
        streamUrl: 'https://example.com/stream5',
        isLive: false,
        attendeeCount: 8,
        maxAttendees: 25,
        thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=225&fit=crop'
      }
    ])
  }, [])

  const getSessionsByCreator = (creatorId) => {
    return sessions.filter(session => session.creatorId === creatorId)
  }

  const getCreatorById = (creatorId) => {
    return creators.find(creator => creator.userId === creatorId)
  }

  const bookSession = (sessionId) => {
    const booking = {
      bookingId: Date.now(),
      userId: 'current-user',
      sessionId,
      bookingTime: new Date().toISOString(),
      paymentStatus: 'completed'
    }
    setBookings([...bookings, booking])
    return booking
  }

  const isSessionBooked = (sessionId) => {
    return bookings.some(booking => booking.sessionId === sessionId && booking.paymentStatus === 'completed')
  }

  return (
    <SessionContext.Provider value={{
      sessions,
      categories,
      creators,
      bookings,
      getSessionsByCreator,
      getCreatorById,
      bookSession,
      isSessionBooked,
      setSessions,
      setCategories,
      setCreators
    }}>
      {children}
    </SessionContext.Provider>
  )
}