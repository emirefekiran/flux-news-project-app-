-- Add language preference and recovery key columns to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS preferred_language text DEFAULT 'tr',
ADD COLUMN IF NOT EXISTS recovery_key_hash text;

-- Add index for recovery key lookups
CREATE INDEX IF NOT EXISTS idx_profiles_username_recovery ON public.profiles(username);