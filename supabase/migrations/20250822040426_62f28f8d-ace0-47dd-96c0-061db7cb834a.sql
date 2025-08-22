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

-- Insert seed experiences
INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Cannabis Coffee Shop Tour',
  'Explore Amsterdams famous coffee shops with a knowledgeable local guide. Learn about cannabis culture and enjoy tastings.',
  45.00,
  180,
  8,
  'https://images.unsplash.com/photo-1545315003-c5ad6226c272?w=800',
  4.8,
  d.id,
  'tour'
FROM public.destinations d WHERE d.name = 'Amsterdam'
ON CONFLICT DO NOTHING;

INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Cannabis Cooking Class',
  'Learn to create delicious cannabis-infused dishes in this hands-on cooking experience.',
  85.00,
  240,
  6,
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800',
  4.7,
  d.id,
  'workshop'
FROM public.destinations d WHERE d.name = 'Amsterdam'
ON CONFLICT DO NOTHING;

INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Denver Dispensary Tour',
  'Visit top-rated dispensaries and learn about Colorado cannabis industry from seed to sale.',
  65.00,
  210,
  10,
  'https://images.unsplash.com/photo-1585497932173-ae19b8e7ce24?w=800',
  4.9,
  d.id,
  'tour'
FROM public.destinations d WHERE d.name = 'Denver'
ON CONFLICT DO NOTHING;

INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Cannabis Farm Visit',
  'Tour a licensed cannabis cultivation facility and learn about modern growing techniques.',
  55.00,
  150,
  12,
  'https://images.unsplash.com/photo-1536237880808-75d4bb767ac2?w=800',
  4.6,
  d.id,
  'tour'
FROM public.destinations d WHERE d.name = 'Denver'
ON CONFLICT DO NOTHING;

INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Cannabis Social Club Experience',
  'Visit authentic cannabis social clubs and experience Barcelonas unique cannabis culture.',
  35.00,
  120,
  6,
  'https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?w=800',
  4.5,
  d.id,
  'social'
FROM public.destinations d WHERE d.name = 'Barcelona'
ON CONFLICT DO NOTHING;

INSERT INTO public.experiences (title, description, price, duration_minutes, max_group_size, image_url, rating, destination_id, category) 
SELECT 
  'Sunset Cannabis Meditation',
  'Mindful cannabis consumption paired with meditation overlooking the Mediterranean.',
  75.00,
  90,
  8,
  'https://images.unsplash.com/photo-1544776527-6ca5d012d650?w=800',
  4.8,
  d.id,
  'wellness'
FROM public.destinations d WHERE d.name = 'Barcelona'
ON CONFLICT DO NOTHING;