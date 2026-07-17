import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

// Whether the client is actually configured. Consumers can check this to show
// a helpful message instead of firing requests that are guaranteed to fail.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

if (!isSupabaseConfigured) {
  // Do NOT throw here. This module is imported by pages that Next.js
  // pre-renders during `next build`. Throwing at import time fails the build,
  // which on Vercel means no deployment is produced and every route returns a
  // platform-level "404: NOT_FOUND". A missing backend config should never
  // take the whole site down — warn and let runtime data calls surface the
  // error gracefully instead.
  console.warn(
    'Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and ' +
      'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your environment ' +
      '(locally in .env.local, or in your Vercel project settings) and redeploy.'
  )
}

// Fall back to harmless placeholders when unconfigured so `createClient` does
// not throw at import time (it requires non-empty values). The client won't
// work until real env vars are provided, but the app will still build & deploy.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseKey || 'placeholder-anon-key'
)