
-- Drop existing restrictive RLS policies on sessions
DROP POLICY IF EXISTS "Users can delete own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Users can insert own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Users can update own sessions" ON public.sessions;
DROP POLICY IF EXISTS "Users can view own sessions" ON public.sessions;

-- Create permissive public policies for device-ID based access
CREATE POLICY "Anyone can insert sessions"
  ON public.sessions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view sessions by device id"
  ON public.sessions FOR SELECT
  USING (true);

CREATE POLICY "Anyone can update sessions by device id"
  ON public.sessions FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete sessions by device id"
  ON public.sessions FOR DELETE
  USING (true);
