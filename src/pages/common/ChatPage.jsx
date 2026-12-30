import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Paperclip, Phone, Send, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'

export default function ChatPage() {
  const navigate = useNavigate()
  const { toast } = useStore()
  const [text,setText] = useState('')
  const messagesEndRef = useRef(null)
  const [messages,setMessages] = useState([
    { id:1, from:'them', text:'Hello! Thanks for your interest. We can supply the required grade.', time:'10:32 AM' },
  ])
  const send = (e) => { e.preventDefault(); if(!text.trim()) return; setMessages((m)=>[...m,{id:Date.now(),from:'me',text:text.trim(),time:'Now'}]); setText('') }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  return (
    <div className="phone-page chat-page">
      <header className="chat-header">
        <button className="chat-back" type="button" aria-label="Go back" onClick={() => navigate(-1)}>
          <ArrowLeft size={21} />
        </button>
        <div className="chat-avatar">GT</div>
        <div className="chat-contact">
          <div>
            <strong>Greenleaf Timbers</strong>
            <ShieldCheck size={14} fill="currentColor" />
          </div>
          <small><i /> Online now</small>
        </div>
        <button
          className="chat-call"
          type="button"
          aria-label="Start voice call"
          onClick={() => toast('Demo voice call started')}
        >
          <Phone size={19} />
        </button>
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
