-- Step 2: Drop and recreate the function with email
DROP FUNCTION IF EXISTS public.get_profile_by_username(text);

CREATE FUNCTION public.get_profile_by_username(check_username text)
RETURNS TABLE(user_id uuid, username text, avatar_url text, email text)
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = public
AS $$
    SELECT p.user_id, p.username, p.avatar_url, p.email
    FROM public.profiles p 
    WHERE p.username = check_username
$$;