CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('creator', 'brand')),
  payload jsonb NOT NULL,
  whatsapp_status text NOT NULL DEFAULT 'not_configured'
    CHECK (whatsapp_status IN ('not_configured', 'sent', 'failed')),
  whatsapp_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.leads FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON public.leads TO service_role;
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON public.leads (created_at DESC);

CREATE TABLE IF NOT EXISTS public.lead_rate_limits (
  ip_hash text PRIMARY KEY,
  window_started_at timestamptz NOT NULL DEFAULT now(),
  submission_count integer NOT NULL DEFAULT 1 CHECK (submission_count > 0)
);

ALTER TABLE public.lead_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.lead_rate_limits FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lead_rate_limits TO service_role;
CREATE INDEX IF NOT EXISTS lead_rate_limits_window_started_at_idx
  ON public.lead_rate_limits (window_started_at);

CREATE OR REPLACE FUNCTION public.consume_lead_rate_limit(p_ip_hash text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
  current_count integer;
BEGIN
  DELETE FROM public.lead_rate_limits
  WHERE window_started_at < now() - interval '1 day';

  INSERT INTO public.lead_rate_limits AS current_limit (
    ip_hash,
    window_started_at,
    submission_count
  )
  VALUES (p_ip_hash, now(), 1)
  ON CONFLICT (ip_hash) DO UPDATE
  SET
    window_started_at = CASE
      WHEN current_limit.window_started_at <= now() - interval '1 hour' THEN now()
      ELSE current_limit.window_started_at
    END,
    submission_count = CASE
      WHEN current_limit.window_started_at <= now() - interval '1 hour' THEN 1
      ELSE current_limit.submission_count + 1
    END
  RETURNING submission_count INTO current_count;

  RETURN current_count <= 5;
END;
$$;

REVOKE ALL ON FUNCTION public.consume_lead_rate_limit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_lead_rate_limit(text) TO service_role;
