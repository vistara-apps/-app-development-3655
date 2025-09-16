import React, { useState, useEffect } from 'react'
import { ArrowLeft, Mic, MicOff, Camera, CameraOff, MessageCircle, Users, Settings, Share } from 'lucide-react'
import Avatar from './Avatar'
import { useSession } from '../contexts/SessionContext'

const LiveSession = ({ session, onBack }) => {
  const { getCreatorById } = useSession()
  const [isMicOn, setIsMicOn] = useState(false)
  const [isCameraOn, setIsCameraOn] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [chatMessages, setChatMessages] = useState([])
  const [showChat, setShowChat] = useState(true)

  const creator = getCreatorById(session.creatorId)

  useEffect(() => {
    // Simulate incoming chat messages
    const messages = [
      { id: 1, user: 'Alice', message: 'Hello everyone! Excited for this session!', timestamp: new Date() },
      { id: 2, user: 'Bob', message: 'Can you share the resources mentioned?', timestamp: new Date() },
      { id: 3, user: creator?.username, message: 'Welcome everyone! Let\'s get started.', timestamp: new Date(), isCreator: true },
    ]
    setChatMessages(messages)
  }, [creator])

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage = {
        id: Date.now(),
        user: 'You',
        message: chatMessage,
        timestamp: new Date(),
        isUser: true
      }
      setChatMessages([...chatMessages, newMessage])
      setChatMessage('')
    }
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <div className="bg-dark-surface border-b border-gray-800 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Leave Session</span>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-semibold">LIVE</span>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-lg font-semibold text-dark-text-primary">{session.title}</h1>
            <p className="text-sm text-dark-text-secondary">with {creator?.username}</p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 text-sm text-dark-text-secondary">
              <Users className="w-4 h-4" />
              <span>{session.attendeeCount}</span>
            </div>
            <button className="p-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
              <Share className="w-5 h-5" />
            </button>
            <button className="p-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Main Video Area */}
        <div className="flex-1 bg-black relative">
          {/* Creator's Video Stream */}
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
            <div className="text-center space-y-4">
              <Avatar src={creator?.profilePictureUrl} alt={creator?.username} size="xl" />
              <div>
                <h2 className="text-xl font-semibold text-white">{creator?.username}</h2>
                <p className="text-gray-300">Host</p>
              </div>
            </div>
          </div>

          {/* Video Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-4 bg-black bg-opacity-50 rounded-lg p-3">
              <button
                onClick={() => setIsMicOn(!isMicOn)}
                className={`p-3 rounded-full transition-colors ${
                  isMicOn ? 'bg-accent text-white' : 'bg-gray-600 text-gray-300'
                }`}
              >
                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsCameraOn(!isCameraOn)}
                className={`p-3 rounded-full transition-colors ${
                  isCameraOn ? 'bg-accent text-white' : 'bg-gray-600 text-gray-300'
                }`}
              >
                {isCameraOn ? <Camera className="w-5 h-5" /> : <CameraOff className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setShowChat(!showChat)}
                className="p-3 rounded-full bg-gray-600 text-gray-300 hover:bg-gray-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Your Video (Picture-in-Picture) */}
          {isCameraOn && (
            <div className="absolute top-4 right-4 w-48 h-32 bg-gray-800 rounded-lg overflow-hidden border-2 border-gray-600">
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <span className="text-white text-sm">Your Camera</span>
              </div>
            </div>
          )}
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-dark-surface border-l border-gray-800 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-dark-text-primary">Live Chat</h3>
                <button
                  onClick={() => setShowChat(false)}
                  className="p-1 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map(msg => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${
                      msg.isCreator ? 'text-accent' : msg.isUser ? 'text-primary' : 'text-dark-text-primary'
                    }`}>
                      {msg.user}
                    </span>
                    <span className="text-xs text-dark-text-secondary">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm text-dark-text-secondary">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 bg-dark-surface-alt border border-gray-700 rounded-lg px-3 py-2 text-sm text-dark-text-primary placeholder-gray-400 focus:outline-none focus:border-accent"
                />
                <button
                  onClick={handleSendMessage}
                  className="btn-primary px-4 py-2 text-sm"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default LiveSession