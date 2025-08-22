-- Enforce strict RLS on profiles and ensure only owners can access their data

-- 1) Enable RLS on profiles (idempotent)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 2) Remove any overly permissive public read policy if it exists
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "public read profiles" ON public.profiles;

-- 3) Create least-privilege policies (idempotent via checks)
DO $$
BEGIN
  -- Select own profile
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_select_own'
  ) THEN
    EXECUTE $$
      CREATE POLICY profiles_select_own
      ON public.profiles
      FOR SELECT
      TO authenticated
      USING (auth.uid() = id);
    $$;
  END IF;

  -- Insert own profile
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_insert_own'
  ) THEN
    EXECUTE $$
      CREATE POLICY profiles_insert_own
      ON public.profiles
      FOR INSERT
      TO authenticated
      WITH CHECK (auth.uid() = id);
    $$;
  END IF;

  -- Update own profile
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_update_own'
  ) THEN
    EXECUTE $$
      CREATE POLICY profiles_update_own
      ON public.profiles
      FOR UPDATE
      TO authenticated
      USING (auth.uid() = id);
    $$;
  END IF;

  -- (Optional) Delete own profile - keep least privilege consistent
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE schemaname = 'public' AND tablename = 'profiles' AND policyname = 'profiles_delete_own'
  ) THEN
    EXECUTE $$
      CREATE POLICY profiles_delete_own
      ON public.profiles
      FOR DELETE
      TO authenticated
      USING (auth.uid() = id);
    $$;
  END IF;
END
$$;

-- 4) Ensure anon has no direct privileges (RLS still applies, this is just belt-and-suspenders)
REVOKE ALL ON TABLE public.profiles FROM anon;