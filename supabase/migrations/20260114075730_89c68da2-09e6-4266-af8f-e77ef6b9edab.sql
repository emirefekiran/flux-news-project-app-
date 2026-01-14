-- Step 1: Add email column to profiles
ALTER TABLE public.profiles ADD COLUMN email text;
CREATE INDEX idx_profiles_email ON public.profiles(email);