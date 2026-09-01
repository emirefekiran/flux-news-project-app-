-- deduplicate usernames defensively is not needed; enforce uniqueness
CREATE UNIQUE INDEX IF NOT EXISTS profiles_username_lower_key ON public.profiles (lower(username));
CREATE UNIQUE INDEX IF NOT EXISTS profiles_user_id_key ON public.profiles (user_id);

CREATE OR REPLACE FUNCTION public.check_username_exists(check_username text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE lower(username) = lower(trim(check_username))
  );
$$;

GRANT EXECUTE ON FUNCTION public.check_username_exists(text) TO anon, authenticated;