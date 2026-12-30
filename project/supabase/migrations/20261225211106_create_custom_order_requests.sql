/*
# Create custom_order_requests table

1. New Tables
- `custom_order_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — visitor's full name
  - `phone` (text, not null) — contact phone number
  - `email` (text, nullable) — optional email address
  - `message` (text, nullable) — free-form description of the custom table
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `custom_order_requests`.
- This is a no-auth, single-tenant landing page: visitors submit inquiries anonymously.
- Grant INSERT (name, phone, email, message columns only) to anon + authenticated so
  the Data API can accept submissions; no SELECT/UPDATE/DELETE grants, since the
  public should never be able to read or modify inquiry data.
- Policies: INSERT-only for anon + authenticated. No read policies — collected
  inquiries stay private (service_role can still read them for the owner).

3. Notes
- No user_id / auth.users reference: the site has no sign-in.
- Idempotent via IF NOT EXISTS / DROP POLICY IF EXISTS.
*/

CREATE TABLE IF NOT EXISTS custom_order_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE custom_order_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, email, message) ON custom_order_requests TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a custom order request" ON custom_order_requests;

CREATE POLICY "Anyone can submit a custom order request"
ON custom_order_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
