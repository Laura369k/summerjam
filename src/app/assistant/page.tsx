'use client'

import { useEffect, useRef, useState } from 'react'
import { usePets } from '@/context/PetContext'
import { ask, SUGGESTED_QUESTIONS } from '@/lib/assistant'
import { PageHeader, Card, NoPet } from '@/components/ui'

// Very small markdown-ish renderer for **bold**, _italics_, and line breaks so
// the assistant's replies read nicely without pulling in a markdown library.
function renderText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts: React.ReactNode[] = []
    const regex = /(\*\*[^*]+\*\*|_[^_]+_)/g
    let last = 0
    let m: RegExpExecArray | null
    while ((m = regex.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index))
      const tok = m[0]
      if (tok.startsWith('**')) parts.push(<strong key={m.index}>{tok.slice(2, -2)}</strong>)
      else parts.push(<em key={m.index}>{tok.slice(1, -1)}</em>)
      last = m.index + tok.length
    }
    if (last < line.length) parts.push(line.slice(last))
    return <p key={i}>{parts}</p>
  })
}

export default function Assistant() {
  const { activePet, chatsFor, addChat, clearChats } = usePets()
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const pet = activePet
  const messages = pet ? chatsFor(pet.id) : []

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages.length, thinking])

  if (!pet) {
    return (
      <div>
        <PageHeader title="AI care assistant" icon="💬" />
        <NoPet />
      </div>
    )
  }

  async function send(text: string) {
    const q = text.trim()
    if (!q || thinking || !pet) return
    setInput('')
    addChat({ petId: pet.id, role: 'user', text: q, at: new Date().toISOString() })
    setThinking(true)
    try {
      const reply = await ask(pet, q)
      addChat({ petId: pet.id, role: 'assistant', text: reply.text, at: new Date().toISOString() })
    } finally {
      setThinking(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="AI care assistant"
        icon="💬"
        subtitle={`Ask about ${pet.name}'s diet, health, and care — answers use their profile.`}
      />

      <Card className="chat-card">
        <div className="chat-scroll" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="chat-welcome">
              <p>👋 Hi! I'm your PawPlan assistant. I know {pet.name} is a {pet.breed} ({pet.weightKg} kg, goal: {pet.goal}). Ask me anything about their care.</p>
              <div className="chat-suggestions">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button key={q} className="chip" onClick={() => send(q)}>{q}</button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className={`chat-msg ${m.role}`}>
              <div className="chat-bubble">{renderText(m.text)}</div>
            </div>
          ))}
          {thinking && (
            <div className="chat-msg assistant">
              <div className="chat-bubble typing"><span></span><span></span><span></span></div>
            </div>
          )}
        </div>

        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about ${pet.name}...`}
            aria-label="Message"
          />
          <button className="btn primary" type="submit" disabled={thinking || !input.trim()}>Send</button>
        </form>
      </Card>

      {messages.length > 0 && (
        <div className="toolbar">
          <button className="btn ghost sm" onClick={() => clearChats(pet.id)}>Clear conversation</button>
        </div>
      )}
    </div>
  )
}
