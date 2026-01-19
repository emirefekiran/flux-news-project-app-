-- Allow authenticated users to view basic profile info (for DM user search)
CREATE POLICY "Authenticated users can view profiles for messaging" 
ON public.profiles 
FOR SELECT 
TO authenticated
USING (true);

-- Drop the old restrictive select policy if it exists  
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;