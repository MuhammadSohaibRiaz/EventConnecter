import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface Event {
  id?: number
  title: string
  description: string
  date: string
  location: string
  max_participants: number
  created_at?: string
}

export interface Volunteer {
  id?: number
  name: string
  email: string
  phone: string
  skills: string
  available: boolean
  created_at?: string
}
