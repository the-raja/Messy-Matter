import { createClient } from '@supabase/supabase-js'

let supabase = null
if (process.env.SUPABASE_URL && process.env.SUPABASE_KEY) {
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)
}

export default supabase
