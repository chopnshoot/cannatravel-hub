-- Fix security warnings for functions by setting search_path
ALTER FUNCTION public.create_booking_with_payment(bigint, timestamptz, integer, numeric) 
SET search_path = public;

ALTER FUNCTION public.update_booking_payment_status(bigint, text, text) 
SET search_path = public;