import { formatMessageTime } from '../utils/helpers'
import { getInitials, getUserColor } from '../utils/helpers'
import { useAuth } from '../context/AuthContext'
import { Shield, Radio } from 'lucide-react'

/**
 * MessageBubble — renders a single message with correct alignment
 * and style based on type (sent/received/broadcast).
 */
export default function MessageBubble({ message }) {
  const { user } = useAuth()
  const isSent      = message.senderId === user?.userId
  const isBroadcast = message.messageType === 'BROADCAST'

  // Broadcast messages span full width with amber styling
  if (isBroadcast) {
    return (
      <div className="flex justify-center animate-fade-in">
        <div className="bubble-broadcast flex items-start gap-3 max-w-2xl">
          <div className="w-7 h-7 rounded-full bg-mil-amber/20 border border-mil-amber/40 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Radio className="w-3.5 h-3.5 text-mil-amber" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold text-mil-amber uppercase tracking-widest">
                BROADCAST — {message.senderUsername}
              </span>
              <span className="font-mono text-xs text-mil-muted ml-auto">
                {formatMessageTime(message.timestamp)}
              </span>
            </div>
            <p className="font-mono text-sm text-mil-text leading-relaxed">{message.content}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-end gap-2 animate-fade-in ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      {!isSent && (
        <div className={`w-8 h-8 rounded-full ${getUserColor(message.senderUsername)} flex items-center justify-center font-mono text-xs font-bold text-white flex-shrink-0`}>
          {getInitials(message.senderUsername)}
        </div>
      )}

      <div className={`flex flex-col gap-1 ${isSent ? 'items-end' : 'items-start'}`}>
        {/* Sender name for received messages */}
        {!isSent && (
          <span className="font-mono text-xs text-mil-muted px-1">{message.senderUsername}</span>
        )}

        {/* Message bubble */}
        <div className={isSent ? 'bubble-sent' : 'bubble-received'}>
          <p className="font-mono text-sm leading-relaxed break-words">{message.content}</p>
        </div>

        {/* Timestamp */}
        <span className="font-mono text-xs text-mil-muted px-1">
          {formatMessageTime(message.timestamp)}
          {isSent && <span className="ml-1 text-mil-green">✓</span>}
        </span>
      </div>
    </div>
  )
}
