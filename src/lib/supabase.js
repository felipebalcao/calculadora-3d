import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://ncqtplxgsznnwchuidvf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jcXRwbHhnc3pubndjaHVpZHZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY5NzA2NTMsImV4cCI6MjA5MjU0NjY1M30.VMFKaL7bhtT3QOGXULEUCzAvNorC2zkBECnAqdl-dUU'
)
