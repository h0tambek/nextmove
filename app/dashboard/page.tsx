"use client"
import { supabase } from '@/lib/supabaseClient'

export default function Dashboard() {
  return (
    <main>
      <h1>Dashboard</h1>
      <button onClick={() => supabase.auth.signOut()}>
        Logout
      </button>
    </main>
  )
}
