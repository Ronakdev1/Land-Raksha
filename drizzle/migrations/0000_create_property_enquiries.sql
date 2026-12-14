CREATE TABLE public.property_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city_country TEXT NOT NULL,
  property_location TEXT NOT NULL,
  property_type TEXT NOT NULL,
  message TEXT NOT NULL,
  is_bot BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT ALL ON public.property_enquiries TO service_role;

ALTER TABLE public.property_enquiries ENABLE ROW LEVEL SECURITY;