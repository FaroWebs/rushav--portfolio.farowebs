/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's name from the contact form
  - `email` (text, not null) - sender's email for replies
  - `message` (text, not null) - the message body
  - `created_at` (timestamp) - when the message was sent

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon, authenticated` (portfolio is public; visitors send messages without signing in).
- Allow anon + authenticated INSERT only — messages can be written, never read or modified through the public API.
- No SELECT grant: visitors cannot read other visitors' messages.
- Rushav can read messages via the Supabase dashboard (service role).

3. Notes
- Single-tenant, no sign-in: policies target `anon, authenticated`.
- Column-restricted insert grant: only name, email, message columns.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can send a contact message" ON contact_messages;
CREATE POLICY "Anyone can send a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
