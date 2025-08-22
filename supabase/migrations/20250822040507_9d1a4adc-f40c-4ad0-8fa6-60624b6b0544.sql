-- Create destinations table
CREATE TABLE IF NOT EXISTS public.destinations (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  legal_status TEXT CHECK (legal_status IN ('legal', 'decriminalized', 'medical_only', 'restricted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on destinations (public read)
ALTER TABLE public.destinations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "destinations_select_all" ON public.destinations;
CREATE POLICY "destinations_select_all" ON public.destinations
  FOR SELECT USING (true);

-- Extend experiences table with MVP fields
ALTER TABLE public.experiences 
ADD COLUMN IF NOT EXISTS destination_id BIGINT REFERENCES public.destinations(id),
ADD COLUMN IF NOT EXISTS price NUMERIC(10,2),
ADD COLUMN IF NOT EXISTS max_group_size INTEGER,
ADD COLUMN IF NOT EXISTS image_url TEXT,
ADD COLUMN IF NOT EXISTS rating NUMERIC(3,2) DEFAULT 4.5;

-- Create bookings table
CREATE TABLE IF NOT EXISTS public.bookings (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  experience_id BIGINT NOT NULL REFERENCES public.experiences(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  stripe_session_id TEXT,
  booking_reference TEXT UNIQUE NOT NULL,
  total_amount NUMERIC(10,2) NOT NULL,
  booking_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  experience_date TIMESTAMPTZ,
  guest_count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on bookings
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "bookings_select_own" ON public.bookings;
DROP POLICY IF EXISTS "bookings_insert_own" ON public.bookings;
DROP POLICY IF EXISTS "bookings_update_own" ON public.bookings;

CREATE POLICY "bookings_select_own" ON public.bookings
  FOR SELECT USING (user_id::TEXT = auth.uid()::TEXT);

CREATE POLICY "bookings_insert_own" ON public.bookings
  FOR INSERT WITH CHECK (user_id::TEXT = auth.uid()::TEXT);

CREATE POLICY "bookings_update_own" ON public.bookings
  FOR UPDATE USING (user_id::TEXT = auth.uid()::TEXT);

-- Function to generate booking reference
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TEXT AS $$
BEGIN
  RETURN 'CT-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6)) || EXTRACT(EPOCH FROM NOW())::BIGINT % 10000;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate booking reference
CREATE OR REPLACE FUNCTION set_booking_reference()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.booking_reference IS NULL THEN
    NEW.booking_reference := generate_booking_reference();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_set_booking_reference ON public.bookings;
CREATE TRIGGER trigger_set_booking_reference
  BEFORE INSERT ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION set_booking_reference();

-- Insert seed data for destinations
INSERT INTO public.destinations (name, country, description, image_url, legal_status) VALUES
('Amsterdam', 'Netherlands', 'The cannabis capital of Europe with famous coffee shops and liberal policies.', 'https://images.unsplash.com/photo-1459679749843-913d8e246875?w=800', 'legal'),
('Denver', 'USA', 'Pioneer of cannabis legalization in the US with dispensaries and cannabis tours.', 'https://images.unsplash.com/photo-1619856699906-09e1f58c98b1?w=800', 'legal'),
('Barcelona', 'Spain', 'Home to private cannabis social clubs and Mediterranean cannabis culture.', 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800', 'decriminalized')
ON CONFLICT DO NOTHING;