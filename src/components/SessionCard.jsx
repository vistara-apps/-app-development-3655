import React from 'react'
import { useSession } from '../contexts/SessionContext'
import { Clock, Users, DollarSign, Calendar, Play } from 'lucide-react'
import Badge from './Badge'
import Avatar from './Avatar'

const SessionCard = ({ session, isLive = false, onSelect }) => {
  const { getCreatorById } = useSession()
  const creator = getCreatorById(session.creatorId)

  const formatTime = (timeString) => {
    const date = new Date(timeString)
    const now = new Date()
    
    if (isLive) {
      return 'LIVE NOW'
    }
    
    if (date.toDateString() === now.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
    } else {
      return date.toLocaleDateString([], { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit', 
        minute: '2-digit' 
      })
    }
  }

  return (
    <div className="card-elevated hover:scale-105 transition-all duration-250 cursor-pointer group" onClick={onSelect}>
      {/* Thumbnail */}
      <div className="relative mb-4 rounded-lg overflow-hidden">
        <img
          src={session.thumbnail}
          alt={session.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {isLive && (
          <div className="absolute top-3 left-3 flex items-center space-x-1 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span>LIVE</span>
          </div>
        )}
        {!isLive && (
          <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
            {session.durationMinutes}min
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-250 flex items-center justify-center">
          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-250" />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        {/* Category Badge */}
        <Badge variant="category">{session.category}</Badge>

        {/* Title */}
        <h3 className="text-lg font-semibold text-dark-text-primary group-hover:text-accent transition-colors line-clamp-2">
          {session.title}
        </h3>

        {/* Description */}
        <p className="text-dark-text-secondary text-sm line-clamp-2">
          {session.description}
        </p>

        {/* Creator Info */}
        <div className="flex items-center space-x-3">
          <Avatar src={creator?.profilePictureUrl} alt={creator?.username} size="sm" />
          <div>
            <p className="text-sm font-medium text-dark-text-primary">{creator?.username}</p>
            <p className="text-xs text-dark-text-secondary">{creator?.totalSessions} sessions</p>
          </div>
        </div>

        {/* Session Details */}
        <div className="grid grid-cols-2 gap-4 text-sm text-dark-text-secondary">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formatTime(session.startTime)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{session.attendeeCount}/{session.maxAttendees}</span>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="text-lg font-semibold text-dark-text-primary">{session.price}</span>
          </div>
          {isLive ? (
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Join Live
            </button>
          ) : (
            <button className="btn-primary text-sm px-4 py-2">
              Book Session
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SessionCard