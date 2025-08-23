-- Fix security exposure on bookings: remove overly permissive policy
-- This policy allowed ALL operations with USING (true), which effectively bypassed RLS.
-- Users should only be able to access their own rows via the existing owner-scoped policies.

BEGIN;

DROP POLICY IF EXISTS "Functions can access bookings" ON public.bookings;

-- Ensure essential owner-scoped policies exist (idempotent re-create for safety)
-- Note: If these policies already exist, the CREATE will fail; that's OK and the transaction will continue.
DO $$
BEGIN
  BEGIN
    CREATE POLICY bookings_select_own ON public.bookings
    FOR SELECT TO authenticated
    USING (user_id = auth.uid());
  EXCEPTION WHEN duplicate_object THEN NULL; END;

  BEGIN
    CREATE POLICY bookings_insert_own ON public.bookings
    FOR INSERT TO authenticated
    WITH CHECK (user_id = auth.uid());
  EXCEPTION WHEN duplicate_object THEN NULL; END;

  BEGIN
    CREATE POLICY bookings_update_own ON public.bookings
    FOR UPDATE TO authenticated
    USING (user_id = auth.uid());
  EXCEPTION WHEN duplicate_object THEN NULL; END;

  BEGIN
    CREATE POLICY bookings_delete_own ON public.bookings
    FOR DELETE TO authenticated
    USING (user_id = auth.uid());
  EXCEPTION WHEN duplicate_object THEN NULL; END;
END $$;

COMMIT;