import React, { useState } from 'react'
import { useSession } from '../contexts/SessionContext'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { ArrowLeft, Calendar, Clock, Users, DollarSign, Star, Play, MessageCircle, Share } from 'lucide-react'
import Avatar from './Avatar'
import Badge from './Badge'

const SessionDetail = ({ session, onBack, onJoinLive, onViewCreator }) => {
  const { getCreatorById, bookSession, isSessionBooked } = useSession()
  const { createSession } = usePaymentContext()
  const [isBooking, setIsBooking] = useState(false)
  const [isBooked, setIsBooked] = useState(isSessionBooked(session.sessionId))

  const creator = getCreatorById(session.creatorId)

  const formatDateTime = (timeString) => {
    const date = new Date(timeString)
    return {
      date: date.toLocaleDateString([], { 
        weekday: 'long',
        year: 'numeric',
        month: 'long', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }
  }

  const handleBookSession = async () => {
    setIsBooking(true)
    try {
      // Process payment
      await createSession(`$${(session.price / 100).toFixed(2)}`)
      
      // Book the session
      bookSession(session.sessionId)
      setIsBooked(true)
      
      alert('Session booked successfully!')
    } catch (error) {
      console.error('Booking failed:', error)
      alert('Booking failed. Please try again.')
    } finally {
      setIsBooking(false)
    }
  }

  const { date, time } = formatDateTime(session.startTime)

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to discovery</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero Image */}
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={session.thumbnail}
              alt={session.title}
              className="w-full h-64 md:h-80 object-cover"
            />
            {session.isLive && (
              <div className="absolute top-4 left-4 flex items-center space-x-2 bg-red-500 text-white px-3 py-2 rounded-lg">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-semibold">LIVE NOW</span>
              </div>
            )}
          </div>

          {/* Session Info */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="category">{session.category}</Badge>
              <button className="flex items-center space-x-1 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
                <Share className="w-4 h-4" />
                <span className="text-sm">Share</span>
              </button>
            </div>

            <h1 className="text-3xl md:text-4xl font-semibold text-dark-text-primary leading-tight">
              {session.title}
            </h1>

            <p className="text-lg text-dark-text-secondary leading-relaxed">
              {session.description}
            </p>
          </div>

          {/* Session Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-dark-surface rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <Calendar className="w-5 h-5 text-accent" />
                <span className="font-semibold text-dark-text-primary">Date & Time</span>
              </div>
              <p className="text-dark-text-secondary">{date}</p>
              <p className="text-dark-text-primary font-medium">{time}</p>
            </div>

            <div className="bg-dark-surface rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <Clock className="w-5 h-5 text-accent" />
                <span className="font-semibold text-dark-text-primary">Duration</span>
              </div>
              <p className="text-dark-text-primary font-medium">{session.durationMinutes} minutes</p>
            </div>

            <div className="bg-dark-surface rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <Users className="w-5 h-5 text-accent" />
                <span className="font-semibold text-dark-text-primary">Attendees</span>
              </div>
              <p className="text-dark-text-primary font-medium">
                {session.attendeeCount} / {session.maxAttendees} joined
              </p>
            </div>

            <div className="bg-dark-surface rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-2">
                <DollarSign className="w-5 h-5 text-accent" />
                <span className="font-semibold text-dark-text-primary">Price</span>
              </div>
              <p className="text-2xl font-semibold text-dark-text-primary">${session.price}</p>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="bg-dark-surface rounded-lg p-6">
            <h3 className="text-xl font-semibold text-dark-text-primary mb-4">What You'll Learn</h3>
            <ul className="space-y-2 text-dark-text-secondary">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <span>Hands-on practical techniques you can apply immediately</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <span>Direct feedback and personalized guidance from the expert</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <span>Access to exclusive resources and materials</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                <span>Opportunity to ask questions and get real-time answers</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Creator Profile */}
          <div className="card">
            <div className="flex items-center space-x-4 mb-4">
              <Avatar src={creator?.profilePictureUrl} alt={creator?.username} size="lg" />
              <div>
                <h3 className="text-lg font-semibold text-dark-text-primary">{creator?.username}</h3>
                <div className="flex items-center space-x-1 text-sm text-dark-text-secondary">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{creator?.rating}</span>
                  <span>•</span>
                  <span>{creator?.totalSessions} sessions</span>
                </div>
              </div>
            </div>
            <p className="text-dark-text-secondary text-sm mb-4">{creator?.bio}</p>
            <button
              onClick={() => onViewCreator(creator)}
              className="btn-outline w-full"
            >
              View Profile
            </button>
          </div>

          {/* Booking Card */}
          <div className="card">
            <div className="text-center space-y-4">
              <div className="text-3xl font-semibold text-dark-text-primary">${session.price}</div>
              
              {session.isLive ? (
                <button
                  onClick={() => onJoinLive(session)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
                >
                  <Play className="w-5 h-5" />
                  <span>Join Live Session</span>
                </button>
              ) : isBooked ? (
                <div className="space-y-2">
                  <button className="w-full bg-green-500 text-white py-3 px-6 rounded-lg font-semibold">
                    ✓ Booked
                  </button>
                  <p className="text-sm text-dark-text-secondary">
                    You'll receive a link to join the session
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleBookSession}
                  disabled={isBooking}
                  className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isBooking ? 'Processing...' : 'Book Session'}
                </button>
              )}

              <div className="text-sm text-dark-text-secondary">
                <p>• Instant access upon booking</p>
                <p>• 30-day money-back guarantee</p>
                <p>• Interactive Q&A included</p>
              </div>
            </div>
          </div>

          {/* Session Stats */}
          <div className="card">
            <h3 className="font-semibold text-dark-text-primary mb-4">Session Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Attendees</span>
                <span className="text-dark-text-primary font-medium">{session.attendeeCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-dark-text-secondary">Available Spots</span>
                <span className="text-dark-text-primary font-medium">{session.maxAttendees - session.attendeeCount}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(session.attendeeCount / session.maxAttendees) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SessionDetail