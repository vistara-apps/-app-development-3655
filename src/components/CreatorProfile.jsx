import React from 'react'
import { useSession } from '../contexts/SessionContext'
import { ArrowLeft, Star, Users, Calendar, MapPin, ExternalLink } from 'lucide-react'
import Avatar from './Avatar'
import SessionCard from './SessionCard'

const CreatorProfile = ({ creator, onBack, onSessionSelect }) => {
  const { getSessionsByCreator } = useSession()
  const creatorSessions = getSessionsByCreator(creator.userId)

  const upcomingSessions = creatorSessions.filter(session => !session.isLive && new Date(session.startTime) > new Date())
  const pastSessions = creatorSessions.filter(session => !session.isLive && new Date(session.startTime) <= new Date())

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      {/* Creator Header */}
      <div className="bg-dark-surface rounded-lg p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
          <Avatar src={creator.profilePictureUrl} alt={creator.username} size="xl" />
          
          <div className="flex-1 space-y-4">
            <div>
              <h1 className="text-3xl font-semibold text-dark-text-primary">{creator.username}</h1>
              <p className="text-dark-text-secondary mt-2">{creator.bio}</p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-dark-text-primary font-medium">{creator.rating}</span>
                <span className="text-dark-text-secondary">rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-dark-text-primary font-medium">{creator.followers}</span>
                <span className="text-dark-text-secondary">followers</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-accent" />
                <span className="text-dark-text-primary font-medium">{creator.totalSessions}</span>
                <span className="text-dark-text-secondary">sessions</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="btn-primary">
                Follow
              </button>
              <button className="btn-outline">
                Message
              </button>
              <button className="flex items-center space-x-2 btn-outline">
                <ExternalLink className="w-4 h-4" />
                <span>Portfolio</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Creator Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold text-dark-text-primary mb-1">{creator.totalSessions}</div>
          <div className="text-sm text-dark-text-secondary">Total Sessions</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold text-dark-text-primary mb-1">{creator.followers}</div>
          <div className="text-sm text-dark-text-secondary">Followers</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold text-dark-text-primary mb-1">{creator.rating}</div>
          <div className="text-sm text-dark-text-secondary">Avg Rating</div>
        </div>
        <div className="bg-dark-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-semibold text-dark-text-primary mb-1">95%</div>
          <div className="text-sm text-dark-text-secondary">Response Rate</div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-dark-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold text-dark-text-primary mb-4">About</h2>
        <div className="space-y-4 text-dark-text-secondary">
          <p>
            {creator.bio} With years of hands-on experience, I'm passionate about sharing practical knowledge 
            that helps others grow their skills and achieve their goals.
          </p>
          <div className="space-y-2">
            <h3 className="font-medium text-dark-text-primary">Specialties:</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-dark-surface-alt px-3 py-1 rounded-full text-sm">React</span>
              <span className="bg-dark-surface-alt px-3 py-1 rounded-full text-sm">JavaScript</span>
              <span className="bg-dark-surface-alt px-3 py-1 rounded-full text-sm">Node.js</span>
              <span className="bg-dark-surface-alt px-3 py-1 rounded-full text-sm">UI/UX</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Sessions */}
      {upcomingSessions.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-dark-text-primary">Upcoming Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingSessions.map(session => (
              <SessionCard
                key={session.sessionId}
                session={session}
                onSelect={() => onSessionSelect(session)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Past Sessions */}
      {pastSessions.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-dark-text-primary">Past Sessions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastSessions.slice(0, 6).map(session => (
              <SessionCard
                key={session.sessionId}
                session={session}
                onSelect={() => onSessionSelect(session)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <div className="bg-dark-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold text-dark-text-primary mb-6">Reviews</h2>
        <div className="space-y-4">
          {/* Mock reviews */}
          <div className="border-b border-gray-700 pb-4">
            <div className="flex items-center space-x-3 mb-2">
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" alt="reviewer" size="sm" />
              <div>
                <p className="font-medium text-dark-text-primary">John D.</p>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-dark-text-secondary text-sm">
              "Excellent session! Sarah explained complex React concepts in a very clear and practical way. 
              The hands-on approach made it easy to follow along."
            </p>
          </div>
          
          <div className="border-b border-gray-700 pb-4">
            <div className="flex items-center space-x-3 mb-2">
              <Avatar src="https://images.unsplash.com/photo-1494790108755-2616b612b787?w=40&h=40&fit=crop&crop=face" alt="reviewer" size="sm" />
              <div>
                <p className="font-medium text-dark-text-primary">Emily R.</p>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-dark-text-secondary text-sm">
              "Great value for money. Learned practical techniques I could immediately apply to my projects. 
              Would definitely book another session!"
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreatorProfile