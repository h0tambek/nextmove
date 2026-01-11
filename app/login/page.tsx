"use client"
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const send = async () => {
    await supabase.auth.signInWithOtp({ email })
    setSent(true)
  }

  return (
    <main>
      <h1>NextMove</h1>
      {sent ? <p>Check your email.</p> : (
        <>
          <input
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="you@email.com"
          />
          <button onClick={send}>Send magic link</button>
        </>
      )}
    </main>
  )
}
