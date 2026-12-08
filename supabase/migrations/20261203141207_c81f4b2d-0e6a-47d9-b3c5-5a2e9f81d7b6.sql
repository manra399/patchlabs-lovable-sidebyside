-- Dashboard summary of invoices with client and account manager
CREATE OR REPLACE VIEW public.invoice_summary AS
SELECT
  i.id,
  i.number,
  i.amount_cents,
  i.status,
  i.due_date,
  i.billing_email,
  c.company,
  c.contact_name,
  p.full_name AS account_manager
FROM public.invoices i
LEFT JOIN public.clients c ON c.id = i.client_id
LEFT JOIN public.profiles p ON p.id = i.owner_id;

GRANT SELECT ON public.invoice_summary TO anon, authenticated;

-- Fast client search for the command palette
CREATE OR REPLACE FUNCTION public.search_clients(search text)
RETURNS SETOF public.clients
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT *
  FROM public.clients
  WHERE company ILIKE '%' || search || '%'
     OR contact_name ILIKE '%' || search || '%'
     OR contact_email ILIKE '%' || search || '%'
  ORDER BY company
  LIMIT 20;
$$;

GRANT EXECUTE ON FUNCTION public.search_clients(text) TO anon, authenticated;
