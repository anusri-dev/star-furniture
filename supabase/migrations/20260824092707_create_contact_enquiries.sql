/*
# Create contact_enquiries table

1. New Tables
- `contact_enquiries` — stores messages submitted through the website's
  Contact form and product "Enquire on WhatsApp"-adjacent enquiry form.
  - `id` (uuid, primary key)
  - `name` (text, not null) — visitor's full name
  - `email` (text, not null) — visitor's email address
  - `phone` (text, nullable) — optional phone number
  - `subject` (text, nullable) — optional subject line
  - `message` (text, not null) — the enquiry body
  - `product_name` (text, nullable) — if the enquiry is about a specific product
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `contact_enquiries`.
- This is a no-auth demo website, so the frontend operates as the `anon` role.
- INSERT is allowed for `anon, authenticated` so visitors can submit enquiries.
- No SELECT/UPDATE/DELETE policy for anon — enquiries are write-only from the
  public site, so visitors cannot read other people's submissions.
*/

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  product_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_enquiries" ON contact_enquiries;
CREATE POLICY "anon_insert_enquiries"
ON contact_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
