-- Local development seed. Every value here is made up (example.com addresses, 555 numbers).
INSERT INTO auth.users (id, email, raw_user_meta_data) VALUES
  ('00000000-0000-4000-8000-000000000001', 'alex.demo@example.com', '{"full_name":"Alex Demo"}'),
  ('00000000-0000-4000-8000-000000000002', 'sam.sample@example.com', '{"full_name":"Sam Sample"}')
ON CONFLICT DO NOTHING;

INSERT INTO public.clients (owner_id, company, contact_name, contact_email, contact_phone, billing_address) VALUES
  ('00000000-0000-4000-8000-000000000001', 'Example Bakery Ltd', 'Jo Example', 'jo@example.com', '+1 555 0100', '1 Example Street'),
  ('00000000-0000-4000-8000-000000000002', 'Sample Studio', 'Pat Sample', 'pat@example.com', '+1 555 0101', '2 Sample Road');

INSERT INTO public.invoices (owner_id, number, amount_cents, status, billing_email) VALUES
  ('00000000-0000-4000-8000-000000000001', 'INV-0001', 120000, 'sent', 'accounts@example.com'),
  ('00000000-0000-4000-8000-000000000002', 'INV-0002', 45000, 'paid', 'billing@example.com');

INSERT INTO public.newsletter_signups (email, full_name) VALUES
  ('reader.one@example.com', 'Reader One'),
  ('reader.two@example.com', 'Reader Two');
