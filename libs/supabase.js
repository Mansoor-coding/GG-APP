import { createClient } from '@supabase/supabase-js'
  
  const supabaseUrl = process.env.https://jttfbuefabgxoffgmwer.supabase.co/rest/v1/
  const supabaseKey = process.env.sb_publishable_LdgZgjTrmSasTQcep6S0Ew_GA5aUti7
  
  export const supabase = createClient(supabaseUrl, supabaseKey)
