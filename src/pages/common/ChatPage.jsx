import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Paperclip, Phone, Send, ShieldCheck } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../../store/useStore'

export default function ChatPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const contactName = searchParams.get('name') || 'Greenleaf Timbers'
  const contactPhone = searchParams.get('phone') || '+919876543210'
  const { toast } = useStore()
  const [text,setText] = useState('')
  const messagesEndRef = useRef(null)
  const storageKey = `woodmart-chat-${contactName}`
  const [messages,setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || 'null') || [
        { id:1, from:'them', text:'Hello! Thanks for contacting us. How can we help?', time:'10:32 AM' },
      ]
    } catch {
      return [{ id:1, from:'them', text:'Hello! Thanks for contacting us.', time:'10:32 AM' }]
    }
  })
  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages((current) => {
      const next = [...current, { id:Date.now(), from:'me', text:text.trim(), time:'Now' }]
      localStorage.setItem(storageKey, JSON.stringify(next))
      return next
    })
    setText('')
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
      if (saved) setMessages(saved)
    } catch {
      setMessages([{ id:1, from:'them', text:'Hello! Thanks for contacting us.', time:'10:32 AM' }])
    }
  }, [storageKey])

  return (
    <div className="phone-page chat-page">
      <header className="chat-header">
        <button className="chat-back" type="button" aria-label="Go back" onClick={() => navigate(-1)}>
          <ArrowLeft size={21} />
        </button>
        <div className="chat-avatar">{contactName.split(' ').map((word) => word[0]).join('').slice(0,2).toUpperCase()}</div>
        <div className="chat-contact">
          <div>
            <strong>{contactName}</strong>
            <ShieldCheck size={14} fill="currentColor" />
          </div>
          <small><i /> Online now</small>
        </div>
        <a
          className="chat-call"
          aria-label={`Call ${contactName}`}
          href={`tel:${contactPhone}`}
        >
          <Phone size={19} />
        </a>
      </header>

      <main className="chat-messages" aria-live="polite">
        <div className="chat-day"><span>Today</span></div>
        {messages.map((message) => (
          <div key={message.id} className={`chat-bubble ${message.from}`}>
            <p>{message.text}</p>
            <small>{message.time}</small>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </main>

      <form className="chat-compose" onSubmit={send}>
        <button
          className="chat-attach"
          type="button"
          aria-label="Attach file"
          onClick={() => toast('Attachment picker opened')}
        >
          <Paperclip size={18} />
        </button>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Type a message..."
          aria-label="Message"
        />
        <button className="chat-send" type="submit" aria-label="Send message">
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
