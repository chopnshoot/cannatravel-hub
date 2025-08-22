-- Create a booking system with payment processing

-- Create an edge function for creating Stripe checkout sessions
CREATE OR REPLACE FUNCTION public.create_booking_with_payment(
  p_experience_id bigint,
  p_experience_date timestamptz,
  p_guest_count integer,
  p_total_amount numeric
) 
RETURNS TABLE (
  booking_id bigint,
  booking_reference text
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_booking_id bigint;
  v_booking_reference text;
BEGIN
  -- Generate booking reference
  v_booking_reference := generate_booking_reference();
  
  -- Insert booking
  INSERT INTO public.bookings (
    user_id,
    experience_id,
    experience_date,
    guest_count,
    total_amount,
    booking_reference,
    status
  ) VALUES (
    auth.uid(),
    p_experience_id,
    p_experience_date,
    p_guest_count,
    p_total_amount,
    v_booking_reference,
    'pending'
  )
  RETURNING id INTO v_booking_id;
  
  RETURN QUERY SELECT v_booking_id, v_booking_reference;
END;
$$;

-- Create a function to update booking status after payment
CREATE OR REPLACE FUNCTION public.update_booking_payment_status(
  p_booking_id bigint,
  p_stripe_session_id text,
  p_status text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  UPDATE public.bookings 
  SET 
    stripe_session_id = p_stripe_session_id,
    status = p_status,
    updated_at = now()
  WHERE id = p_booking_id 
    AND user_id = auth.uid();
    
  RETURN FOUND;
END;
$$;

-- Add RLS policy for the new functions to work
CREATE POLICY "Functions can access bookings" ON public.bookings
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create a trigger to automatically set booking reference
CREATE OR REPLACE TRIGGER set_booking_reference_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_booking_reference();